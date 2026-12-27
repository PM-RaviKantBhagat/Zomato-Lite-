// Every database read and write.
import pg from 'pg';
import { AppError, decodeCursor, encodeCursor, keyedHash } from './rules.js';

let pool;
function db() {
  if (!pool) {
    pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 4, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 });
    pool.on('error', (error) => console.error('Idle database connection failed:', error.message));
  }
  return pool;
}
const query = async (sql, values) => (await db().query(sql, values)).rows;

async function transaction(work) {
  const client = await db().connect();
  let failure;
  try {
    await client.query('BEGIN');
    const result = await work(async (sql, values) => (await client.query(sql, values)).rows);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    failure = error;
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release(failure && !(failure instanceof AppError) ? failure : undefined);
  }
}

const SPOT = `SELECT r.id, r.name, r.cuisine, r.area, r.is_sample AS "isSample",
    s.average_rating AS "averageRating", s.review_count AS "totalReviews",
    json_build_object('5', s.stars_5, '4', s.stars_4, '3', s.stars_3, '2', s.stars_2, '1', s.stars_1) AS stars
  FROM restaurants r JOIN restaurant_ratings s ON s.restaurant_id = r.id WHERE r.is_active`;

export const listRestaurants = () => query(
  `SELECT spot.*, latest.* FROM (${SPOT}) spot LEFT JOIN LATERAL (
      SELECT left(comment, 140) AS "latestComment", display_name AS "latestName" FROM reviews
        WHERE restaurant_id = spot.id AND status = 'published' ORDER BY created_at DESC, id DESC LIMIT 1) latest ON true
    ORDER BY "averageRating" DESC NULLS LAST, "totalReviews" DESC, spot.id`);

export async function getRestaurant(id) {
  const [row] = await query(`${SPOT} AND r.id = $1`, [id]);
  if (!row) throw new AppError(404, 'not_found', 'We could not find that food spot.');
  return row;
}

const ORDER = {
  newest: ['created_at DESC, id DESC', '(created_at, id) < ($3::timestamptz, $4::int) AND $5::int IS NOT NULL'],
  highest: ['rating DESC, created_at DESC, id DESC', '(rating, created_at, id) < ($5::int, $3::timestamptz, $4::int)'],
  lowest: ['rating, created_at DESC, id DESC', '(rating > $5::int OR (rating = $5::int AND (created_at, id) < ($3::timestamptz, $4::int)))'],
};

export async function listReviews(restaurantId, sort, cursor, size) {
  const after = decodeCursor(cursor, sort);
  const [order, condition] = ORDER[sort];
  const rows = await query(
    `SELECT id, rating, comment, display_name AS "displayName", created_at AS "createdAt",
        to_char(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') AS "cursorTime"
      FROM reviews WHERE restaurant_id = $1 AND status = 'published' ${after ? `AND ${condition}` : ''}
      ORDER BY ${order} LIMIT $2`,
    [restaurantId, size + 1, ...(after ? [after.time, after.id, after.rating] : [])],
  );
  const more = rows.length > size;
  const page = rows.slice(0, size);
  return {
    nextCursor: more ? encodeCursor(sort, page.at(-1)) : null,
    reviews: page.map(({ cursorTime, ...review }) => review),
  };
}

export async function getReview(id) {
  const [row] = await query(
    `SELECT v.id, v.rating, v.comment, v.restaurant_id AS "restaurantId", r.name AS "restaurantName"
      FROM reviews v JOIN restaurants r ON r.id = v.restaurant_id WHERE v.id = $1 AND v.status = 'published' AND r.is_active`, [id]);
  if (!row) throw new AppError(404, 'not_found', 'We could not find that review.');
  return row;
}

// Adds or refreshes the visitor and locks the row, so one phone's requests take turns.
const lockVisitor = async (run, key) => (await run(
  `INSERT INTO visitors (key_hash) VALUES ($1)
    ON CONFLICT (key_hash) DO UPDATE SET last_seen_at = now() RETURNING id`, [keyedHash('visitor', key)]))[0].id;

