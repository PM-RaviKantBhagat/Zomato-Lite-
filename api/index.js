// One function serves every page and API call. See vercel.json for the routing.
import * as data from '../lib/data.js';
import * as page from '../lib/pages.js';
import { AppError, checkReport, checkRestaurant, checkReview, checkSort, keyedHash, newToken, parseId, sameSecret } from '../lib/rules.js';

const SECURITY = {
  'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'referrer-policy': 'same-origin',
  'x-content-type-options': 'nosniff',
  'cache-control': 'private, no-cache',
};
const html = (body, status = 200, headers = {}) => new Response(body, { status, headers: { ...SECURITY, 'content-type': 'text/html; charset=utf-8', ...headers } });
const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers: { ...SECURITY, 'content-type': 'application/json; charset=utf-8', ...headers } });
const redirect = (location, headers = {}) => new Response(null, { status: 303, headers: { ...SECURITY, location, ...headers } });

const DAYS_30 = 2592000;
const HOURS_12 = 43200;
const cookie = (name, value, age, site = 'Lax') => `${name}=${value}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=${site}`;
const readCookie = (request, name) => (request.headers.get('cookie') ?? '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];

function visitor(request) {
  const saved = readCookie(request, 'v');
  const key = /^[0-9a-f-]{36}$/.test(saved ?? '') ? saved : newToken();
  return { key, header: { 'set-cookie': cookie('v', key, DAYS_30) } };
}

const signSession = (expires) => keyedHash('moderator', `${expires}:${process.env.MODERATOR_CODE}`).toString('hex');
function isModerator(request) {
  const [expires, signature] = (readCookie(request, 'm') ?? '').split('.');
  return Boolean(process.env.MODERATOR_CODE) && Number(expires) > Date.now() && sameSecret(signature, signSession(expires));
}

// Stops other sites from sending forms here in a visitor's name.
function checkOrigin(request, url, strict) {
  const source = request.headers.get('origin') ?? request.headers.get('referer');
  let host = null;
  try { host = new URL(source).host; } catch {}
  if (host ? host !== (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? url.host) : strict || source) {
    throw new AppError(403, 'not_allowed', 'This form was sent from another site.');
  }
}

async function readBody(request) {
  const text = await request.text();
  if (text.length > 40000) throw new AppError(413, 'invalid_input', 'That is too long to send.');
  if (!isJson(request)) return Object.fromEntries(new URLSearchParams(text));
  try {
    const body = JSON.parse(text);
    if (body && typeof body === 'object') return body;
  } catch {}
  throw new AppError(400, 'bad_request', 'The request is not valid JSON.');
}
const isJson = (request) => (request.headers.get('content-type') ?? '').includes('application/json');

const connection = (request) => {
  const type = request.headers.get('ect') ?? '';
  return /^(slow-2g|2g|3g|4g)$/.test(type) ? { connection: type } : {};
};

async function postReview(request) {
  const input = await readBody(request);
  const who = visitor(request);
  try {
    const review = checkReview(input);
    const saved = await data.createReview(review, who.key, request.headers.get('x-real-ip'));
    if (!saved.repeated) await data.record('review_posted', review.restaurantId, { rating: review.rating, length: review.comment.length, status: saved.status });
    if (isJson(request)) return json({ id: saved.id, status: saved.status }, saved.repeated ? 200 : 201, who.header);
    const notice = saved.status === 'published' ? 'published' : 'pending';
    return redirect(`/restaurant/${review.restaurantId}?posted=${notice}`, who.header);
  } catch (error) {
    if (!(error instanceof AppError)) console.error(error);
    if (error.code) await data.record('review_rejected', null, { reason: String(error.code) });
    if (isJson(request) || error.status === 404) throw error;
    // The form comes back with everything the person typed.
    const spot = await data.getRestaurant(parseId(input.restaurantId));
    const shown = error instanceof AppError ? error : new AppError(500, 'server_error', 'We could not save your review. Please send it again.');
    const token = shown.newToken || !input.submissionToken ? newToken() : input.submissionToken;
    return html(page.reviewForm(spot, token, input, shown), shown.status, { ...who.header, ...retry(shown) });
  }
}

async function postReport(request, id) {
  const input = await readBody(request);
  const who = visitor(request);
  try {
    const report = checkReport(input);
    const { restaurantId } = await data.reportReview(id, report, who.key);
    await data.record('review_reported', restaurantId, { reason: report.reason });
    return isJson(request) ? json({ received: true }, 201, who.header) : redirect(`/restaurant/${restaurantId}?posted=reported`, who.header);
  } catch (error) {
    if (isJson(request) || error.status !== 422) throw error;
    return html(page.reportForm(await data.getReview(id), input, error), 422, who.header);
  }
}

async function moderation(request, path, method) {
  if (path === '/api/moderation/login' && method === 'POST') {
    const { code } = await readBody(request);
    if (!sameSecret(code, process.env.MODERATOR_CODE)) return html(page.loginPage('That code is not right.'), 401);
    const expires = Date.now() + HOURS_12 * 1000;
    return redirect('/moderate', { 'set-cookie': cookie('m', `${expires}.${signSession(expires)}`, HOURS_12, 'Strict') });
  }
  if (path === '/api/moderation/logout' && method === 'POST') return redirect('/', { 'set-cookie': cookie('m', '', 0, 'Strict') });
  if (!isModerator(request)) throw new AppError(401, 'not_allowed', 'Please sign in as a moderator.');
  if (path === '/api/moderation/queue' && method === 'GET') return json({ reviews: await data.moderationQueue() });
  const decision = path.match(/^\/api\/moderation\/reviews\/(\d+)\/decision$/);
  if (decision && method === 'POST') {
    const result = await data.decide(parseId(decision[1]), await readBody(request));
    return isJson(request) ? json(result) : redirect('/moderate?done=saved');
  }
  if (path === '/api/moderation/restaurants' && method === 'POST') {
    const result = await data.saveRestaurant(checkRestaurant(await readBody(request)));
    return isJson(request) ? json(result) : redirect('/moderate?done=saved');
  }
  return null;
}

async function route(request, url) {
  const method = request.method === 'HEAD' ? 'GET' : request.method;
  const path = url.pathname.replace(/(.)\/$/, '$1');
  const get = (name) => url.searchParams.get(name);
  if (method === 'POST') checkOrigin(request, url, path.startsWith('/api/moderation'));
  else if (method !== 'GET') throw new AppError(405, 'bad_request', 'That action is not supported.');

  if (path.startsWith('/api/moderation/')) {
    const response = await moderation(request, path, method);
    if (response) return response;
  }
  let match;
  if (method === 'POST') {
    if (path === '/api/reviews') return postReview(request);
    if ((match = path.match(/^\/api\/reviews\/(\d+)\/reports$/))) return postReport(request, parseId(match[1]));
    throw new AppError(404, 'not_found', 'We could not find that page.');
  }

  if (path === '/') {
    const [spots] = await Promise.all([data.listRestaurants(), data.record('list_viewed', null, connection(request))]);
    return html(page.listPage(spots), 200, { 'accept-ch': 'ECT' });
  }
  if ((match = path.match(/^\/restaurant\/(\d+)$/))) {
    const id = parseId(match[1]);
    const sort = checkSort(get('sort'));
    const [spot, reviews] = await Promise.all([data.getRestaurant(id), data.listReviews(id, sort, get('cursor'), get('cursor') ? 10 : 5)]);
    const event = get('cursor') ? 'reviews_more_opened' : get('sort') ? 'reviews_sorted' : 'restaurant_viewed';
    if (!get('posted')) await data.record(event, id, { sort, ...connection(request) });
    return html(page.restaurantPage(spot, reviews, sort, Boolean(get('cursor')), get('posted')));
  }
  if ((match = path.match(/^\/review\/(\d+)$/))) {
    const spot = await data.getRestaurant(parseId(match[1]));
    await data.record('review_form_opened', spot.id);
    return html(page.reviewForm(spot, newToken(), { rating: get('rating') }), 200, visitor(request).header);
  }
  if ((match = path.match(/^\/report\/(\d+)$/))) return html(page.reportForm(await data.getReview(parseId(match[1]))), 200, visitor(request).header);
  if (path === '/privacy') return html(page.privacyPage());
  if (path === '/moderate') {
    if (!isModerator(request)) return html(page.loginPage(), 200, { 'cache-control': 'no-store' });
    const [queue, spots] = await Promise.all([data.moderationQueue(), data.allRestaurants()]);
    return html(page.moderatePage(queue, spots, get('done')), 200, { 'cache-control': 'no-store' });
  }

  if (path === '/api/restaurants') return json({ restaurants: await data.listRestaurants() });
  if ((match = path.match(/^\/api\/restaurants\/(\d+)$/))) {
    const id = parseId(match[1]);
    const [spot, first] = await Promise.all([data.getRestaurant(id), data.listReviews(id, 'newest', null, 5)]);
    return json({ ...spot, ...first });
  }
  if ((match = path.match(/^\/api\/restaurants\/(\d+)\/reviews$/))) {
    const { id } = await data.getRestaurant(parseId(match[1]));
    return json(await data.listReviews(id, checkSort(get('sort')), get('cursor'), 10));
  }
  if (path === '/api/jobs/cleanup') {
    if (!sameSecret(request.headers.get('authorization'), process.env.CRON_SECRET && `Bearer ${process.env.CRON_SECRET}`)) {
      throw new AppError(401, 'not_allowed', 'Not allowed.');
    }
    return json(await data.cleanUp());
  }
  throw new AppError(404, 'not_found', 'We could not find that page.');
}

const retry = (error) => (error.retryAfter ? { 'retry-after': String(error.retryAfter) } : {});

export async function handle(request) {
  const url = new URL(request.url);
  try {
    return await route(request, url);
  } catch (error) {
    const known = error instanceof AppError;
    if (!known) console.error(error);
    const { status, code, message, fields } = known ? error : { status: 500, code: 'server_error', message: 'Something went wrong. Please try again.' };
    if (isJson(request) || (url.pathname.startsWith('/api/') && request.method === 'GET')) return json({ error: message, code, ...(fields && { fields }) }, status, retry(error));
    const moderator = url.pathname.startsWith('/api/moderation');
    return html(page.errorPage(message, ...(moderator ? ['/moderate', 'Back to moderation'] : [])), status, retry(error));
  }
}

export default { fetch: handle };
