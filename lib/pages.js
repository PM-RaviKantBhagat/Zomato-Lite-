// Finished HTML for every page. No scripts, fonts or image files are sent.
import { REASONS, SORTS } from './rules.js';

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const CSS = `*{box-sizing:border-box}html{color-scheme:light}body{margin:0;background:#fff;color:#1f1f26;font:16px/1.5 system-ui,-apple-system,Roboto,"Noto Sans",sans-serif}
a{color:#b71c2b}h1,h2,p,ul{margin:0 0 12px}h1{font-size:28px;line-height:1.15;font-weight:800;letter-spacing:-.4px;text-wrap:balance}h2{font-size:20px;line-height:1.3}
.w{max-width:1040px;margin:auto;padding:0 16px}.nar{max-width:600px}header{background:#fff;border-bottom:1px solid #e6e6ec}header a{display:inline-flex;align-items:center;gap:10px;min-height:56px;color:#1f1f26;font-weight:800;font-size:19px;text-decoration:none}header svg{width:30px;height:30px}
main{display:block}footer{padding:24px 0 36px;font-size:14px;color:#5a5a66}.m{color:#5a5a66}.s{font-size:14px}
.hero{padding:24px 0 18px}.hero p{margin:0;color:#5a5a66;font-size:17px}.hero h1{font-size:32px;margin-bottom:6px}
.list{display:grid;gap:18px}.card{display:block;background:#fff;border:1px solid #e6e6ec;border-radius:20px;overflow:hidden;color:inherit;text-decoration:none;box-shadow:0 4px 16px #1f1f2612}.card:hover{border-color:#b9b9c4;box-shadow:0 8px 24px #1f1f2624}.card:active{background:#faf6f6}
.pic{display:block;position:relative;height:160px;padding:10px}.pic svg{display:block;width:100%;height:100%}.d{display:block;padding:14px 16px 16px}.d b{font-size:21px;line-height:1.25}.r{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.q{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;margin-top:12px;padding-top:12px;border-top:1px solid #ececf1}.go{display:block;margin-top:12px;padding-top:12px;border-top:1px solid #ececf1;color:#b71c2b;font-weight:700}
.fa{display:flex;gap:7px;align-items:center;margin-top:5px;color:#5a5a66;line-height:1.35}.fa svg{flex:none;width:16px;height:16px;fill:#b71c2b}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.tag{position:absolute;left:12px;top:12px;background:#fff;color:#1f1f26;border-radius:7px;padding:2px 9px;font-size:13px;font-weight:700}
.g{display:inline-block;border-radius:8px;padding:2px 9px;color:#fff;font-weight:700;white-space:nowrap;background:#1b7a3d}.g3{background:#8a5a00}.g1{background:#b3261e}.g0{background:#5a5a66}
.top .back{padding-top:14px}.top .pic{height:172px;border-radius:20px;margin-bottom:16px}.top h1{margin-bottom:4px}.top p{margin:0}.top .n{margin-top:18px}.sc{flex:none;text-align:center;font-size:13px;line-height:1.3;color:#5a5a66}.sc .g{display:block;padding:5px 11px;margin-bottom:4px;font-size:19px}
.ask{margin:18px 0 0;padding:14px 16px 16px;border-radius:16px;background:#fdf1f0}.ask p{margin:0 0 10px;font-weight:700}.pick{display:flex;gap:8px}.pick a{flex:1;padding:9px 0 11px;border:1px solid #e3b9bb;border-radius:12px;background:#fff;color:#b71c2b;font-size:24px;line-height:1.1;text-align:center;text-decoration:none}.pick a:hover{border-color:#b71c2b}.pick small{display:block;margin-top:2px;color:#1f1f26;font-size:13px}
.bar1{position:sticky;bottom:0;margin-top:20px;padding:10px 0;background:#fff;border-top:1px solid #e6e6ec}
.b{display:block;width:100%;min-height:50px;padding:11px 20px;border:1px solid #b71c2b;border-radius:12px;background:#b71c2b;color:#fff;font:inherit;font-size:17px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer}.b2{background:#fff;color:#b71c2b}.b:active{opacity:.85}
.box{border:1px solid #e6e6ec;border-radius:16px;padding:18px 16px;margin:16px 0}.split{padding:22px 0 0}.big{font-size:46px;line-height:1;font-weight:800;letter-spacing:-1px}.sum{display:flex;gap:16px;align-items:center;margin-bottom:12px}
.st{position:relative;display:inline-block;color:#d5d5de;font-size:20px;line-height:1.2;white-space:nowrap}.st i{position:absolute;left:0;top:0;overflow:hidden;color:#c77700;font-style:normal}
table{width:100%;border-spacing:0 6px}td{padding:0}td:first-child{width:40px}td:last-child{width:36px;text-align:right}.bar{height:9px;border-radius:5px;background:#ececf1}.bar i{display:block;height:9px;border-radius:5px;background:#1b7a3d}.bar .g3{background:#c77700}.bar .g1{background:#b3261e}
.by{display:flex;align-items:center;gap:7px;margin:0 0 8px;font-weight:700}.by svg{width:18px;height:18px;fill:#b71c2b}nav{display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 16px;padding:4px;border:1px solid #c9c9d2;border-radius:14px;background:#f5f5f8}nav a{display:grid;place-items:center;min-height:46px;padding:4px;border-radius:10px;color:#1f1f26;font-size:15px;line-height:1.2;text-align:center;text-decoration:none}nav a[aria-current]{background:#b71c2b;color:#fff;font-weight:700}
.rev{padding:18px 0;border-top:1px solid #e6e6ec}.rev:first-of-type{border-top:0;padding-top:6px}.who{display:flex;gap:11px;align-items:center;min-width:0;line-height:1.35}.who b{overflow-wrap:anywhere}.av{flex:none;width:42px;height:42px;border-radius:50%;font-weight:700;font-size:18px;line-height:42px;text-align:center;background:#fde3d8}.a1{background:#dcefe1}.a2{background:#e2e6fb}.a3{background:#fbeec4}.a4{background:#f5e0f1}
.x{white-space:pre-line;overflow-wrap:anywhere;margin:10px 0 0;font-size:17px}.rep{display:inline-block;padding:4px 8px;color:#5a5a66}.end{padding-top:18px;border-top:1px solid #e6e6ec}.end p{margin:0 0 12px}
.fh{display:flex;gap:14px;align-items:center;margin-bottom:6px}.fh h1{margin:0;font-size:25px;overflow-wrap:anywhere}.fh .pic{flex:none;width:92px;height:64px;padding:6px;border-radius:14px}
label,legend{font-weight:700}legend{padding:0}fieldset{border:0;padding:0;margin:0 0 22px;min-width:0}.f{margin:0 0 22px}.e{color:#a3190f;font-weight:600}
.rate{display:flex;gap:8px;margin-top:10px}.rate label{position:relative;flex:1;min-width:0;font-weight:400}.rate input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.rate span{display:block;padding:12px 0 10px;border:1px solid #b9b9c4;border-radius:12px;background:#fff;text-align:center;font-size:13px}.rate b{display:block;font-size:19px;line-height:1.3;white-space:nowrap}.rate input:checked+span{background:#1b7a3d;border-color:#1b7a3d;color:#fff}.rate input:checked+.g3{background:#8a5a00;border-color:#8a5a00}.rate input:checked+.g1{background:#b3261e;border-color:#b3261e}.rate input:focus-visible+span{outline:3px solid #1a56c4;outline-offset:2px}
.o{display:flex;align-items:center;gap:12px;min-height:50px;padding:9px 14px;margin:8px 0 0;background:#fff;border:1px solid #c9c9d2;border-radius:12px;font-weight:400}.o:has(:checked){border-color:#b71c2b;background:#fdeef0}.o input{flex:none;width:20px;height:20px;margin:0;accent-color:#b71c2b}
textarea,input[type=text],input[type=password]{display:block;width:100%;margin:8px 0 6px;padding:12px 13px;border:1px solid #85858f;border-radius:12px;background:#fff;color:inherit;font:inherit}
.n{border-radius:12px;padding:13px 15px;margin:16px 0 0;background:#e3f3e8;border:1px solid #1b7a3d}.n.bad{background:#fdeceb;border-color:#b3261e;margin:0 0 16px}.in{padding-top:18px}.back{display:inline-block;padding:4px 0 10px}a:focus-visible,.b:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #1a56c4;outline-offset:2px}
@media(min-width:760px){.hero{padding:40px 0 24px}.hero h1{font-size:42px}.list{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}.top .w{display:grid;grid-template-columns:1fr 1fr;gap:0 36px;align-items:center}.top .back{grid-column:1/3}.top .pic{height:270px;order:2;margin:0}.top h1{font-size:40px}.two{display:grid;grid-template-columns:320px 1fr;gap:48px;align-items:start}.bar1{display:none}.nar .box{padding:24px}.wide{display:inline-block;width:auto}.end+.wide{margin-top:4px}}@media(max-width:759px){.wide{display:none}}`.replace(/\n/g, '');

