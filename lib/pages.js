// Finished HTML for every page. No scripts or image files are sent, only one small font.
import { FORK, PIN, chai, dish, face } from './art.js';
import { REASONS, SORTS } from './rules.js';

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const CSS = `@font-face{font-family:B;src:url(/baloo2.woff2) format("woff2");font-weight:800;font-display:swap}
*{box-sizing:border-box}html{color-scheme:light}body{margin:0;background:#fff;color:#2b1620;font:17px/1.5 system-ui,-apple-system,Roboto,"Noto Sans",sans-serif;overflow-wrap:break-word}
a{color:#b71c2b}h1,h2,p,ul{margin:0 0 12px}h1,h2,.f8{font-family:B,system-ui,sans-serif;font-weight:800;line-height:1.08;text-wrap:balance}h1{font-size:36px}h2{font-size:26px}svg{display:block}
.w{max-width:1080px;margin:auto;padding:0 20px}.nar{max-width:600px}.m{color:#65535b}.s{font-size:15px}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.logo{display:inline-flex;align-items:center;gap:9px;min-height:64px;color:inherit;font-size:23px;text-decoration:none}.logo svg{width:30px;height:30px}footer{padding:56px 0 40px;font-size:15px;color:#65535b}
.hero{background:#ffc43d;overflow:hidden}.hero h1{margin:20px 0 10px;font-size:clamp(44px,12.5vw,80px);line-height:.98}.hero p{max-width:22em;margin:0;font-size:19px}.chai{width:min(290px,80%);margin:22px auto 0}
.spots{display:grid;padding-top:14px}.spot{display:flex;gap:18px;align-items:center;padding:18px 0;color:inherit;text-decoration:none}.spot+.spot{border-top:1px solid #eae2e5}.pic{display:block;flex:none;width:104px;padding:8px;border-radius:20px;background:#f6f3f0}.pic svg{width:100%}
.t{flex:1;min-width:0}.name{display:block;margin-bottom:6px;font-size:25px;line-height:1.05;overflow-wrap:anywhere}.spot:hover .name{color:#b71c2b}.t>.m{display:block;font-size:16px;line-height:1.4}.sco{display:block;margin-top:8px}
.fa{display:flex;gap:8px;align-items:center;line-height:1.4;margin-bottom:4px}.fa svg{flex:none;width:17px;height:17px;fill:#65535b}
.g{display:inline-block;flex:none;border-radius:8px;padding:4px 10px 2px;color:#fff;font:800 18px/1.2 B,system-ui,sans-serif;white-space:nowrap;background:#1b7a3d}.g3{background:#8a5a00}.g1{background:#b3261e}.g0{background:#65535b}.sco .g{margin-right:8px}
.back{display:inline-flex;align-items:center;min-height:44px;color:inherit}.top{padding-bottom:36px}.top .pic{width:180px;margin:4px 0 22px;padding:14px;border-radius:28px}.top h1{font-size:clamp(40px,11vw,64px);line-height:1;overflow-wrap:anywhere}.top .sco{margin:16px 0 22px}
.b{display:block;width:100%;min-height:54px;padding:14px 26px 10px;border:2px solid #c81e30;border-radius:14px;background:#c81e30;color:#fff;font:800 20px/1.3 B,system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer}.b:hover{background:#a81526;border-color:#a81526}.b2{background:#fff;color:#b71c2b}.b2:hover{background:#fdeef0;border-color:#c81e30}
.box{border:1px solid #d5c8ce;border-radius:14px;padding:18px 16px;margin:16px 0}
table{width:100%;border-spacing:0 5px}td{padding:0}td:first-child{width:42px}td:last-child{width:32px;text-align:right}.bar{height:8px;border-radius:4px;background:#f0eaec;overflow:hidden}.bar i{display:block;height:8px;background:#2b1620}.split{margin-bottom:40px}
nav{display:flex;flex-wrap:wrap;gap:0 14px;margin:0 0 10px}nav span,nav a{display:inline-flex;align-items:center;min-height:44px}nav span{flex-basis:100%;min-height:0;color:#65535b}nav a{font-size:15px;color:#65535b;text-decoration:none}nav a:hover{color:#b71c2b}nav a[aria-current]{color:#2b1620;font-weight:700;box-shadow:inset 0 -3px #c81e30}
.rev{padding:20px 0}.rev+.rev{border-top:1px solid #eae2e5}.x{white-space:pre-line;overflow-wrap:anywhere;margin:10px 0 6px;font-size:19px}.who{overflow-wrap:anywhere}.rep{display:inline-block;padding:6px 0 6px 12px;color:#65535b}.end{margin-top:14px}
label,legend{font-weight:700}legend{padding:0;font-size:20px}fieldset{border:0;padding:0;margin:0 0 24px;min-width:0}.f{margin:0 0 22px}.e{color:#a3190f;font-weight:600}
.rate{display:flex;gap:8px;margin-top:12px}.rate svg{width:36px;height:36px}.rate label{position:relative;flex:1;min-width:0;font-weight:400}.rate input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.rate span{display:grid;justify-items:center;gap:4px;padding:11px 0 8px;border:2px solid #a08f97;border-radius:14px;text-align:center;font-size:14px;line-height:1.3}.rate b{font-size:18px;white-space:nowrap}.rate input:checked+span{background:#2b1620;border-color:#2b1620;color:#fff}
.o{display:flex;align-items:center;gap:12px;min-height:52px;padding:9px 14px;margin:8px 0 0;border:2px solid #d5c8ce;border-radius:14px;font-weight:400}.o:has(:checked){border-color:#c81e30;background:#fdeef0}.o input{flex:none;width:20px;height:20px;margin:0;accent-color:#c81e30}
textarea,input[type=text],input[type=password]{display:block;width:100%;margin:8px 0 6px;padding:13px 14px;border:2px solid #85737b;border-radius:14px;background:#fff;color:inherit;font:inherit}
.n{border-radius:14px;padding:14px 16px;margin:16px 0;background:#e4f4e9}.n.bad{background:#fde6e3;margin:0 0 16px}
a:focus-visible,.b:focus-visible,input:focus-visible,textarea:focus-visible,.rate input:focus-visible+span{outline:3px solid #1a56c4;outline-offset:2px}
@media(prefers-reduced-motion:no-preference){.steam{animation:st 3s ease-in-out infinite alternate}@keyframes st{from{transform:translateY(5px);opacity:.3}to{transform:translateY(-4px);opacity:.75}}}
@media(min-width:760px){.hero .w{position:relative;min-height:470px}.hero h1{max-width:9em;margin-top:104px;font-size:clamp(44px,7.2vw,72px)}.hero p{max-width:min(22em,52%);font-size:21px}.chai{position:absolute;right:20px;bottom:26px;width:44%;max-width:460px}
.spots{grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:48px 40px;padding-top:56px}.spot,.spot+.spot{display:block;padding:0;border:0}.spot .pic{width:100%;padding:26px;border-radius:24px;margin-bottom:18px}.spot .pic svg{height:180px}
.top{display:grid;grid-template-columns:300px 1fr;gap:0 48px;align-items:center;padding-top:16px;padding-bottom:64px}.top .pic{width:300px;margin:0;padding:30px}.top .b,.wide{display:inline-block;width:auto}.two{display:grid;grid-template-columns:280px 1fr;gap:68px;align-items:start}nav{gap:0 22px}nav a{font-size:17px}nav span{flex-basis:auto;min-height:44px}}`.replace(/\n/g, '');

