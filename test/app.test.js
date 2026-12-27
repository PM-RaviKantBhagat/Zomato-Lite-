// Needs an empty database with schema.sql loaded, in TEST_DATABASE_URL.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { randomUUID } from 'node:crypto';

process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
Object.assign(process.env, { APP_SECRET: 'test-secret', MODERATOR_CODE: 'test-code', CRON_SECRET: 'test-cron' });
const { handle } = await import('../api/index.js');
const { closePool } = await import('../lib/data.js');
const { skyAt } = await import('../lib/art.js');
const { reasonToCheck } = await import('../lib/rules.js');
after(closePool);

const site = 'http://localhost';
let ip = 0;
const get = (path, headers = {}) => handle(new Request(site + path, { headers }));
const send = (path, body, { form, visitor = randomUUID(), headers = {}, network = `10.0.0.${ip++}` } = {}) => handle(new Request(site + path, {
  method: 'POST',
  headers: { origin: site, host: 'localhost', 'x-real-ip': network, cookie: `v=${visitor}`, 'content-type': form ? 'application/x-www-form-urlencoded' : 'application/json', ...headers },
  body: form ? new URLSearchParams(body) : JSON.stringify(body),
}));
const review = (extra = {}) => ({ restaurantId: 1, rating: 4, comment: `Good roti ${randomUUID()}`, submissionToken: randomUUID(), ...extra });
const spot = async (id = 1) => (await get(`/api/restaurants/${id}`)).json();
const reviewIn = async (body, options) => (await send('/api/reviews', body, options)).json();
let session;
before(async () => {
  const wrong = await send('/api/moderation/login', { code: 'nope' }, { form: true });
  assert.equal(wrong.status, 401);
  const right = await send('/api/moderation/login', { code: 'test-code' }, { form: true });
  session = right.headers.get('set-cookie').split(';')[0];
});
const moderate = (path, body) => send(path, body, { headers: { cookie: session } });

test('a new review is saved, shown and counted; harmful text stays text', async () => {
  const response = await send('/api/reviews', review({ comment: '<script>alert(1)</script> nice food', displayName: 'Asha' }), { form: true });
  assert.equal(response.status, 303);
  const page = await (await get(response.headers.get('location'))).text();
  assert.match(page, /Your review is posted/);
  assert.match(page, /Asha/);
  assert.ok(!page.includes('<script'));
  const data = await spot();
  assert.equal(data.totalReviews, 1);
  assert.equal(data.averageRating, 4);
});

test('sending the same form 10 times at once saves one review', async () => {
  const start = (await spot()).totalReviews;
  const body = review();
  const visitor = randomUUID();
  const results = await Promise.all(Array.from({ length: 10 }, () => reviewIn(body, { visitor })));
  assert.equal(new Set(results.map((r) => r.id)).size, 1);
  assert.equal((await spot()).totalReviews, start + 1);
  assert.equal((await send('/api/reviews', { ...body, comment: 'Different' }, { visitor })).status, 409);
});

test('the same first form from a browser without a cookie still saves once', async () => {
  const body = review();
  const results = await Promise.all(Array.from({ length: 5 }, () => reviewIn(body)));
  assert.equal(new Set(results.map((r) => r.id)).size, 1);
});

test('limits: 15 a day for a visitor, repeats, and 20 an hour for a network', async () => {
  const visitor = randomUUID();
  const first = review();
  assert.equal((await send('/api/reviews', first, { visitor })).status, 201);
  assert.equal((await send('/api/reviews', { ...first, submissionToken: randomUUID() }, { visitor })).status, 409);
  const more = await Promise.all(Array.from({ length: 18 }, () => send('/api/reviews', review(), { visitor })));
  assert.equal(more.filter((r) => r.status === 201).length, 14);
  assert.equal(more.filter((r) => r.status === 429).length, 4);
  assert.ok(more.find((r) => r.status === 429).headers.get('retry-after'));
  const crowd = await Promise.all(Array.from({ length: 25 }, () => send('/api/reviews', review({ restaurantId: 2 }), { network: '9.9.9.9' })));
  assert.equal(crowd.filter((r) => r.status === 201).length, 20);
});