const ICON = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Crect width='9' height='9' rx='2' fill='%23b71c2b'/%3E%3Cpath d='M2 4h5a2.5 2.5 0 0 1-5 0' fill='%23fff'/%3E%3C/svg%3E">`;

const MARK = '<svg viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#b71c2b"/><path d="M6 14h18a9 9 0 0 1-18 0" fill="#fff"/><path d="M11 11q-2-2 0-4M15 11q-2-2 0-4M19 11q-2-2 0-4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';

// The body brings its own width: "w" is the wide column and "w nar" the narrow one.
export const layout = (title, body) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffffff"><title>${esc(title)}</title><meta name="description" content="Food spot ratings and reviews that open fast on a slow phone network.">${ICON}<style>${CSS}</style></head><body><header><div class="w"><a href="/">${MARK}Zomato Lite</a></div></header><main>${body}</main><footer><div class="w">Made to open on 2G. <a href="/privacy">Privacy</a><br>An independent project, not connected with Zomato.</div></footer></body></html>`;
const narrow = (title, body) => layout(title, `<div class="w nar in">${body}</div>`);

const level = (score) => (score == null ? 'g0' : score >= 3.5 ? '' : score >= 2.5 ? 'g3' : 'g1');
const badge = (score, text) => `<span class="g ${level(score)}">${text ?? `${score} ★`}</span>`;
const scoreBadge = (spot) => (spot.totalReviews ? badge(spot.averageRating, `${spot.averageRating.toFixed(1)} ★`) : badge(null, 'New'));
const count = (n) => (n ? `${n} review${n === 1 ? '' : 's'}` : 'No reviews yet');
const day = (date) => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const time = (date) => new Date(date).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
const stamp = (date) => `<time datetime="${new Date(date).toISOString()}">${day(date)}, ${time(date)}</time>`;
const PIN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1a5 5 0 0 0-5 5c0 3.6 5 9 5 9s5-5.4 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>';
const FORK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h1v4h1V1h1v4h1V1h1v5a2.5 2.5 0 0 1-1.7 2.4V15H4.7V8.4A2.5 2.5 0 0 1 3 6zm7 0c2 0 3 2.5 3 5 0 1.5-.5 2.5-1.300 3v6H10z"/></svg>';
const facts = (spot) => `<span class="fa">${FORK}<span class="vh">Cuisine: </span>${esc(spot.cuisine)}</span><span class="fa">${PIN}<span class="vh">Location: </span>${esc(spot.area)}</span>`;
const alertBox = (message) => (message ? `<p class="n bad" role="alert">${esc(message)}</p>` : '');
const fieldError = (id, message) => (message ? `<div class="e" id="${id}-e">${esc(message)}</div>` : '');
const described = (id, message) => (message ? ` aria-invalid="true" aria-describedby="${id}-e"` : '');