const ICON = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Crect width='9' height='9' rx='2' fill='%23b71c2b'/%3E%3Cpath d='M2 4h5a2.5 2.5 0 0 1-5 0' fill='%23fff'/%3E%3C/svg%3E">`;

const MARK = '<svg viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#b71c2b"/><path d="M6 14h18a9 9 0 0 1-18 0" fill="#fff"/><path d="M11 11q-2-2 0-4M15 11q-2-2 0-4M19 11q-2-2 0-4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';

const LOGO = `<a class="logo f8" href="/">${MARK}Zomato Lite</a>`;
const page = (title, body) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffc43d"><title>${esc(title)}</title><meta name="description" content="Food spot ratings and reviews that open fast on a slow phone network.">${ICON}<style>${CSS}</style></head><body>${body}<footer><div class="w">Made to open on 2G. <a href="/privacy">Privacy</a><br>An independent project, not connected with Zomato.</div></footer></body></html>`;
const narrow = (title, body) => page(title, `<header class="w nar">${LOGO}</header><main class="w nar">${body}</main>`);

const level = (score) => (score == null ? 'g0' : score >= 3.5 ? '' : score >= 2.5 ? 'g3' : 'g1');
const badge = (score, text) => `<span class="g ${level(score)}">${text ?? `${score} ★`}</span>`;
const scoreBadge = (spot) => (spot.totalReviews ? badge(spot.averageRating, `${spot.averageRating.toFixed(1)} ★`) : badge(null, 'New'));
const count = (n) => (n ? `${n} review${n === 1 ? '' : 's'}` : 'No reviews yet');
const day = (date) => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const time = (date) => new Date(date).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
const stamp = (date) => `<time datetime="${new Date(date).toISOString()}">${day(date)}, ${time(date)}</time>`;
const facts = (spot) => `<span class="fa">${FORK}<span class="vh">Cuisine: </span>${esc(spot.cuisine)}</span><span class="fa">${PIN}<span class="vh">Location: </span>${esc(spot.area)}</span>`;
const alertBox = (message) => (message ? `<p class="n bad" role="alert">${esc(message)}</p>` : '');
const fieldError = (id, message) => (message ? `<div class="e" id="${id}-e">${esc(message)}</div>` : '');
const described = (id, message) => (message ? ` aria-invalid="true" aria-describedby="${id}-e"` : '');

