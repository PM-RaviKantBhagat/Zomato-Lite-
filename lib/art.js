// Every picture on the site, drawn as SVG inside the page. Shared pieces compress to almost nothing.
const dots = (colour, r, ...points) => points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join('');
const steam = (...points) => `<g class="steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55">${points.map(([x, y]) => `<path d="M${x} ${y}q-9-10 0-20t0-20"/>`).join('')}</g>`;
const svg = (box, body, extra = '') => `<svg viewBox="${box}" aria-hidden="true"${extra}>${body}</svg>`;

// Side view of a small bowl standing on the counter.
const pot = (x, y, w, food, metal = '#e4e8ee') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w / 3.4}" fill="${food}" stroke="${metal}" stroke-width="4"/><path d="M${x - w - 2} ${y}q3 ${w * 1.15} ${w * 0.7} ${w * 1.15}h${w * 0.6 + 4}q${w * 0.67} 0 ${w * 0.7} ${-w * 1.15}a${w + 2} ${w / 3} 0 0 1 ${-2 * w - 4} 0" fill="${metal}"/>`;

const burrito = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(.68)"><rect x="4" y="-27" width="150" height="54" rx="25" fill="#edc88d"/>${dots('#c98f4b', 5, [40, -13], [58, 6], [36, 13])}<path d="M68-29h76q14 0 14 29t-14 29H68l9-10-9-10 9-9-9-9 9-10z" fill="#e3e8ee"/><path d="M90-26l12 24-10 26M118-27l-9 28 12 25" fill="none" stroke="#b4bdc8" stroke-width="3"/><ellipse cx="11" rx="19" ry="28" fill="#f8dfb3"/><ellipse cx="10" rx="13" ry="21" fill="#4d9a3f"/>${dots('#fff7e6', 5, [8, -11], [14, 5])}${dots('#e0412b', 5.5, [15, -6], [6, 3], [11, 15])}</g>`;
const round = (x, y, r, food) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r - 3.5}" fill="${food}"/>`;

// Food stands on a counter whose top is at y = 150.
const FOOD = {
  wrap: `${burrito(206, 48, 84)}${burrito(256, 42, 90)}${burrito(306, 48, 96)}<path d="M176 112h160l-9 44H185z" fill="#d6262f"/><path d="M176 112h160l-3 12H179z" fill="#ffcf3f"/>${pot(148, 128, 17, '#67ad4c')}`,
  thali: `${pot(150, 122, 24, '#e2761b', '#c9d0d9')}${steam([143, 108], [158, 106])}<circle cx="262" cy="86" r="66" fill="#c3ccd6"/><circle cx="262" cy="84" r="65" fill="#eef1f5"/><circle cx="262" cy="84" r="57" fill="#d8dfe7"/>${round(230, 62, 18, '#f0ab25')}${round(262, 46, 18, '#cf3d22')}${round(294, 62, 18, '#3f8a38')}${dots('#fff5dc', 4, [289, 57], [299, 63], [291, 68])}${dots('#ffdf91', 2.5, [226, 58], [235, 66])}<path d="M217 104a24 20 0 0 1 48-5q3 28-22 28t-26-23" fill="#fff"/>${dots('#e5dcc6', 1.8, [229, 104], [240, 98], [250, 108], [238, 114], [254, 97])}<circle cx="286" cy="106" r="23" fill="#d99a4e"/><circle cx="283" cy="103" r="23" fill="#f3cd93"/>${dots('#b9783a', 3.2, [275, 96], [291, 95], [281, 110], [293, 107])}`,
  dosa: `<ellipse cx="256" cy="142" rx="88" ry="13" fill="#2f7d3b"/><path d="M170 142q86-14 172 0" fill="none" stroke="#7fbf6a" stroke-width="3"/><path d="M262 22l58 112q-56 22-112 2z" fill="#eda23a"/><path d="M262 22l58 112q-20 8-40 10z" fill="#d9822a"/><path d="M258 42l-36 88M262 46l-14 92M264 50l8 90" fill="none" stroke="#c46f1e" stroke-width="3" stroke-linecap="round"/><path d="M252 40l-34 86" fill="none" stroke="#ffd38a" stroke-width="6" stroke-linecap="round"/>${pot(156, 126, 19, '#fbfbf2')}${dots('#4d8f3a', 2.5, [150, 126], [160, 128], [156, 123])}${pot(332, 130, 15, '#d9531e')}${steam([262, 20])}`,
  bowl: `${pot(258, 94, 66, '#e58a22', '#f4f6fa')}${dots('#4d9a3f', 5, [226, 94], [274, 86], [296, 97])}${dots('#fff3d8', 6, [246, 101], [262, 86], [284, 102])}${dots('#cf3d22', 5, [214, 97], [240, 85], [268, 105])}${steam([232, 74], [258, 70], [284, 74])}${pot(158, 128, 17, '#cf3d22')}`,
};
const HATS = [
  '<path d="M-17 16h34v-8q12-4 8-14t-15-6q-10-9-20 0-11-4-15 6t8 14z" fill="#fff"/><path d="M-17 11h34" stroke="#d9dde4" stroke-width="3"/>',
  '<path d="M-19 20q-3-26 19-26t19 26l-5-9q-16 4-28-3z" fill="#2a1a22"/>',
  '<circle cx="13" cy="-7" r="9" fill="#2a1a22"/><path d="M-19 24q-4-31 19-31t19 31q-3-14-13-19-9 9-22 8z" fill="#2a1a22"/>',
];
const person = (n, shirt) => `<g transform="translate(74 50)"><path d="M-42 104V80q0-26 30-28h24q30 2 30 28v24z" fill="${shirt}"/><path d="M-9 42h18v14q-9 9-18 0z" fill="#9c5f3a"/><ellipse cy="26" rx="18" ry="21" fill="#b8754a"/>${HATS[n]}${dots('#2a1a22', 2.2, [-7, 25], [7, 25])}${n === 2 ? '<circle cy="16" r="2" fill="#d6262f"/>' : '<path d="M-9 34q5-5 9-1 4-4 9 1-5 3-9 1-4 2-9-1" fill="#2a1a22"/>'}<path d="M-6 38q6 5 12 0" fill="none" stroke="#6d2f20" stroke-width="2.2" stroke-linecap="round"/><path d="M-26 62l8 42h36l8-42q-12 8-26 8t-26-8" fill="#fff" opacity=".9"/></g>`;