// Drawn dishes stand in for photos. Each one is well under 1 KB once compressed.
const bowl = (x, y, r, food) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7f8fa"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="${food}"/>`;
const dots = (colour, r, ...points) => points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join('');
const wrap = `<g><rect x="6" y="-27" width="150" height="54" rx="25" fill="#eac184"/>${dots('#c98f4b', 5, [44, -12], [62, 8], [40, 14])}${dots('#d9a863', 3, [54, -4], [70, -14], [30, 2])}<path d="M78-29h64q18 0 18 29t-18 29H78l9-10-9-10 9-9-9-9 9-10z" fill="#dfe4ea"/><path d="M98-26l14 24-12 25M124-27l-9 28 14 25M144-22l-8 22 9 20" fill="none" stroke="#b4bdc8" stroke-width="3"/><ellipse cx="12" rx="19" ry="28" fill="#f6dcae"/><ellipse cx="11" rx="13" ry="21" fill="#4d8f3a"/>${dots('#fff7e6', 5, [8, -10], [14, 4])}${dots('#d8402b', 5, [15, -7], [7, 3], [12, 14])}</g>`;
const DISHES = {
  wrap: ['#c2452d', `<ellipse cx="160" cy="84" rx="132" ry="68" fill="#a83722"/><g transform="translate(74 74) rotate(-14)">${wrap}</g><g transform="translate(96 118) rotate(-14)">${wrap}</g>${bowl(66, 40, 22, '#5fa04a')}`],
  thali: ['#1d6b45', `<circle cx="160" cy="80" r="78" fill="#cfd6dd"/><circle cx="160" cy="80" r="70" fill="#e6eaee"/>${bowl(118, 58, 23, '#e9a21f')}${bowl(160, 36, 23, '#b8371f')}${bowl(202, 58, 23, '#3f7d35')}${dots('#fff5dc', 5, [195, 52], [208, 62], [199, 66])}${dots('#f6cf78', 3, [112, 54], [124, 62])}<path d="M104 106a30 24 0 0 1 58-6q4 34-26 34t-32-28" fill="#fff"/>${dots('#e3dccb', 2, [118, 108], [130, 100], [142, 112], [128, 120], [148, 100])}<circle cx="188" cy="106" r="29" fill="#d99a4e"/><circle cx="184" cy="102" r="29" fill="#efc88d"/>${dots('#b9783a', 4, [174, 94], [194, 92], [182, 110], [198, 108])}`],
  dosa: ['#a86400', `<path d="M10 92Q60 10 170 12t140 66Q262 150 150 150T10 92" fill="#3c8a3f"/><path d="M12 92Q160 62 308 78" fill="none" stroke="#a6d08e" stroke-width="4"/><path d="M80 34l12 44M130 20l10 50M190 16l2 52M244 28l-8 44M70 126l16-42M130 146l12-70M200 146l-2-72M252 128l-10-54" stroke="#2f7433" stroke-width="3"/><g transform="rotate(-7 160 96)"><rect x="40" y="76" width="236" height="46" rx="23" fill="#d98a2b"/><path d="M52 84q106-10 212 0" fill="none" stroke="#f3bd68" stroke-width="7" stroke-linecap="round"/><path d="M60 112q100 8 196 0" fill="none" stroke="#a85f16" stroke-width="4" stroke-linecap="round"/>${dots('#b56a1c', 4, [96, 98], [140, 104], [188, 96], [230, 104])}</g>${bowl(118, 44, 23, '#fbfbf4')}${dots('#4d8f3a', 3, [112, 40], [124, 46], [117, 52])}${bowl(178, 40, 23, '#cf5a1b')}${dots('#f0b04a', 4, [172, 36], [185, 44])}`],
  bowl: ['#35508f', `<ellipse cx="160" cy="142" rx="92" ry="12" fill="#28407a"/><path d="M78 72h164q-4 68-82 68T78 72" fill="#f3f5fa"/><ellipse cx="160" cy="72" rx="82" ry="24" fill="#dfe4f0"/><ellipse cx="160" cy="72" rx="73" ry="18" fill="#e08a24"/>${dots('#4d8f3a', 6, [128, 70], [176, 64], [200, 74])}${dots('#fff3d8', 7, [148, 78], [160, 64], [184, 80])}${dots('#c23a24', 5, [112, 74], [140, 62], [166, 82])}<path d="M130 40q-10-12 0-24M160 36q-10-12 0-24M190 40q-10-12 0-24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`],
};
const dish = (spot) => {
  const text = `${spot.name} ${spot.cuisine}`;
  const kind = /burrito|wrap|roll|mexican|kebab/i.test(text) ? 'wrap' : /south|dosa|idli/i.test(text) ? 'dosa' : /indian|dhaba|punjab|thali|biryani|curry/i.test(text) ? 'thali' : 'bowl';
  return { colour: DISHES[kind][0], picture: `<svg viewBox="0 0 320 160" aria-hidden="true">${DISHES[kind][1]}</svg>` };
};