const sample = (spot) => (spot.isSample ? ', sample' : '');

// One big drawing, then a plain list. Each food spot shows a dish, its name, cuisine, area and score.
export const listPage = (spots) => page('Zomato Lite: food spots and reviews', `<div class="hero"><div class="w"><header>${LOGO}</header><h1>Eat somewhere good today</h1><p>See what people say about the food, then add your own review.</p>${chai}</div></div><main class="w"><h2 class="vh">Food spots</h2><div class="spots">${spots.map((spot) => `<a class="spot" href="/restaurant/${spot.id}"><span class="pic">${dish(spot)}</span><span class="t"><span class="name f8">${esc(spot.name)}</span><span class="m">${esc(spot.cuisine)}</span><span class="m">${esc(spot.area)}</span><span class="sco">${scoreBadge(spot)}<span class="m s">${count(spot.totalReviews)}${sample(spot)}</span></span></span></a>`).join('')}</div>${spots.length ? '' : '<p>No food spots yet. Please check back soon.</p>'}</main>`);

const NOTICES = {
  published: 'Thank you. Your review is posted.',
  pending: 'Thanks. We are checking this review before it appears.',
  reported: 'Thank you. A person will look at your report.',
};

const RATINGS = { 1: 'Bad', 2: 'Poor', 3: 'Okay', 4: 'Good', 5: 'Great' };
const SORT_NAMES = { newest: 'Newest first', highest: 'Highest rated', lowest: 'Lowest rated' };

const reviewCard = (review) => {
  const name = esc(review.displayName || 'Guest');
  return `<article class="rev">${badge(review.rating)}<p class="x">${esc(review.comment)}</p><div class="who m s">${name}, ${stamp(review.createdAt)}<a class="rep" href="/report/${review.id}" aria-label="Report review by ${name}, ${day(review.createdAt)}">Report</a></div></article>`;
};

