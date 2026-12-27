// Every picture on the site, drawn as SVG inside the page.
const dots = (colour, r, ...points) => points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join('');
const steam = (...points) => `<g class="steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55">${points.map(([x, y]) => `<path d="M${x} ${y}q-9-10 0-20t0-20"/>`).join('')}</g>`;
const svg = (box, body, extra = '') => `<svg viewBox="${box}" aria-hidden="true"${extra}>${body}</svg>`;

// Side view of a small bowl standing on the counter.
const pot = (x, y, w, food, metal = '#e4e8ee') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w / 3.4}" fill="${food}" stroke="${metal}" stroke-width="4"/><path d="M${x - w - 2} ${y}q3 ${w * 1.15} ${w * 0.7} ${w * 1.15}h${w * 0.6 + 4}q${w * 0.67} 0 ${w * 0.7} ${-w * 1.15}a${w + 2} ${w / 3} 0 0 1 ${-2 * w - 4} 0" fill="${metal}"/>`;

const burrito = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(.68)"><rect x="4" y="-27" width="150" height="54" rx="25" fill="#edc88d"/>${dots('#c98f4b', 5, [40, -13], [58, 6], [36, 13])}<path d="M68-29h76q14 0 14 29t-14 29H68l9-10-9-10 9-9-9-9 9-10z" fill="#e3e8ee"/><path d="M90-26l12 24-10 26M118-27l-9 28 12 25" fill="none" stroke="#b4bdc8" stroke-width="3"/><ellipse cx="11" rx="19" ry="28" fill="#f8dfb3"/><ellipse cx="10" rx="13" ry="21" fill="#4d9a3f"/>${dots('#fff7e6', 5, [8, -11], [14, 5])}${dots('#e0412b', 5.5, [15, -6], [6, 3], [11, 15])}</g>`;
const round = (x, y, r, food) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r - 3.5}" fill="${food}"/>`;

const kindOf = (spot) => {
  const text = `${spot.name} ${spot.cuisine}`;
  return /burrito|wrap|roll|mexican|kebab/i.test(text) ? 'wrap' : /south|dosa|idli/i.test(text) ? 'dosa' : /indian|dhaba|punjab|thali|biryani|curry/i.test(text) ? 'thali' : 'bowl';
};

// One dish for each kind of food, with nothing around it.
const FOOD = {
  wrap: `<g transform="translate(152 28) scale(1.62)">${burrito(0, 0, 122)}</g>`,
  thali: `<g transform="translate(-215 -7) scale(1.24)"><circle cx="254" cy="88" r="67" fill="#b9c3cd"/><circle cx="254" cy="85" r="67" fill="#f1f4f7"/><circle cx="254" cy="85" r="58" fill="#dbe1e8"/>${round(222, 62, 18, '#f0ab25')}${round(254, 46, 18, '#cf3d22')}${round(286, 62, 18, '#3f8a38')}<path d="M209 105a24 20 0 0 1 48-5q3 28-22 28t-26-23" fill="#fff"/><circle cx="277" cy="107" r="23" fill="#d99a4e"/><circle cx="275" cy="104" r="23" fill="#f3cd93"/>${dots('#c98f4b', 3, [267, 97], [283, 96], [273, 111], [285, 108])}</g>`,
  dosa: `<circle cx="100" cy="104" r="80" fill="#b9c3cd"/><circle cx="100" cy="100" r="80" fill="#f1f4f7"/><circle cx="100" cy="100" r="69" fill="#dbe1e8"/>${round(76, 66, 20, '#fbfbf2')}${round(124, 66, 20, '#d9531e')}<g transform="rotate(-10 100 122)"><rect x="4" y="98" width="192" height="46" rx="20" fill="#d9822a"/><rect x="4" y="98" width="192" height="36" rx="18" fill="#eda23a"/><path d="M24 109h112" stroke="#ffd38a" stroke-width="6" stroke-linecap="round"/></g>`,
  bowl: `<g transform="translate(-209 6) scale(1.2)">${pot(258, 72, 62, '#e58a22', '#dbe1e8')}${dots('#4d9a3f', 5, [226, 72], [274, 64], [296, 75])}${dots('#fff3d8', 6, [246, 79], [284, 80])}</g>`,
};
export const dish = (spot) => svg('0 0 200 200', FOOD[kindOf(spot)]);

// The one big picture: a glass of cutting chai and a samosa.
export const chai = svg('0 0 420 330', `<ellipse cx="288" cy="296" rx="124" ry="20" fill="#e3a21c"/><ellipse cx="288" cy="286" rx="124" ry="20" fill="#fff"/><path d="M286 132q12-10 22 4l84 124q10 18-10 23-90 20-186 0-20-5-8-23z" fill="#d98a35"/><path d="M286 132q12-10 22 4l84 124q10 18-10 23-34 8-70 10z" fill="#bd6d22"/><path d="M280 162l-66 92" stroke="#f0b264" stroke-width="9" stroke-linecap="round"/><ellipse cx="104" cy="306" rx="66" ry="10" fill="#e3a21c"/><path d="M32 96h144l-20 196q-2 14-16 14H68q-14 0-16-14z" fill="#fff" opacity=".6"/><path d="M39 126h130l-17 160q-1 10-11 10H67q-10 0-11-10z" fill="#b5622a"/><ellipse cx="104" cy="126" rx="65" ry="9" fill="#d08a4e"/><path d="M66 150l10 128M104 152v128M142 150l-10 128" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".22"/><ellipse cx="104" cy="96" rx="72" ry="10" fill="none" stroke="#fff" stroke-width="5"/>${steam([86, 74], [122, 66])}`, ' class="chai"');

export const PIN = svg('0 0 16 16', '<path d="M8 1a5 5 0 0 0-5 5c0 3.6 5 9 5 9s5-5.4 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>');
export const FORK = svg('0 0 16 16', '<path d="M3 1h1v4h1V1h1v4h1V1h1v5a2.5 2.5 0 0 1-1.7 2.4V15H4.7V8.4A2.5 2.5 0 0 1 3 6zm7 0c2 0 3 2.5 3 5 0 1.5-.5 2.5-1.3 3v6H10z"/>');
const MOUTHS = ['M10 23q6-8 12 0', 'M10 22q6-4 12 0', 'M10 21h12', 'M9 19q7 7 14 0', 'M8 18h16q-1 9-8 9t-8-9z'];
export const face = (n) => svg('0 0 32 32', `<circle cx="16" cy="16" r="14" fill="#ffd53d"/>${dots('#2b1620', 2, [11, 13], [21, 13])}<path d="${MOUTHS[n - 1]}" fill="${n === 5 ? '#a3201f' : 'none'}" stroke="#2b1620" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`);