export const listPage = (spots) => layout('Zomato Lite: food spots and reviews', `<div class="hero"><div class="w"><h1>Find a good place to eat</h1><p>Ratings from people who ate there</p></div></div><div class="w"><div class="list">${spots.map((spot) => {
  const { colour, picture } = dish(spot);
  return `<a class="card" href="/restaurant/${spot.id}"><span class="pic" style="background:${colour}">${picture}${spot.isSample ? '<span class="tag">Sample</span>' : ''}</span><span class="d"><span class="r"><b>${esc(spot.name)}</b>${scoreBadge(spot)}</span>${facts(spot)}${spot.latestComment ? `<span class="q">“${esc(spot.latestComment)}”</span><span class="m s">${esc(spot.latestName || 'Guest')} · ${count(spot.totalReviews)}</span>` : '<span class="go">Be the first to review ›</span>'}</span></a>`;
}).join('') || '<div class="box">No food spots yet. Please check back soon.</div>'}</div></div>`);

const NOTICES = {
  published: 'Thank you. Your review is posted.',
  pending: 'Thanks. We are checking this review before it appears.',
  reported: 'Thank you. A person will look at your report.',
};

const SORT_NAMES = { newest: 'Newest first', highest: 'Highest rated', lowest: 'Lowest rated' };