export function restaurantPage(spot, { reviews, nextCursor }, sort, later, notice) {
  const path = `/restaurant/${spot.id}`;
  const told = NOTICES[notice] ? `<p class="n" role="status">${NOTICES[notice]}</p>` : '';
  const top = `<div class="top"><span class="pic">${dish(spot)}</span><div><h1>${esc(spot.name)}</h1>${facts(spot)}<span class="sco">${scoreBadge(spot)}<span class="m">${count(spot.totalReviews)}</span></span>${spot.isSample ? '<p class="m s">This is a sample, not a real place.</p>' : ''}<a class="b" href="/review/${spot.id}">Write a review</a></div></div>`;
  const shell = (body) => page(`${spot.name} reviews`, `<header class="w">${LOGO}</header><main class="w"><a class="back" href="/">All food spots</a>${told}${top}${body}</main>`);
  if (!spot.totalReviews) return shell('<h2>No reviews yet</h2><p>Have you eaten here? Tell others about the food, service and price.</p>');
  const split = `<section class="split"><h2>Ratings</h2><table>${[5, 4, 3, 2, 1].map((n) => `<tr><td>${n} ★</td><td><div class="bar"><i style="width:${Math.round((spot.stars[n] / spot.totalReviews) * 100)}%"></i></div></td><td>${spot.stars[n]}</td></tr>`).join('')}</table></section>`;
  const sorting = `<h2 id="reviews">Reviews</h2><nav aria-label="Sort reviews by"><span>Sort reviews by</span>${SORTS.map((name) => `<a href="${path}?sort=${name}#reviews"${name === sort ? ' aria-current="true"' : ''}>${SORT_NAMES[name]}</a>`).join('')}</nav>`;
  const more = nextCursor ? `<a class="b b2 wide" href="${path}?sort=${sort}&amp;cursor=${nextCursor}#reviews">More reviews</a>` : later ? `<a class="b b2 wide" href="${path}?sort=${sort}#reviews">Back to the first reviews</a>` : '';
  return shell(`<div class="two">${split}<section>${sorting}${reviews.map(reviewCard).join('')}<div class="end">${more}</div></section></div>`);
}

export function reviewForm(spot, token, values = {}, error = null) {
  const wrong = error?.fields ?? {};
  return narrow(`Review ${spot.name}`, `<a class="back" href="/restaurant/${spot.id}">Back to reviews</a><h1>${esc(spot.name)}</h1><p class="m">Only post if you have eaten here.</p>${alertBox(error?.message)}<form method="post" action="/api/reviews"><input type="hidden" name="restaurantId" value="${spot.id}"><input type="hidden" name="submissionToken" value="${esc(token)}"><fieldset${described('rating', wrong.rating)}><legend>Your rating</legend>${fieldError('rating', wrong.rating)}<div class="rate">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="rating" value="${n}"${String(values.rating) === String(n) ? ' checked' : ''}><span>${face(n)}<b>${n} ★</b>${RATINGS[n]}</span></label>`).join('')}</div></fieldset><div class="f"><label for="comment">Your review</label>${fieldError('comment', wrong.comment)}<textarea id="comment" name="comment" rows="5" maxlength="1000"${described('comment', wrong.comment)}>