test('the list quotes the newest visible review, and a tapped star is kept in the form', async () => {
  await send('/api/reviews', review({ restaurantId: 3, comment: 'Fresh <b>paratha</b>', displayName: 'Meena' }));
  await send('/api/reviews', review({ restaurantId: 3, comment: 'asdf' }));
  const list = await (await get('/')).text();
  assert.match(list, /Fresh &#60;b&#62;paratha/);
  assert.match(list, /Meena/);
  assert.ok(!list.includes('asdf'));
  assert.match(await (await get('/review/3?rating=4')).text(), /value="4" checked/);
  assert.ok(!(await (await get('/review/3?rating=%22%3E')).text()).includes(' checked'));
});

test('a form mistake keeps the text and names the field', async () => {
  const response = await send('/api/reviews', { restaurantId: 1, comment: 'Kept "text" & more', displayName: 'Ravi', submissionToken: randomUUID() }, { form: true });
  const page = await response.text();
  assert.equal(response.status, 422);
  assert.match(page, /Choose 1 to 5 stars/);
  assert.match(page, /Kept &#34;text&#34; &#38; more/);
  assert.equal((await send('/api/reviews', review({ comment: 'x'.repeat(1001) }))).status, 422);
  assert.equal((await send('/api/reviews', review({ comment: '  ' }))).status, 422);
  assert.equal((await send('/api/reviews', review({ restaurantId: 999 }))).status, 404);
});

test('word checks hold unclear reviews and let short or negative ones through', () => {
  const held = (rating, text) => reasonToCheck(rating, text, text) !== null;
  for (const [rating, text] of [[5, 'not tasty'], [5, 'worst'], [4, 'Testing'], [4, 'dffsf'], [1, 'jkjkj'], [5, 'hihi'], [3, '👍👍'], [1, 'fuck off'], [1, 'awesome']]) assert.ok(held(rating, text), text);
  for (const [rating, text] of [[1, 'worst food'], [5, 'good'], [1, 'Late delivery'], [4, 'Good, but not great service'], [5, 'बहुत अच्छा'], [5, 'ਬਹੁਤ ਵਧੀਆ'], [5, 'bahut accha khana'], [2, 'Not the best'], [5, 'Not bad at all'], [2, 'Delicious but tiny portions']]) assert.ok(!held(rating, text), text);
});

test('sorting and paging show every review once', async () => {
  for (const sort of ['newest', 'highest', 'lowest']) {
    const seen = [];
    let cursor = '';
    do {
      const page = await (await get(`/api/restaurants/2/reviews?sort=${sort}${cursor && `&cursor=${cursor}`}`)).json();
      seen.push(...page.reviews);
      cursor = page.nextCursor;
    } while (cursor);
    assert.equal(seen.length, 20);
    assert.equal(new Set(seen.map((r) => r.id)).size, 20);
  }
  assert.equal((await get('/api/restaurants/2/reviews?sort=odd')).status, 400);
  assert.equal((await get('/api/restaurants/2/reviews?cursor=odd')).status, 400);
  const low = (await reviewIn(review({ restaurantId: 2, rating: 1 }))).id;
  const top = (await reviewIn(review({ restaurantId: 2, rating: 5 }))).id;
  assert.equal((await (await get('/api/restaurants/2/reviews?sort=lowest')).json()).reviews[0].id, low);
  assert.equal((await (await get('/api/restaurants/2/reviews?sort=highest')).json()).reviews[0].id, top);
});

test('three reports hide a review, and only one moderator decision counts', async () => {
  const { id } = await reviewIn(review());
  const visitor = randomUUID();
  const report = { reason: 'fake', note: 'Never visited' };
  for (let i = 0; i < 4; i++) assert.equal((await send(`/api/reviews/${id}/reports`, report, { visitor })).status, 201);
  const start = (await spot()).totalReviews;
  await Promise.all([1, 2, 3].map(() => send(`/api/reviews/${id}/reports`, report)));
  assert.equal((await spot()).totalReviews, start - 1);
  assert.equal((await get(`/report/${id}`)).status, 404);
  const { reviews } = await (await get('/api/moderation/queue', { cookie: session })).json();
  assert.equal(reviews.find((r) => r.id === id).reports.length, 4);
  const choice = { expectedStatus: 'pending', decision: 'publish' };
  const both = await Promise.all([1, 2].map(() => moderate(`/api/moderation/reviews/${id}/decision`, choice)));
  assert.deepEqual(both.map((r) => r.status).sort(), [200, 409]);
  assert.equal((await spot()).totalReviews, start);
});

test('a person can have their own review erased', async () => {
  const { id } = await reviewIn(review({ displayName: 'Private Name' }));
  await send(`/api/reviews/${id}/reports`, { reason: 'my_review' });
  assert.equal((await moderate(`/api/moderation/reviews/${id}/decision`, { expectedStatus: 'published', decision: 'erase' })).status, 200);
  const page = await (await get('/restaurant/1')).text();
  assert.ok(!page.includes('Private Name'));
});

test('private parts are closed, and other sites cannot send forms', async () => {
  assert.equal((await get('/api/moderation/queue')).status, 401);
  assert.equal((await get('/api/moderation/queue', { cookie: `m=${Date.now() + 1e6}.bad` })).status, 401);
  assert.equal((await send('/api/moderation/restaurants', { name: 'x', cuisine: 'x', area: 'x' })).status, 401);
  assert.match(await (await get('/moderate')).text(), /Moderator code/);
  assert.equal((await send('/api/reviews', review(), { headers: { origin: 'https://other.example' } })).status, 403);
  assert.equal((await send('/api/reviews', review(), { headers: { origin: 'null' } })).status, 403);
  assert.equal((await get('/api/jobs/cleanup')).status, 401);
  assert.equal((await get('/api/jobs/cleanup', { authorization: 'Bearer test-cron' })).status, 200);
});

test('a moderator can add, change and hide a food spot', async () => {
  const { id } = await (await moderate('/api/moderation/restaurants', { name: 'New Place', cuisine: 'Cafe', area: 'Main Road', isActive: true })).json();
  assert.match(await (await get('/')).text(), /New Place/);
  await moderate('/api/moderation/restaurants', { id, name: 'New Place', cuisine: 'Cafe', area: 'Main Road', isActive: false });
  assert.equal((await get(`/restaurant/${id}`)).status, 404);
  assert.match(await (await get('/moderate', { cookie: session })).text(), /New Place/);
});

test('pages show cuisine, location, review date and time in India, and named sort choices', async () => {
  await send('/api/reviews', review({ restaurantId: 3 }));
  const page = await (await get('/restaurant/3?sort=highest')).text();
  assert.match(page, /South Indian, Dosa/);
  assert.match(page, /Arera Colony, Bhopal/);
  const [, iso, shown] = page.match(/<time datetime="([^"]+)">([^<]+)<\/time>/);
  const india = new Date(Date.parse(iso) + 19800000);
  assert.match(shown, new RegExp(`^${india.getUTCDate()} \\w+ ${india.getUTCFullYear()}, ${india.getUTCHours() % 12 || 12}:${String(india.getUTCMinutes()).padStart(2, '0')}\\s[ap]m$`));
  assert.match(page, /aria-current="true">Highest rated/);
});

test('unknown pages give 404 with a way back', async () => {
  for (const path of ['/restaurant/999', '/review/999', '/report/99999', '/nothing', '/restaurant/99999999999']) {
    const response = await get(path);
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /See all food spots/);
  }
});

test('every first visit is under 30 KB with the font and full-length reviews, and has no script', async () => {
  const words = () => Array.from({ length: 160 }, () => Math.random().toString(36).slice(2, 7)).join(' ');
  for (let i = 0; i < 16; i++) await send('/api/reviews', review({ restaurantId: 3, comment: words() }));
  const { nextCursor } = await spot(3);
  for (const path of ['/', '/restaurant/3', `/restaurant/3?sort=newest&cursor=${nextCursor}`, '/review/3', '/privacy']) {
    const response = await get(path);
    const page = await response.text();
    const size = gzipSync(page).length + statSync(new URL('../public/baloo2.woff2', import.meta.url)).size;
    assert.equal(response.status, 200);
    console.log(path.slice(0, 40), `${(size / 1024).toFixed(1)} KB`);
    assert.ok(size < 30 * 1024 && !/<script/i.test(page), path);
  }
});

test('the sky follows India time', () => {
  const at = (time) => skyAt(new Date(`2026-12-27T${time}:00+05:30`));
  assert.deepEqual(['04:59', '05:00', '10:00', '17:00', '19:00'].map(at), ['night', 'morning', 'day', 'evening', 'night']);
});