const stars = (score) => `<span class="st" aria-hidden="true">★★★★★<i style="width:${score * 20}%">★★★★★</i></span>`;

function reviewCard(review) {
  const name = review.displayName || 'Guest';
  const [initial] = name;
  return `<article class="rev"><div class="r"><div class="who"><span class="av a${initial.codePointAt(0) % 5}" aria-hidden="true">${esc(initial.toUpperCase())}</span><span><b>${esc(name)}</b><br><span class="m s">${stamp(review.createdAt)}</span><a class="rep s" href="/report/${review.id}" aria-label="Report review by ${esc(name)}, ${day(review.createdAt)}">Report</a></span></div>${badge(review.rating)}</div><p class="x">${esc(review.comment)}</p></article>`;
}

export function restaurantPage(spot, { reviews, nextCursor }, sort, later, notice) {
  const path = `/restaurant/${spot.id}`;
  const { colour, picture } = dish(spot);
  const write = (where) => `<a class="b ${where}" href="/review/${spot.id}">Write a review</a>`;
  const bar = `<div class="bar1"><div class="w">${write('')}</div></div>`;
  const ask = `<div class="ask"><p>Been here? Tap to rate it</p><div class="pick">${[1, 2, 3, 4, 5].map((n) => `<a href="/review/${spot.id}?rating=${n}" aria-label="Rate it ${n} out of 5">☆<small>${n}</small></a>`).join('')}</div></div>`;
  const told = NOTICES[notice] && `<p class="n" role="status">${NOTICES[notice]}</p>`;
  const top = `<div class="top"><div class="w"><a class="back" href="/">‹ All food spots</a>${later ? '' : `<div class="pic" style="background:${colour}">${picture}</div>`}<div><div class="r"><div><h1>${esc(spot.name)}</h1><p>${facts(spot)}</p></div><div class="sc">${scoreBadge(spot)}${count(spot.totalReviews)}</div></div>${later ? '' : `${spot.isSample ? '<p class="m s">This is a sample, not a real place.</p>' : ''}${told || ask}`}</div></div></div>`;
  if (!spot.totalReviews) return layout(`${spot.name} reviews`, `${top}<div class="w"><div class="box"><h2>No reviews yet</h2><p>Have you eaten here? Tell others about the food, service and price. It takes less than a minute.</p>${write('wide')}</div></div>${bar}`);
  const split = `<section class="split"><h2>Ratings</h2><div class="sum"><span class="big">${spot.averageRating.toFixed(1)}</span><span>${stars(spot.averageRating)}<br><span class="m s">${count(spot.totalReviews)}</span></span></div><table>${[5, 4, 3, 2, 1].map((n) => `<tr><td>${n} ★</td><td><div class="bar"><i class="${level(n)}" style="width:${Math.round((spot.stars[n] / spot.totalReviews) * 100)}%"></i></div></td><td>${spot.stars[n]}</td></tr>`).join('')}</table></section>`;
  const sorting = `<h2 id="reviews" class="in">Reviews</h2><p class="by"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1l3.5 4H5v9H3V5H.5zM12 15l-3.5-4H11V2h2v9h2.5z"/></svg>Sort reviews by</p><nav aria-label="Sort reviews by">${SORTS.map((name) => `<a href="${path}?sort=${name}#reviews"${name === sort ? ' aria-current="true"' : ''}>${SORT_NAMES[name]}</a>`).join('')}</nav>`;
  const more = nextCursor ? `<a class="b b2" href="${path}?sort=${sort}&amp;cursor=${nextCursor}#reviews">More reviews</a>` : `<p class="m">You have reached the last review.</p>${later ? `<a class="b b2" href="${path}?sort=${sort}#reviews">Back to the first reviews</a>` : ''}`;
  return layout(`${spot.name} reviews`, `${top}<div class="w two">${split}<section>${sorting}${reviews.map(reviewCard).join('')}<div class="end">${more}</div>${write('wide')}</section></div>${bar}`);
}