export async function createReview(review, visitorKey, network) {
  return transaction(async (run) => {
    const earlier = async () => {
      const [row] = await run('SELECT id, status, rating, content_hash FROM reviews WHERE submission_token = $1', [review.submissionToken]);
      if (!row) return null;
      if (row.rating !== review.rating || !row.content_hash.equals(review.contentHash)) {
        throw new AppError(409, 'form_used', 'This form was already used. To post another review, send it again.', { newToken: true });
      }
      return { id: row.id, status: row.status, repeated: true };
    };
    const visitorId = await lockVisitor(run, visitorKey);
    const same = await earlier();
    if (same) return same;

    const [spot] = await run('SELECT 1 FROM restaurants WHERE id = $1 AND is_active', [review.restaurantId]);
    if (!spot) throw new AppError(404, 'not_found', 'We could not find that food spot.');

    const [mine] = await run(
      `SELECT count(*)::int AS total, coalesce(bool_or(content_hash = $2), false) AS repeat
        FROM reviews WHERE visitor_id = $1 AND created_at > now() - interval '24 hours'`, [visitorId, review.contentHash]);
    if (mine.repeat) throw new AppError(409, 'duplicate', 'You have already posted this review.');
    if (mine.total >= 15) throw new AppError(429, 'too_many', 'You can post 15 reviews a day. Please come back tomorrow.', { retryAfter: 86400 });

    const networkHash = network ? keyedHash('network', network) : null;
    if (networkHash) {
      await run('SELECT pg_advisory_xact_lock($1)', [networkHash.readInt32BE(0)]);
      const [near] = await run(
        `SELECT count(*)::int AS total FROM reviews WHERE network_hash = $1 AND created_at > now() - interval '1 hour'`, [networkHash]);
      if (near.total >= 20) throw new AppError(429, 'too_many', 'Many reviews are coming from this network. Please try again in an hour.', { retryAfter: 3600 });
    }

    const [row] = await run(
      `INSERT INTO reviews (restaurant_id, visitor_id, rating, comment, display_name, status, status_reason, submission_token, content_hash, network_hash)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) ON CONFLICT (submission_token) DO NOTHING RETURNING id, status`,
      [review.restaurantId, visitorId, review.rating, review.comment, review.displayName,
        review.pendingReason ? 'pending' : 'published', review.pendingReason, review.submissionToken, review.contentHash, networkHash]);
    return row ?? earlier();
  });
}

const addAction = (run, reviewId, moderatorId, from, to, reason) => run(
  'INSERT INTO moderation_actions (review_id, moderator_id, from_status, to_status, reason) VALUES ($1, $2, $3, $4, $5)',
  [reviewId, moderatorId, from, to, reason]);

export async function reportReview(reviewId, report, visitorKey) {
  return transaction(async (run) => {
    const visitorId = await lockVisitor(run, visitorKey);
    const [review] = await run('SELECT status, restaurant_id AS "restaurantId" FROM reviews WHERE id = $1 FOR UPDATE', [reviewId]);
    if (!review || review.status === 'hidden') throw new AppError(404, 'not_found', 'We could not find that review.');
    await run(
      'INSERT INTO review_reports (review_id, visitor_id, reason, note) VALUES ($1, $2, $3, $4) ON CONFLICT (review_id, visitor_id) DO NOTHING',
      [reviewId, visitorId, report.reason, report.note]);
    const [open] = await run('SELECT count(*)::int AS total FROM review_reports WHERE review_id = $1 AND resolved_at IS NULL', [reviewId]);
    if (review.status === 'published' && open.total >= 3) {
      await run(`UPDATE reviews SET status = 'pending', status_reason = 'Reported by 3 visitors', updated_at = now() WHERE id = $1`, [reviewId]);
      await addAction(run, reviewId, null, 'published', 'pending', 'Reported by 3 visitors');
    }
    return { restaurantId: review.restaurantId };
  });
}

