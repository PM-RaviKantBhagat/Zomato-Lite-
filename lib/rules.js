// Checks that need no database: input, word checks, hashing and cursors.
import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

export const SORTS = ['newest', 'highest', 'lowest'];
export const REASONS = {
  fake: 'It looks fake',
  abusive: 'It is abusive or insulting',
  personal_info: 'It shares personal information',
  wrong_place: 'It is about a different place',
  my_review: 'It is my own review, please remove it',
  other: 'Something else',
};
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export class AppError extends Error {
  constructor(status, code, message, extra = {}) {
    super(message);
    Object.assign(this, { status, code, ...extra });
  }
}

export const newToken = randomUUID;
export const secret = () => {
  if (!process.env.APP_SECRET) throw new Error('APP_SECRET is not set');
  return process.env.APP_SECRET;
};
export const keyedHash = (kind, value) => createHmac('sha256', secret()).update(`${kind}:${value}`).digest();
export function sameSecret(a, b) {
  const digest = (v) => createHash('sha256').update(String(v)).digest();
  return Boolean(a && b) && timingSafeEqual(digest(a), digest(b));
}

export function parseId(value) {
  if (!/^[1-9]\d{0,8}$/.test(String(value))) throw new AppError(404, 'not_found', 'We could not find that page.');
  return Number(value);
}

const length = (text) => [...text].length;
// Removes control and text-direction characters, which can disguise text.
const clean = (value) =>
  (typeof value === 'string' ? value : '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '')
    .trim();

export function checkReview(input) {
  const rating = Number(input.rating);
  const comment = clean(input.comment).replace(/\n{3,}/g, '\n\n');
  const displayName = clean(input.displayName).replace(/\s+/g, ' ') || null;
  const fields = {};
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) fields.rating = 'Choose 1 to 5 stars';
  if (!comment) fields.comment = 'Write a few words about your visit';
  else if (length(comment) > 1000) fields.comment = `Use 1,000 characters or fewer. You have ${length(comment)}`;
  if (displayName && length(displayName) > 40) fields.displayName = 'Use 40 characters or fewer';
  if (Object.keys(fields).length) {
    throw new AppError(422, 'invalid_input', 'Your review is not posted yet. Please fix the marked fields.', { fields });
  }
  if (!UUID.test(input.submissionToken ?? '')) {
    throw new AppError(422, 'invalid_input', 'This form is out of date. Please send it again.', { newToken: true });
  }
  const restaurantId = parseId(input.restaurantId);
  const normal = comment.toLowerCase().replace(/\s+/g, ' ');
  return {
    restaurantId, rating, comment, displayName,
    submissionToken: input.submissionToken.toLowerCase(),
    contentHash: createHash('sha256').update(`${restaurantId}:${normal}`).digest(),
    pendingReason: reasonToCheck(rating, `${comment} ${displayName ?? ''}`, comment),
  };
}

const ABUSE = /\b(fuck\w*|shit\w*|bitch\w*|bastards?|assholes?|cunts?|chutiy\w*|madarchod\w*|bhenchod\w*|behenchod\w*|bhosdi\w*|gaandu?|harami|randi)\b/i;
const NEGATIVE = /\b(not (good|tasty|nice|worth|great)|worst|terrible|horrible|awful|pathetic|disgusting|very bad|bad taste)\b/i;
const POSITIVE = /\b(excellent|awesome|amazing|delicious|fantastic|superb|outstanding|loved it|the best)\b/i;
const TURN = /\b(but|not|no|never|however|except|although|though|used to|was once)\b|n['’]t\b/i;
const JUNK_WORDS = /^(test(ing|er)?|asdf\w*|qwert\w*|zxcv\w*|abc|xyz|blah)$/;

const isJunkWord = (word) =>
  JUNK_WORDS.test(word) ||
  /(.)\1{3,}/.test(word) ||               // aaaa
  /^(..)\1+$/.test(word) ||               // hihi, fefefe
  (word.length > 3 && !/[aeiouy]/.test(word)); // dffsf

// Returns why a person should look first, or null to publish at once.
// Short and negative reviews are always fine. Other scripts are published normally.
export function reasonToCheck(rating, allText, comment) {
  if (ABUSE.test(allText)) return 'May be abusive';
  if (!/\p{L}/u.test(comment)) return 'No words';
  const latinOnly = !/[^\p{Script=Latin}\P{L}]/u.test(comment);
  const words = comment.toLowerCase().match(/[a-z]+/g) ?? [];
  if (latinOnly && words.length && words.every(isJunkWord)) return 'No real words';
  if (rating >= 4 && NEGATIVE.test(comment) && !/\bbut\b/i.test(comment)) return 'Rating does not match the text';
  if (rating <= 2 && POSITIVE.test(comment) && !TURN.test(comment)) return 'Rating does not match the text';
  return null;
}

export function checkReport(input) {
  const note = clean(input.note) || null;
  const fields = {};
  if (!Object.hasOwn(REASONS, input.reason ?? '')) fields.reason = 'Choose a reason';
  if (note && length(note) > 300) fields.note = 'Use 300 characters or fewer';
  if (Object.keys(fields).length) throw new AppError(422, 'invalid_input', 'Your report is not sent yet. Please fix the marked fields.', { fields });
  return { reason: input.reason, note };
}

export function checkRestaurant(input) {
  const limits = { name: 80, cuisine: 60, area: 80 };
  const result = {};
  for (const [key, max] of Object.entries(limits)) {
    result[key] = clean(input[key]).replace(/\s+/g, ' ');
    if (!result[key] || length(result[key]) > max) {
      throw new AppError(422, 'invalid_input', `Fill in the ${key}, using ${max} characters or fewer.`);
    }
  }
  const on = (value) => value === true || value === 'on';
  return { ...result, id: input.id ? parseId(input.id) : null, isSample: on(input.isSample), isActive: on(input.isActive) };
}

export function checkSort(sort) {
  if (!sort) return 'newest';
  if (!SORTS.includes(sort)) throw new AppError(400, 'bad_request', 'That sort order does not exist.');
  return sort;
}

export const encodeCursor = (sort, row) =>
  Buffer.from(JSON.stringify([sort, row.rating, row.cursorTime, row.id])).toString('base64url');

export function decodeCursor(cursor, sort) {
  if (!cursor) return null;
  try {
    const [s, rating, time, id] = JSON.parse(Buffer.from(cursor, 'base64url').toString());
    if (s === sort && Number.isInteger(rating) && rating >= 1 && rating <= 5 && Number.isInteger(id) && id > 0 && id < 2 ** 31 &&
        /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{6}Z$/.test(time) && !Number.isNaN(Date.parse(time))) return { rating, time, id };
  } catch {}
  throw new AppError(400, 'bad_request', 'That link is not complete. Please go back to the reviews.');
}