export function reviewForm(spot, token, values = {}, error = null) {
  const wrong = error?.fields ?? {};
  const { colour, picture } = dish(spot);
  const names = { 1: 'Bad', 2: 'Poor', 3: 'Okay', 4: 'Good', 5: 'Great' };
  return narrow(`Review ${spot.name}`, `<a class="back" href="/restaurant/${spot.id}">‹ Back to reviews</a><div class="fh"><span class="pic" style="background:${colour}">${picture}</span><h1>Review ${esc(spot.name)}</h1></div><p class="m">Only post if you have eaten here.</p>${alertBox(error?.message)}<form method="post" action="/api/reviews"><input type="hidden" name="restaurantId" value="${spot.id}"><input type="hidden" name="submissionToken" value="${esc(token)}"><fieldset${described('rating', wrong.rating)}><legend>Your rating</legend>${fieldError('rating', wrong.rating)}<div class="rate">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="rating" value="${n}"${String(values.rating) === String(n) ? ' checked' : ''}><span class="${level(n)}"><b>${n} ★</b>${names[n]}</span></label>`).join('')}</div></fieldset><div class="f"><label for="comment">Your review</label>${fieldError('comment', wrong.comment)}<textarea id="comment" name="comment" rows="5" maxlength="1000"${described('comment', wrong.comment)}>