const jars = (x, y, ...colours) => colours.map((c, i) => `<rect x="${x + i * 24}" y="${y - 22}" width="17" height="22" rx="4" fill="${c}"/><rect x="${x + i * 24 + 2}" y="${y - 27}" width="13" height="6" rx="2" fill="#f3e2c0"/>`).join('');

const kindOf = (spot) => {
  const text = `${spot.name} ${spot.cuisine}`;
  return /burrito|wrap|roll|mexican|kebab/i.test(text) ? 'wrap' : /south|dosa|idli/i.test(text) ? 'dosa' : /indian|dhaba|punjab|thali|biryani|curry/i.test(text) ? 'thali' : 'bowl';
};
// wall, sign, sign text, awning, shirt
const PAINT = [
  ['#ffb92e', '#c81e30', '#fff', '#c81e30', '#1f7a6d'],
  ['#2fa58c', '#ffd53d', '#2b1620', '#137a50', '#d6442f'],
  ['#f2809c', '#2b2f86', '#ffe06a', '#2b2f86', '#e8a020'],
  ['#6fb7e8', '#d8451f', '#fff', '#d8451f', '#5a3b9c'],
  ['#a98be0', '#1d5c50', '#fff3b8', '#1d5c50', '#c81e30'],
];
export const paint = (spot) => PAINT[(spot.id - 1) % PAINT.length];
export const paintStyle = (spot) => {
  const [wall, sign, ink, awning] = paint(spot);
  return `--wall:${wall};--sign:${sign};--ink:${ink};--aw:${awning}`;
};

// The open shop: shelves, lamp, cook and food.
export const shopWindow = (spot) => svg('0 0 360 176', `<rect width="360" height="176" fill="#54243a"/><path d="M0 58h128M196 40h164" stroke="#7d3f55" stroke-width="5"/>${jars(8, 56, '#e0412b', '#f0ab25', '#5ba34a')}${jars(312, 38, '#f0ab25', '#e0412b')}<path d="M180 0v14" stroke="#2a1a22" stroke-width="3"/><path d="M110 176l54-150h32l54 150z" fill="#ffdf8a" opacity=".16"/><path d="M160 28q2-16 20-16t20 16z" fill="#ffcf3f"/><ellipse cx="180" cy="28" rx="12" ry="4" fill="#fff6d2"/>${person(spot.id % 3, paint(spot)[4])}<rect y="150" width="360" height="26" fill="#8d5230"/><rect y="148" width="360" height="8" fill="#c98850"/>${FOOD[kindOf(spot)]}`, ' preserveAspectRatio="xMidYMax slice"');

// Upstairs: two shuttered windows, a balcony rail and a pot plant.
const shutter = (x) => `<path d="M${x} 78V46q26-30 52 0v32z" fill="#54243a"/><path d="M${x} 78V46q12-14 24-15v47zM${x + 52} 78V46q-12-14-24-15v47z" fill="#fff" opacity=".88"/><path d="M${x + 5} 52h15m-15 9h15m-15 9h15M${x + 32} 52h15m-15 9h15m-15 9h15" stroke="var(--aw)" stroke-width="3"/><path class="lit" d="M${x + 24} 78V31h4v47z"/><rect x="${x - 6}" y="78" width="64" height="6" rx="2" fill="#fff"/>`;
export const upstairs = (spot) => svg('0 -14 360 114', `<path d="M0 100V16h360v84z" fill="var(--wall)"/><path d="M0 8h360v10H0z" fill="#fff"/><path d="M0 18h360v5H0z" fill="#2b1620" opacity=".15"/>${spot.id % 2 ? '<path d="M132 9q48-34 96 0z" fill="var(--wall)" stroke="#fff" stroke-width="5"/>' : ''}${shutter(66)}${shutter(242)}<path d="M166 78h28l-4 18h-20z" fill="#b5502c"/><path d="M180 78q-22-6-20-26 18 4 20 20 0-22 14-30 10 20-14 36" fill="#2f8a4a"/>`);