export const moderationQueue = () => query(
  `SELECT v.id, v.rating, v.comment, v.display_name AS "displayName", v.status, v.status_reason AS "statusReason",
      v.created_at AS "createdAt", r.name AS "restaurantName",
      coalesce((SELECT json_agg(json_build_object('reason', p.reason, 'note', p.note) ORDER BY p.id)
        FROM review_reports p WHERE p.review_id = v.id AND p.resolved_at IS NULL), '[]') AS reports
    FROM reviews v JOIN restaurants r ON r.id = v.restaurant_id
    WHERE v.status = 'pending' OR EXISTS (SELECT 1 FROM review_reports p WHERE p.review_id = v.id AND p.resolved_at IS NULL)
    ORDER BY v.created_at LIMIT 50`);

export async function decide(reviewId, { expectedStatus, decision, reason }) {
  if (!['publish', 'hide', 'erase'].includes(decision) || !['pending', 'published'].includes(expectedStatus)) {
    throw new AppError(400, 'bad_request', 'That decision is not valid.');
  }
  return transaction(async (run) => {
    const [review] = await run(
      `SELECT v.status, EXISTS (SELECT 1 FROM review_reports p WHERE p.review_id = v.id AND p.resolved_at IS NULL) AS reported
        FROM reviews v WHERE v.id = $1 FOR UPDATE`, [reviewId]);
    if (!review) throw new AppError(404, 'not_found', 'We could not find that review.');
    if (review.status !== expectedStatus || (review.status === 'published' && !review.reported)) {
      throw new AppError(409, 'already_decided', 'This review has already been decided.');
    }
    const [moderator] = await run('SELECT id FROM moderators WHERE is_active ORDER BY id LIMIT 1');
    if (!moderator) throw new AppError(403, 'not_allowed', 'No moderator is active.');
    const status = decision === 'publish' ? 'published' : 'hidden';
    const why = String(reason || { publish: 'Genuine review', hide: 'Breaks the review rules', erase: 'Removed at the writer’s request' }[decision]).slice(0, 200);
    await run(
      `UPDATE reviews SET status = $2, status_reason = $3, updated_at = now(),
        comment = CASE WHEN $4 THEN '[removed]' ELSE comment END, display_name = CASE WHEN $4 THEN NULL ELSE display_name END
        WHERE id = $1`, [reviewId, status, why, decision === 'erase']);
    await addAction(run, reviewId, moderator.id, review.status, status, why);
    await run('UPDATE review_reports SET resolved_at = now() WHERE review_id = $1 AND resolved_at IS NULL', [reviewId]);
    return { id: reviewId, status };
  });
}

export const allRestaurants = () => query(
  'SELECT id, name, cuisine, area, is_sample AS "isSample", is_active AS "isActive" FROM restaurants ORDER BY id');

export async function saveRestaurant({ id, name, cuisine, area, isSample, isActive }) {
  const [row] = id
    ? await query(`UPDATE restaurants SET name = $1, cuisine = $2, area = $3, is_sample = $4, is_active = $5, updated_at = now()
        WHERE id = $6 RETURNING id`, [name, cuisine, area, isSample, isActive, id])
    : await query('INSERT INTO restaurants (name, cuisine, area, is_sample, is_active) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [name, cuisine, area, isSample, isActive]);
  if (!row) throw new AppError(404, 'not_found', 'We could not find that food spot.');
  return row;
}

// Counting must never break a page, so a failure is only logged.
export const record = (name, restaurantId = null, details = {}) =>
  query('INSERT INTO events (name, restaurant_id, details) VALUES ($1, $2, $3)', [name, restaurantId, details])
    .catch((error) => console.error('Event not saved:', error.message));

export async function cleanUp() {
  const networks = await query(`UPDATE reviews SET network_hash = NULL WHERE network_hash IS NOT NULL AND created_at < now() - interval '24 hours' RETURNING 1`);
  const visitors = await query(`DELETE FROM visitors WHERE last_seen_at < now() - interval '30 days' RETURNING 1`);
  return { networksCleared: networks.length, visitorsDeleted: visitors.length };
}

export const closePool = () => pool?.end();