${esc(values.comment)}</textarea><span class="m s">How were the food, service and price? Up to 1,000 characters.</span></div><div class="f"><label for="name">Your name (optional)</label>${fieldError('name', wrong.displayName)}<input type="text" id="name" name="displayName" maxlength="40" autocomplete="given-name" value="${esc(values.displayName)}"${described('name', wrong.displayName)}><span class="m s">Everyone can see this. Leave it empty to post as Guest.</span></div><button class="b">Post review</button><p class="m s" style="margin-top:12px">If your signal drops, go back and send again. It will only post once.</p></form>`);
}

export const reportForm = (review, values = {}, error = null) => narrow('Report a review', `<a class="back" href="/restaurant/${review.restaurantId}">‹ Back to reviews</a><h1>Report a review</h1><p class="m">For ${esc(review.restaurantName)}</p><div class="box">${badge(review.rating)}<p class="x">${esc(review.comment)}</p></div>${alertBox(error?.message)}<form method="post" action="/api/reviews/${review.id}/reports"><fieldset${described('reason', error?.fields?.reason)}><legend>What is wrong?</legend>${fieldError('reason', error?.fields?.reason)}${Object.entries(REASONS).map(([key, text]) => `<label class="o"><input type="radio" name="reason" value="${key}"${values.reason === key ? ' checked' : ''}>${text}</label>`).join('')}</fieldset><div class="f"><label for="note">Anything else? (optional)</label>${fieldError('note', error?.fields?.note)}<textarea id="note" name="note" rows="3" maxlength="300">
${esc(values.note)}</textarea></div><button class="b">Send report</button></form>`);

export const errorPage = (message, link = '/', label = 'See all food spots') => narrow('Something is not right', `<h1>Sorry</h1><p>${esc(message)}</p><a class="b" href="${link}">${label}</a>`);

export const privacyPage = () => narrow('Privacy', `<h1>Privacy</h1><p>You can read and write reviews without an account.</p><h2>What we keep</h2><ul><li>Your rating, review and the name you type, if any. These are public.</li><li>A random code in a cookie, set when you open a form. It limits repeated reviews. We store only a scrambled copy, and delete it 30 days after your last review or report.</li><li>A scrambled copy of your network address, kept with a review for about a day to stop spam.</li><li>Counts of pages opened, without your name or code.</li></ul><p>We use no adverts or tracking scripts.</p><h2>Remove your review</h2><p>Tap “Report” next to it and choose “It is my own review, please remove it”.</p>`);

export const loginPage = (message) => narrow('Moderator sign-in', `<h1>Moderator sign-in</h1>${alertBox(message)}<form method="post" action="/api/moderation/login"><div class="f"><label for="code">Moderator code</label><input type="password" id="code" name="code" autocomplete="current-password" required></div><button class="b">Sign in</button></form>`);

const decisionButton = (review, decision, text, second) => `<form method="post" action="/api/moderation/reviews/${review.id}/decision" style="margin-top:8px"><input type="hidden" name="expectedStatus" value="${review.status}"><button class="b ${second ? 'b2' : ''}" name="decision" value="${decision}">${text}</button></form>`;
const spotForm = (spot) => `<form class="box" method="post" action="/api/moderation/restaurants">${spot ? `<input type="hidden" name="id" value="${spot.id}">` : ''}${['name', 'cuisine', 'area'].map((key) => `<div class="f"><label>${key[0].toUpperCase()}${key.slice(1)}<input type="text" name="${key}" maxlength="${key === 'cuisine' ? 60 : 80}" required value="${esc(spot?.[key])}"></label></div>`).join('')}<label class="o"><input type="checkbox" name="isActive"${!spot || spot.isActive ? ' checked' : ''}>Show on the site</label><label class="o"><input type="checkbox" name="isSample"${spot?.isSample ? ' checked' : ''}>Mark as a sample</label><button class="b" style="margin-top:12px">${spot ? 'Save changes' : 'Add food spot'}</button></form>`;

export const moderatePage = (queue, spots, notice) => narrow('Moderation', `<h1>Moderation</h1>${notice === 'saved' ? '<p class="n" role="status">Saved.</p>' : ''}<h2>Reviews to check (${queue.length})</h2><p class="m">Hide a review only if it is fake, abusive, private or about another place. Never hide one for being negative.</p>${queue.map((review) => `<div class="box">${badge(review.rating)} <b>${esc(review.displayName || 'Guest')}</b> <span class="m s">${esc(review.restaurantName)} · ${stamp(review.createdAt)}</span><p class="x">${esc(review.comment)}</p><p class="m s">${review.status === 'pending' ? `Not shown now. ${esc(review.statusReason)}.` : 'Shown now.'}${review.reports.map((report) => `<br>Report: ${esc(REASONS[report.reason])}${report.note ? `. “${esc(report.note)}”` : ''}`).join('')}</p>${decisionButton(review, 'publish', review.status === 'pending' ? 'Publish' : 'Keep')}${decisionButton(review, 'hide', 'Hide', true)}${review.reports.some((report) => report.reason === 'my_review') ? decisionButton(review, 'erase', 'Hide and erase the text', true) : ''}</div>`).join('') || '<p>Nothing to check.</p>'}<h2>Food spots</h2>${spots.map(spotForm).join('')}<h2>Add a food spot</h2>${spotForm()}<form method="post" action="/api/moderation/logout"><button class="b b2">Sign out</button></form>`);