${esc(values.comment)}</textarea><span class="m s">How were the food, service and price? Up to 1,000 characters.</span></div><div class="f"><label for="name">Your name (optional)</label>${fieldError('name', wrong.displayName)}<input type="text" id="name" name="displayName" maxlength="40" autocomplete="given-name" value="${esc(values.displayName)}"${described('name', wrong.displayName)}><span class="m s">Everyone can see this. Leave it empty to post as Guest.</span></div><button class="b">Post review</button><p class="m s" style="margin-top:12px">If your signal drops, go back and send again. It will only post once.</p></form>`);
}

export const reportForm = (review, values = {}, error = null) => narrow('Report a review', `<a class="back" href="/restaurant/${review.restaurantId}">Back to reviews</a><h1>Report a review</h1><p class="m">For ${esc(review.restaurantName)}</p><div class="box">${badge(review.rating)}<p class="x">${esc(review.comment)}</p></div>${alertBox(error?.message)}<form method="post" action="/api/reviews/${review.id}/reports"><fieldset${described('reason', error?.fields?.reason)}><legend>What is wrong?</legend>${fieldError('reason', error?.fields?.reason)}${Object.entries(REASONS).map(([key, text]) => `<label class="o"><input type="radio" name="reason" value="${key}"${values.reason === key ? ' checked' : ''}>${text}</label>`).join('')}</fieldset><div class="f"><label for="note">Anything else? (optional)</label>${fieldError('note', error?.fields?.note)}<textarea id="note" name="note" rows="3" maxlength="300">
${esc(values.note)}</textarea></div><button class="b">Send report</button></form>`);

export const errorPage = (message, link = '/', label = 'See all food spots') => narrow('Something is not right', `<h1>Sorry</h1><p>${esc(message)}</p><a class="b" href="${link}">${label}</a>`);

export const privacyPage = () => narrow('Privacy', `<h1>Privacy</h1><p>You can read and write reviews without an account.</p><h2>What we keep</h2><ul><li>Your rating, review and the name you type, if any. These are public.</li><li>A random code in a cookie, set when you open a form. It limits repeated reviews. We store only a scrambled copy, and delete it 30 days after your last review or report.</li><li>A scrambled copy of your network address, kept with a review for about a day to stop spam.</li><li>Counts of pages opened, without your name or code.</li></ul><p>We use no adverts or tracking scripts.</p><h2>Remove your review</h2><p>Tap “Report” next to it and choose “It is my own review, please remove it”.</p>`);

export const loginPage = (message) => narrow('Moderator sign-in', `<h1>Moderator sign-in</h1>${alertBox(message)}<form method="post" action="/api/moderation/login"><div class="f"><label for="code">Moderator code</label><input type="password" id="code" name="code" autocomplete="current-password" required></div><button class="b">Sign in</button></form>`);

const decisionButton = (review, decision, text, second) => `<form method="post" action="/api/moderation/reviews/${review.id}/decision" style="margin-top:8px"><input type="hidden" name="expectedStatus" value="${review.status}"><button class="b ${second ? 'b2' : ''}" name="decision" value="${decision}">${text}</button></form>`;
const spotForm = (spot) => `<form class="box" method="post" action="/api/moderation/restaurants">${spot ? `<input type="hidden" name="id" value="${spot.id}">` : ''}${['name', 'cuisine', 'area'].map((key) => `<div class="f"><label>${key[0].toUpperCase()}${key.slice(1)}<input type="text" name="${key}" maxlength="${key === 'cuisine' ? 60 : 80}" required value="${esc(spot?.[key])}"></label></div>`).join('')}<label class="o"><input type="checkbox" name="isActive"${!spot || spot.isActive ? ' checked' : ''}>Show on the site</label><label class="o"><input type="checkbox" name="isSample"${spot?.isSample ? ' checked' : ''}>Mark as a sample</label><button class="b" style="margin-top:12px">${spot ? 'Save changes' : 'Add food spot'}</button></form>`;

export const moderatePage = (queue, spots, notice) => narrow('Moderation', `<h1>Moderation</h1>${notice === 'saved' ? '<p class="n" role="status">Saved.</p>' : ''}<h2>Reviews to check (${queue.length})</h2><p class="m">Hide a review only if it is fake, abusive, private or about another place. Never hide one for being negative.</p>${queue.map((review) => `<div class="box">${badge(review.rating)} <b>${esc(review.displayName || 'Guest')}</b> <span class="m s">${esc(review.restaurantName)} · ${stamp(review.createdAt)}</span><p class="x">${esc(review.comment)}</p><p class="m s">${review.status === 'pending' ? `Not shown now. ${esc(review.statusReason)}.` : 'Shown now.'}${review.reports.map((report) => `<br>Report: ${esc(REASONS[report.reason])}${report.note ? `. “${esc(report.note)}”` : ''}`).join('')}</p>${decisionButton(review, 'publish', review.status === 'pending' ? 'Publish' : 'Keep')}${decisionButton(review, 'hide', 'Hide', true)}${review.reports.some((report) => report.reason === 'my_review') ? decisionButton(review, 'erase', 'Hide and erase the text', true) : ''}</div>`).join('') || '<p>Nothing to check.</p>'}<h2>Food spots</h2>${spots.map(spotForm).join('')}<h2>Add a food spot</h2>${spotForm()}<form method="post" action="/api/moderation/logout"><button class="b b2">Sign out</button></form>`);