// India time decides the sky: morning, day, evening or night.
export const skyAt = (now = new Date()) => {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }).format(now));
  return hour < 5 || hour >= 19 ? 'night' : hour < 10 ? 'morning' : hour < 17 ? 'day' : 'evening';
};

// Bhopal behind the street: the lake, Taj-ul-Masajid and the old city roofs.
const dome = (x, y, w) => `<path d="M${x - w} ${y}q${-w * 0.3} ${-w} ${w} ${-w * 1.7}q${w * 1.3} ${w * 0.7} ${w} ${w * 1.7}z"/><path d="M${x} ${y - w * 1.6}v${-w * 0.5}" stroke="currentColor" stroke-width="3"/>`;
const minaret = (x, top) => `<path d="M${x - 9} 200V${top + 22}h18V200z"/><path d="M${x - 14} ${top + 58}h28v7h-28zM${x - 13} ${top + 20}h26v6h-26z"/>${dome(x, top + 20, 9)}`;
export const skyline = svg('0 0 1200 200', `<g fill="currentColor"><path d="M0 200v-34h60v-18h70v24h80v-36h54v26h90v-14h60v52zM1200 200v-52h-60v-20h-76v30h-70v-22h-60v64z"/><path d="M560 200v-72h330v72z"/>${dome(640, 130, 30)}${dome(725, 130, 42)}${dome(810, 130, 30)}${minaret(545, 6)}${minaret(905, 6)}</g>`, ' class="skyline" preserveAspectRatio="xMidYMax slice"');
const kite = (x, y, a, b) => `<g transform="translate(${x} ${y})"><path d="M0-22l18 22L0 24-18 0z" fill="${a}"/><path d="M0-22l18 22H-18z" fill="${b}"/><path d="M0 24q14 26-4 46t2 44" fill="none" stroke="currentColor" stroke-width="1.5"/></g>`;
export const kites = svg('0 0 300 180', `${kite(60, 40, '#d6262f', '#ffcf3f')}${kite(190, 74, '#2b2f86', '#f2809c')}${kite(262, 30, '#1d8a5a', '#fff')}`, ' class="kites"');

export const rickshaw = svg('0 0 170 120', `<ellipse cx="86" cy="112" rx="74" ry="6" fill="#000" opacity=".25"/><path d="M22 34Q26 12 50 12h56q20 0 28 24l16 34q8 4 8 14v12H16V66z" fill="#ffc933"/><path d="M16 70h140q2 5 2 14v12H16z" fill="#1d8a5a"/><path d="M60 26h40q14 0 20 14l12 30H60z" fill="#bfe6f5"/><path d="M30 34q2-8 10-8h12v44H28z" fill="#54243a"/><path d="M96 26v70M58 26v70" stroke="#26303a" stroke-width="5"/><circle cx="112" cy="50" r="9" fill="#b8754a"/><path d="M102 48q1-12 11-11t9 9z" fill="#2a1a22"/><path d="M98 72q2-13 14-13t15 13z" fill="#d6262f"/><circle cx="154" cy="78" r="6" fill="#fff6d2"/><g fill="#26303a"><circle cx="44" cy="98" r="15"/><circle cx="136" cy="98" r="15"/></g>${dots('#cfd6dd', 6, [44, 98], [136, 98])}`, ' class="auto"');

export const PIN = svg('0 0 16 16', '<path d="M8 1a5 5 0 0 0-5 5c0 3.6 5 9 5 9s5-5.4 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>');
export const FORK = svg('0 0 16 16', '<path d="M3 1h1v4h1V1h1v4h1V1h1v5a2.5 2.5 0 0 1-1.7 2.4V15H4.7V8.4A2.5 2.5 0 0 1 3 6zm7 0c2 0 3 2.5 3 5 0 1.5-.5 2.5-1.3 3v6H10z"/>');
const MOUTHS = ['M10 23q6-8 12 0', 'M10 22q6-4 12 0', 'M10 21h12', 'M9 19q7 7 14 0', 'M8 18h16q-1 9-8 9t-8-9z'];
export const face = (n) => svg('0 0 32 32', `<circle cx="16" cy="16" r="14" fill="#ffd53d"/>${dots('#2b1620', 2, [11, 13], [21, 13])}<path d="${MOUTHS[n - 1]}" fill="${n === 5 ? '#a3201f' : 'none'}" stroke="#2b1620" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`);
