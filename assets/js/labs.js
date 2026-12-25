(function(){
/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي — interactive labs (engine) */
const NS = 'http://www.w3.org/2000/svg', AR = /[\u0600-\u06FF]/;
const $q = (s, r) => (r || document).querySelector(s), $a = (s, r) => [...(r || document).querySelectorAll(s)];
const H = (t, c, p, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; if (p) p.appendChild(e); return e; };
const K = { cy: '#5fe0d0', bl: '#6fb4ff', go: '#ffc861', re: '#ff7d72', vi: '#b79bff', gr: '#7ee29a', wh: '#eef5ff', di: '#8fa9cc', nv: '#0d2240' };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lp = (a, b, u) => a + (b - a) * u, ez = u => { u = cl(u); return u * u * (3 - 2 * u); }, sg = (p, a, b) => ez((p - a) / (b - a));
const R = n => n.toFixed(1);
/* svg string helpers */
const ci = (x, y, r, f, e = '') => `<circle cx="${R(x)}" cy="${R(y)}" r="${R(Math.max(0, r))}" fill="${f}" ${e}/>`;
const el = (x, y, a, b, f, e = '') => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(Math.max(0, a))}" ry="${R(Math.max(0, b))}" fill="${f}" ${e}/>`;
const pa = (d, s, w = 2, e = '', f = 'none') => `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const tx = (x, y, s, c = K.wh, z = 12, a = 'middle', e = '') => `<text x="${R(x)}" y="${R(y)}" font-size="${z}" font-weight="700" fill="${c}" text-anchor="${a}" ${e}>${s}</text>`;
const gp = (o, s, e = '') => o <= 0.01 ? '' : `<g opacity="${R(o * 10) / 10}" ${e}>${s}</g>`;
const arr = (x1, y1, x2, y2, c, w = 2.5) => { const a = Math.atan2(y2 - y1, x2 - x1), f = d => `${R(x2 - 9 * Math.cos(a - d))} ${R(y2 - 9 * Math.sin(a - d))}`; return pa(`M${R(x1)} ${R(y1)}L${R(x2)} ${R(y2)}M${f(.5)}L${R(x2)} ${R(y2)}L${f(-.5)}`, c, w); };
let uid = 0;
/* stage */
function stage(root, o) {
  const u = 'u' + (++uid), st = {};
  root.classList.add('labx');
  H('div', 'lt', root, `<b>${bidi(o.ar)}</b><span class="en">${o.t}</span>`);
  const bx = H('div', 'ls', root);
  bx.innerHTML = `<svg viewBox="0 0 360 ${o.h || 280}" direction="ltr" font-family="Plex,Arial,sans-serif" role="img" aria-label="${o.t}"><defs>
<radialGradient id="${u}bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#1c4270"/><stop offset=".6" stop-color="#10294b"/><stop offset="1" stop-color="#0a1a33"/></radialGradient>
${[['cy', '#c9fff6', '#2fb8a8'], ['bl', '#d5e9ff', '#3c83dc'], ['go', '#fff0c4', '#e39b1c'], ['re', '#ffd9d3', '#e0503f'], ['vi', '#ecdfff', '#7a57d1'], ['gr', '#dcffe3', '#38ad5d'], ['nu', '#8b78dd', '#33257c'], ['ce', '#2f6d8f', '#173a5e'], ['rb', '#ff9d8f', '#b92b25']].map(g => `<radialGradient id="${u}${g[0]}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></radialGradient>`).join('')}
</defs><rect width="360" height="${o.h || 280}" fill="url(#${u}bg)"/><g class="gsc"></g></svg>`;
  st.g = $q('.gsc', bx); st.svg = $q('svg', bx); st.f = k => `url(#${u}${k})`;
  st.cap = H('div', 'lc', root); st.cap.setAttribute('aria-live', 'polite'); st.ctl = H('div', 'lk', root); st.root = root;
  st.say = (h, k) => { st.cap.innerHTML = bidi(h); st.cap.className = 'lc' + (k ? ' ' + k : ''); };
  if (o.note) H('p', 'ln', root, bidi(o.note));
  return st;
}
const still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
function loop(root, fn) { let vis = true, last = 0; if (window.IntersectionObserver) new IntersectionObserver(e => vis = e[0].isIntersecting).observe(root); const f = t => { if (!root.isConnected) return; const d = Math.min(50, t - last); last = t; if (vis && !document.hidden && root.offsetParent !== null) fn(t / 1000, d / 1000); requestAnimationFrame(f); }; requestAnimationFrame(f); }
function anim(ms, fn, done) { let t0 = 0, off = false; const f = t => { if (off) return; t0 = t0 || t; const u = cl((t - t0) / ms); fn(u); u < 1 ? requestAnimationFrame(f) : done && done(); }; requestAnimationFrame(f); return () => off = true; }
const btn = (p, t, fn, c) => { const b = H('button', 'btn sm ' + (c || ''), p, bidi(t)); b.type = 'button'; b.onclick = fn; return b; };
function seg(p, list, fn, i = 0) { const d = H('div', 'lseg', p), bs = list.map((t, k) => { const b = H('button', '', d, bidi(t)); b.type = 'button'; b.onclick = () => { set(k); fn(k); }; return b; }); const set = k => bs.forEach((b, j) => b.classList.toggle('on', j === k)); set(i); return set; }
function sw(p, t, on, fn) { const b = H('button', 'lsw', p, `<i></i><span>${bidi(t)}</span>`); b.type = 'button'; b.setAttribute('role', 'switch'); const set = v => { on = v; b.classList.toggle('on', v); b.setAttribute('aria-checked', v); }; set(on); b.onclick = () => { set(!on); fn(on); }; return set; }
function rng(p, t, a, b, v, s, fn) { const d = H('label', 'lrg', p, `<span>${bidi(t)}</span>`); const i = H('input', '', d); i.type = 'range'; i.min = a; i.max = b; i.step = s; i.value = v; i.oninput = () => fn(+i.value); return i; }
/* time-line player: draw(p) with p in [0,N], one caption per step */
function player(st, steps, draw, ms = 2200) {
  const N = steps.length; let p = 0, stop = null, cur = -1;
  const chips = H('div', 'lch', st.ctl), cb = steps.map((s, i) => { const b = H('button', '', chips, s[0]); b.type = 'button'; b.onclick = () => { halt(); to(i + 1, i); }; return b; });
  const row = H('div', 'lrow', st.ctl), pl = btn(row, 'شغّل', () => stop ? halt() : run()); const r = H('input', '', row); r.type = 'range'; r.min = 0; r.max = N; r.step = .01; r.value = 0; r.setAttribute('aria-label', 'timeline'); r.oninput = () => { halt(); go(+r.value); };
  const go = v => { p = v; r.value = v; st.g.innerHTML = draw(v); const i = Math.min(N - 1, Math.floor(v - 1e-6 < 0 ? 0 : v - 1e-6)); if (i !== cur) { cur = i; cb.forEach((b, k) => b.classList.toggle('on', k === i)); st.say(`<b class="en">${steps[i][0]}</b>${steps[i][1]}`); } };
  const halt = () => { if (stop) stop(); stop = null; pl.innerHTML = 'شغّل'; };
  const to = (v, from) => { const a = from == null ? p : from; stop = anim(Math.max(400, Math.abs(v - a) * ms), u => go(lp(a, v, u)), () => { stop = null; pl.innerHTML = p >= N - .01 ? 'من الأول' : 'شغّل'; }); pl.innerHTML = 'وقّف'; };
  const run = () => to(N, p >= N - .01 ? 0 : p);
  go(0); st.run = run; return st;
}
const LAB = {};
/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي — helpers: one question, one tap, the drawing answers */
const rs = (n, s = 7) => { const o = []; for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; o.push(s / 233280); } return o; };
const RP = rs(400);
/* glass: open cup with liquid from y+h-lv */
const cup = (x, y, w, h, lv, f, inside = '', op = .55) => `<rect x="${x + 3}" y="${R(y + h - lv)}" width="${w - 6}" height="${R(Math.max(0, lv - 3))}" rx="7" fill="${f}" opacity="${op}"/>${inside}` + pa(`M${x} ${y}V${y + h - 10}Q${x} ${y + h} ${x + 10} ${y + h}H${x + w - 10}Q${x + w} ${y + h} ${x + w} ${y + h - 10}V${y}`, '#d9ebff', 3.2);
const box = (x, y, w, h, f, e = '') => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" rx="8" fill="${f}" ${e}/>`;
const tag = (x, y, s, c = K.go, z = 13) => { const w = s.length * z * .62 + 18; return box(x - w / 2, y - 15, w, 22, '#0c2140', `stroke="${c}" stroke-width="1.6"`) + tx(x, y, s, c, z); };
const face = (x, y, r, m, f = '#ffd9a8') => ci(x, y, r, f, 'stroke="#fff" stroke-width="2"') + ci(x - r * .35, y - r * .12, r * .1, '#33261a') + ci(x + r * .35, y - r * .12, r * .1, '#33261a') + pa(m > 0 ? `M${R(x - r * .4)} ${R(y + r * .3)}Q${x} ${R(y + r * .75)} ${R(x + r * .4)} ${R(y + r * .3)}` : m < 0 ? `M${R(x - r * .4)} ${R(y + r * .58)}Q${x} ${R(y + r * .2)} ${R(x + r * .4)} ${R(y + r * .58)}` : `M${R(x - r * .35)} ${R(y + r * .42)}H${R(x + r * .35)}`, '#33261a', 2.4);
/* one question, one tap */
function pick(st, items, draw, end) {
  let i = 0; const bx = H('div', 'pk', st.ctl);
  const show = () => {
    const it = items[i]; bx.innerHTML = ''; let done = false; draw(it, -1, 0); st.say(`<b>${it.q}</b>${it.s || ''}`); const n = H('div', 'pkn', bx, `${i + 1} من ${items.length}`);
    const g = H('div', 'pko', bx); it.o.forEach((o, k) => { const b = btn(g, o, () => { if (done) return; const ok = k === it.a; b.classList.add(ok ? 'yes' : 'no'); st.say(ok ? `<b>صح</b>${it.y}` : `<b>لأ</b>${Array.isArray(it.n) ? it.n[k] : it.n} جرّب تاني.`, ok ? 'g' : 'r'); if (still) draw(it, k, 1); else anim(900, u => draw(it, k, ez(u))); if (ok) { done = true; $a('button', g).forEach(z => { if (z !== b) z.disabled = true; }); btn(H('div', 'lrow', bx), i < items.length - 1 ? 'اللي بعده' : 'من الأول', () => { i = (i + 1) % items.length; show(); }); if (i === items.length - 1 && end) st.say(`<b>صح</b>${it.y}<br>${end}`, 'g'); } }, 'out'); });
  }; show();
}


/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي — Pharmacognosy 2 labs */
const LF = '#5fbf6e', LD = '#2f8a45', XR = '#c94a42', PB = '#3f7fd0';
const scope = (inner, id) => `<defs><clipPath id="${id}"><circle cx="180" cy="118" r="98"/></clipPath></defs><circle cx="180" cy="118" r="98" fill="#f6f3e4"/><g clip-path="url(#${id})">${inner}</g>` + ci(180, 118, 98, 'none', 'stroke="#d9ebff" stroke-width="7"') + ci(180, 118, 104, 'none', 'stroke="#334b6b" stroke-width="6"');
const nm = (it, k, y = 250) => k < 0 ? '' : tag(180, y, it.e ? it.e[k] : it.o[k], k === it.a ? K.gr : K.re, 13);
const lab = (id, t, ar, h, items, draw, end) => { LAB[id] = root => { const st = stage(root, { t, ar, h }); pick(st, items, (it, k, u) => { st.g.innerHTML = draw(it, k, u, st) + nm(it, k, h - 14); }, end); }; };
const rot = (a, x, y, s) => `<g transform="rotate(${a} ${x} ${y})">${s}</g>`;

/* s1 — ovule types */
const OV = (() => {
  const body = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + pa('M-10 -58C-52 -44 -52 34 -20 46Q0 54 20 46C52 34 52 -44 10 -58', '#a9e08f', 6, '', '#4f9a4a') + pa('M-7 -50C-38 -36 -38 26 -14 36Q0 42 14 36C38 26 38 -36 7 -50', '#d6f7bd', 3, '', '#ffe9a6') + el(0, -8, 15, 25, '#ffc861') + ci(0, -56, 5, '#ff7d72') + `</g>`;
  const f = d => pa(d, '#7bc46f', 13);
  return {
    atro: () => f('M180 222V160') + body(180, 118, 0) + tx(214, 66, 'Micropyle', K.re, 12, 'start') + tx(196, 200, 'Funicle', K.gr, 12, 'start'),
    ana: () => f('M226 222V120Q226 60 196 62') + body(178, 118, 180) + pa('M226 178V92', K.go, 4) + tx(238, 122, 'Raphe', K.go, 12, 'start') + tx(160, 194, 'Micropyle', K.re, 12, 'end'),
    amphi: () => f('M180 222V168') + body(180, 124, 90) + pa('M176 168Q140 166 128 146', K.go, 4) + tx(96, 178, 'Short raphe', K.go, 12) + tx(262, 100, 'Micropyle', K.re, 12),
    campy: () => f('M176 222Q174 196 160 176') + pa('M160 172C96 164 96 60 180 56C264 60 264 164 200 172C196 150 226 134 214 112Q180 78 146 112C134 134 164 150 160 172Z', '#a9e08f', 6, '', '#4f9a4a') + pa('M156 150C112 136 122 76 180 74C238 76 248 136 206 150', '#ffe9a6', 11) + ci(200, 170, 5, '#ff7d72') + tx(214, 190, 'Micropyle', K.re, 12, 'start')
  };
})();
lab('ovule', 'Types of ovules', 'البويضة دي واقفة إزاي؟', 270, [
  { k: 'atro', q: 'Funicle تحت، وMicropyle فوق على خط واحد', o: ['Atropous', 'Anatropous', 'Campylotropous'], a: 0, y: 'واقفة عدل، ومفيهاش raphe. زي Nux vomica.', n: 'دي مش مقلوبة ولا ملفوفة، دي على خط مستقيم.' },
  { k: 'ana', q: 'اتشقلبت ولزقت في الـ funicle', o: ['Amphitropous', 'Anatropous', 'Atropous'], a: 1, y: 'لفّت 180 درجة، والـ raphe طويل من طرف لطرف. أشهر نوع، زي بذر الكتان.', n: 'بص على الـ raphe: طويل من طرف لطرف.' },
  { k: 'amphi', q: 'نايمة على جنبها', o: ['Amphitropous', 'Anatropous', 'Campylotropous'], a: 0, y: 'لفّت 90 درجة بس، والـ raphe قصير. زي Colchicum.', n: 'الـ raphe هنا قصير، والبويضة على جنبها.' },
  { k: 'campy', q: 'اتلفّت على نفسها زي الكاجو', o: ['Atropous', 'Amphitropous', 'Campylotropous'], a: 2, y: 'جنب كبر والتاني وقف، فالـ micropyle جه جنب الـ hilum. ومفيش raphe. زي الحلبة والشطة.', n: 'دي متقوسة، وفتحتها جنب الساق.' }
], (it, k, u) => gp(k < 0 ? 1 : 1, OV[it.k]()), 'ركّز في زاوية اللف: 0 و90 و180 وملفوفة.');

/* s1 — embryo in T.S. */
const EM = { acc: () => el(150, 120, 26, 58, '#ffe9a6', 'stroke="#b88a3a" stroke-width="3"') + el(206, 120, 26, 58, '#ffe9a6', 'stroke="#b88a3a" stroke-width="3"') + ci(178, 48, 18, XR, 'stroke="#fff" stroke-width="2"'),
  inc: () => el(180, 92, 66, 22, '#ffe9a6', 'stroke="#b88a3a" stroke-width="3"') + el(180, 138, 66, 22, '#ffe9a6', 'stroke="#b88a3a" stroke-width="3"') + ci(180, 184, 18, XR, 'stroke="#fff" stroke-width="2"'),
  ort: () => pa('M102 150Q110 48 180 48Q250 48 258 150', '#b88a3a', 34) + pa('M102 150Q110 48 180 48Q250 48 258 150', '#ffe9a6', 28) + pa('M144 158Q148 96 180 96Q212 96 216 158', '#b88a3a', 28) + pa('M144 158Q148 96 180 96Q212 96 216 158', '#ffe9a6', 22) + ci(180, 148, 17, XR, 'stroke="#fff" stroke-width="2"'),
  str: () => el(168, 96, 18, 56, '#ffe9a6', 'stroke="#b88a3a" stroke-width="3"') + el(192, 96, 18, 56, '#ffe9a6', 'stroke="#b88a3a" stroke-width="3"') + pa('M180 150V204', XR, 16),
  cur: () => pa('M236 168Q268 60 180 52Q92 56 104 140Q118 200 176 178', '#ffe9a6', 22) + pa('M104 140Q118 200 176 178', XR, 16) };
lab('embryo', 'Forms of embryo', 'الأحمر هو الـ radicle. نايم فين؟', 256, [
  { k: 'acc', q: 'نايم على حرف الفلقتين الاتنين', o: ['Accumbent', 'Incumbent', 'Orthoplocus'], a: 0, y: 'على الحرفين مع بعض = accumbent، زي الحلبة.', n: 'هنا لامس حرف الاتنين، مش وش واحدة.' },
  { k: 'inc', q: 'نايم على ضهر فلقة واحدة', o: ['Accumbent', 'Incumbent', 'Straight'], a: 1, y: 'على وش واحدة بس = incumbent، زي القنب.', n: 'لامس وش فلقة واحدة بس.' },
  { k: 'ort', q: 'الفلقتين اتطبقوا عليه', o: ['Curved', 'Accumbent', 'Orthoplocus'], a: 2, y: 'incumbent والفلقتين حضنوه = orthoplocus، زي الخردل.', n: 'بص: الفلقتين ملفوفين حواليه.' },
  { k: 'str', q: 'كله على خط واحد', o: ['Straight', 'Curved', 'Incumbent'], a: 0, y: 'Straight، زي الكتان وstrophanthus.', n: 'مفيش أي ثنية هنا.' },
  { k: 'cur', q: 'الجنين كله متقوّس', o: ['Orthoplocus', 'Curved', 'Straight'], a: 1, y: 'Curved، زي الداتورة.', n: 'هنا الجنين كله قوس، مش الجذير بس.' }
], (it) => EM[it.k](), 'حرفين = accumbent. وش واحد = incumbent. حضن = orthoplocus.');

/* s2 — testa layers */
const row = (y, h, n, f, s, x0 = 60, W = 240, r = 3) => [...Array(n)].map((_, i) => `<rect x="${R(x0 + i * W / n)}" y="${y}" width="${R(W / n - 1.6)}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.6"/>`).join('');
const base = y => row(y, 36, 9, '#fbeecb', '#cdb070', 60, 240, 9);
const lb = (y, s, c) => tx(314, y, s, c || K.wh, 10.5, 'end');
const TE = {
  lin: () => row(40, 42, 8, '#bfe6ff', '#4d8fc4') + [...Array(8)].map((_, i) => pa(`M${66 + i * 30} 72q9 -10 18 0M${66 + i * 30} 62q9 -10 18 0`, '#7ab9e6', 2)).join('') + row(84, 20, 12, '#cdeec2', '#3f8f4c', 60, 240, 9) + row(106, 24, 22, '#c98a5a', '#6e3a18') + row(132, 8, 6, '#d9cdb0', '#a8946a') + row(142, 18, 12, '#c0562f', '#7a2a10') + base(164),
  fen: () => [...Array(20)].map((_, i) => pa(`M${61 + i * 12} 92V44L${66 + i * 12} 36L${71 + i * 12} 44V92Z`, '#7c5a1f', 1.6, '', '#f0cf7a')).join('') + [...Array(10)].map((_, i) => pa(`M${64 + i * 24} 122L${70 + i * 24} 96H${78 + i * 24}L${84 + i * 24} 122Z`, '#7c5a1f', 2, '', '#ffe9b0')).join('') + row(126, 12, 8, '#efe3c2', '#b79c60') + row(142, 58, 6, '#bfe6ff', '#4d8fc4', 60, 240, 12),
  mus: () => row(36, 22, 8, '#bfe6ff', '#4d8fc4') + [0, 1, 2].map(i => pa(`M${60 + i * 80} 60Q${100 + i * 80} 60 ${139 + i * 80} 60L${132 + i * 80} 96Q${100 + i * 80} 116 ${68 + i * 80} 96Z`, '#8794a8', 2, '', '#eef3fa')).join('') + [...Array(24)].map((_, i) => { const h = [44, 34, 24, 18, 18, 24, 34, 44][i % 8]; return `<rect x="${61 + i * 10}" y="${134 - h}" width="8.6" height="${h}" fill="#c98a5a" stroke="#6e3a18" stroke-width="1.2"/>`; }).join('') + row(136, 14, 12, '#7a2a10', '#4a1606') + base(154),
  car: () => row(34, 18, 7, '#e9d9ff', '#8a6cc0') + row(54, 8, 6, '#d9cdb0', '#a8946a') + row(64, 34, 5, '#fff0b8', '#c79a2a', 60, 240, 12) + [...Array(5)].map((_, i) => ci(84 + i * 48, 81, 7, '#ffc861')).join('') + row(100, 10, 10, '#efe3c2', '#b79c60') + [...Array(12)].map((_, i) => `<rect x="${61 + i * 20}" y="112" width="18" height="40" fill="#b8642f" stroke="#5e2a0e" stroke-width="1.6"/>` + pa(`M${64 + i * 20} 114H${76 + i * 20}L${70 + i * 20} 130Z`, '#fff', 1, '', '#fff') + ci(70 + i * 20, 118, 2.4, '#7fb7ff')).join('') + base(156),
  nux: () => [...Array(8)].map((_, i) => pa(`M${72 + i * 26} 126L${98 + i * 26} 40M${78 + i * 26} 126L${104 + i * 26} 44M${84 + i * 26} 126L${110 + i * 26} 48`, '#e8c27a', 2.6)).join('') + row(116, 28, 12, '#c98a5a', '#6e3a18', 60, 240, 8) + row(148, 52, 6, '#dfe9f5', '#7e93ad', 60, 240, 14) + pa('M100 172H112M140 176H152M180 172H192M220 176H232M260 172H272', '#7e93ad', 1.4)
};
lab('coat', 'Whose seed coat is this?', 'مقطع قصرة. دي بذرة مين؟', 256, [
  { k: 'lin', q: 'لعاب أزرق فوق، وcollenchyma تحته', o: ['Linseed', 'Fenugreek', 'Cardamom'], a: 0, y: 'Epidermis بلعاب، hypodermis كولنشيمة، وطبقة صبغة حمرا.', n: 'دوّر على اللعاب في أول صف.' },
  { k: 'fen', q: 'عواميد طويلة، وتحتها كاسات', o: ['Black mustard', 'Fenugreek', 'Nux vomica'], a: 1, y: 'Palisade وتحته beaker hypodermis. واللعاب هنا تحت في الـ endosperm.', n: 'العواميد palisade، والكاسات beaker.' },
  { k: 'mus', q: 'خلايا عملاقة فاضية، وتحتها عواميد مش متساوية', o: ['Linseed', 'Cardamom', 'Black mustard'], a: 2, y: 'Giant cells، وsclereids أطوالها مختلفة، وده سبب الشبكة على السطح.', n: 'الخلايا العملاقة الفاضية علامة بذرة واحدة بس.' },
  { k: 'car', q: 'نقط زيت، وتحتها أقماع فيها حبيبات', o: ['Cardamom', 'Nux vomica', 'Fenugreek'], a: 0, y: 'Oil cell layer، وsclereids بتجويف قمع فيه silica.', n: 'الأقماع اللي فيها سيليكا موجودة في الحبهان.' },
  { k: 'nux', q: 'كل خلية طالع منها شعر مضلّع', o: ['Linseed', 'Nux vomica', 'Black mustard'], a: 1, y: 'Epidermis صلبة، وشعر فيه حوالي 10 ribs، وتحتها endosperm سميك.', n: 'الشعر المضلّع ده مش في البذور التانية.' }
], (it) => box(50, 24, 260, 184, '#f6f3e4') + TE[it.k](), 'أول طبقتين كفاية تعرف منهم البذرة.');

/* colour tests in a tube */
const tube = (c, u, o = {}) => { const L = 118 , y = 190 - L * .62; return `<defs><clipPath id="tb${o.id}"><path d="M150 34V168Q150 200 180 200Q210 200 210 168V34Z"/></clipPath></defs><g clip-path="url(#tb${o.id})"><rect x="146" y="${y}" width="68" height="110" fill="${o.b || '#e9e2c8'}"/><rect x="146" y="${y}" width="68" height="110" fill="${c}" opacity="${R(u * 10) / 10}"/>` + (o.p ? RP.slice(0, 26).map((r, i) => ci(154 + r * 52, 126 + (i % 7) * 10 * u, 3.4, o.p, `opacity="${u}"`)).join('') : '') + (o.r ? `<rect x="146" y="${y + 6}" width="68" height="13" fill="${o.r}" opacity="${u}"/>` : '') + '</g>' + (o.gl ? ci(180, 150, 62, c, `opacity="${R(u * 3) / 10}"`) : '') + pa('M150 34V168Q150 200 180 200Q210 200 210 168V34M142 34H218', '#d9ebff', 3.4) + (u < .5 ? pa(`M180 ${10 + u * 60}q-6 10 0 14q6 -4 0 -14`, '#bfe6ff', 1.5, '', '#bfe6ff') : ''); };
const colors = { violet: '#8a4fd8', 'orange red': '#ef5a2a', green: '#3fae4a', red: '#d8322c', blue: '#2f6fe0', 'yellow': '#f2cf3a', 'rose red': '#e23b6d', 'brownish purple': '#6d3550', 'emerald green': '#0fa968', 'bright red': '#e01f1f', 'white ppt': '#ffffff', 'deep bluish green': '#15706e', 'violet-pink': '#c65ad0', pink: '#ff8fc0', 'brown ppt': '#8a5a2a', 'golden yellow': '#eab21f', 'deep blue': '#1c3fae' };
const T = (d, r, a, y, w, x = {}) => { const o = [a, ...w], i = (d.length + r.length) % o.length;[o[0], o[i]] = [o[i], o[0]]; return Object.assign({ q: `<bdi dir="ltr">${d}</bdi> + <bdi dir="ltr">${r}</bdi>`, d, r, o, a: i, y, n: 'مش ده اللون.' }, x); };
let tn = 0;
const tubes = (id, t, ar, items, end) => lab(id, t, ar, 256, items, (it, k, u) => { const ok = k === it.a, c = colors[it.o[it.a]] || '#fff', p = /ppt/.test(it.o[it.a]); return tag(76, 66, it.d, K.cy, 11.5) + tag(286, 66, it.r, K.go, it.r.length > 17 ? 9.5 : 11.5) + pa('M76 78Q90 130 142 140M286 78Q272 130 218 140', '#5a7aa3', 2, 'stroke-dasharray="4 5"') + tube(p ? '#e9e2c8' : c, ok ? u : 0, { id: id + (++tn), p: p ? c : 0, gl: it.gl }); }, end);
tubes('ctS', 'Seed colour tests', 'حط الكاشف. اللون هيبقى إيه؟', [
  T('Strychnine', 'Mandalin’s', 'violet', 'Sulphovanidic acid بيدّي بنفسجي. وstrychnine جوه الـ endosperm.', ['orange red', 'green']),
  T('Brucine', 'fuming HNO₃', 'orange red', 'برتقالي محمر، وbrucine في الطرف الخارجي.', ['violet', 'blue']),
  T('Strophanthus', '66% H₂SO₄', 'green', 'أخضر = k-strophanthin.', ['red', 'violet']),
  T('Mucilage', 'Ruthenium red', 'red', 'اللعاب بيحمر. جرّبها على الكتان والخردل.', ['green', 'blue'])
], 'Strychnine جوه بنفسجي، وbrucine برّه برتقالي.');
tubes('ctH', 'Herb colour tests', 'اختبارات الأعشاب', [
  T('Lobelia', 'H₂SO₄ + formalin', 'red', 'أحمر = lobeline.', ['green', 'violet']),
  T('Hyoscyamus', 'Vitali', 'violet', 'HNO₃ وبعده alcoholic KOH: بنفسجي للـ tropane.', ['red', 'emerald green']),
  T('Thyme oil', 'acetic + H₂SO₄ + HNO₃', 'deep bluish green', 'أخضر مزرق غامق = thymol.', ['golden yellow', 'red']),
  T('Peppermint oil', 'acetic + HNO₃, heat', 'golden yellow', 'بيزرق الأول وبعدين يبهت لأصفر دهبي.', ['violet', 'red']),
  T('Cannabis', 'Beam (alc. KOH)', 'violet-pink', 'Beam = KOH = بنفسجي وردي.', ['green', 'golden yellow'])
], 'Vitali بنفسجي، وBeam بنفسجي وردي.');
tubes('ctG', 'Root & rhizome tests', 'اختبارات الجذور والريزومات', [
  T('Liquorice', '66% H₂SO₄', 'orange red', 'برتقالي محمر.', ['green', 'violet']),
  T('Rhubarb', 'KOH, HCl, ether, NH₃', 'pink', 'وردي في طبقة الأمونيا = anthraquinones.', ['blue', 'green']),
  T('Curcuma', 'conc. acid', 'bright red', 'الصبغة الصفرا بتحمر، فماينفعش تختبر اللجنين.', ['green', 'blue'], { b: 1 }),
  T('Capsicum', '66% H₂SO₄', 'red', 'أحمر = capsaicin. قارنه بالعرقسوس.', ['green', 'yellow'])
], '66% H₂SO₄: strophanthus أخضر، وcapsicum أحمر، وliquorice برتقالي محمر.');
tubes('ctU', 'Unorganized drugs: who is who', 'مفيش خلايا. الكاشف هو اللي بيتكلم', [
  T('Gum Arabic', 'H₂O₂ + benzidine', 'deep blue', 'فيه إنزيم oxidase، فبيزرق. الكثيراء لأ.', ['red', 'white ppt']),
  T('Tragacanth', 'Lead acetate', 'white ppt', 'راسب أبيض. والعربي بيترسّب مع lead SUBacetate.', ['deep blue', 'green']),
  T('Gelatin', 'Tannic acid', 'brown ppt', 'بروتين، فبيترسّب. الأجار سكر، فمبيترسبش.', ['green', 'violet']),
  T('Aloe', 'Borax', 'green', 'Fluorescence خضرا = anthranols.', ['red', 'white ppt'], { gl: 1 }),
  T('Opium', 'FeCl₃', 'brownish purple', 'ده اختبار meconic acid.', ['emerald green', 'rose red']),
  T('Colophony', 'Copper acetate', 'emerald green', 'أخضر زمردي = abietic acid.', ['brownish purple', 'violet']),
  T('Asafetida', 'NH₄OH after HCl', 'blue', 'Fluorescence زرقا = combined umbelliferone.', ['green', 'red'], { gl: 1 })
], 'كده معاك بصمة كل عقار.');

/* h4 — hairs */
const cell = (x, y, w, h, f = '#dff3d2') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${f}" stroke="#4d8f55" stroke-width="2"/>`;
const eps = [...Array(9)].map((_, i) => cell(76 + i * 24, 172, 22, 22)).join('') + '<rect x="70" y="194" width="220" height="40" fill="#8fcf86"/>';
const HR = {
  lab: () => cell(172, 156, 16, 18) + pa('M136 156Q136 112 180 108Q224 112 224 156Z', '#a8781a', 3, '', '#ffd98a') + [-3, -2, -1, 0, 1, 2, 3].map(i => pa(`M180 156L${180 + i * 13} ${118 + Math.abs(i) * 6}`, '#a8781a', 2)).join('') + pa('M136 150Q138 92 180 90Q222 92 224 150', '#fff1c4', 3),
  bent: () => pa('M172 172L164 140L232 66L190 146L190 172Z', '#4d8f55', 3, '', '#e6f7ff') + pa('M168 142L190 144M196 104L212 118', '#4d8f55', 2.4),
  cys: () => pa('M140 176Q132 128 168 116Q210 92 228 50Q232 122 214 176Z', '#4d8f55', 3, '', '#e6f7ff') + pa('M176 122V142', '#8fa9cc', 3) + ci(176, 154, 15, '#c9d3e0', 'stroke="#7e8da3" stroke-width="2"') + [[170, 148], [182, 152], [174, 160], [181, 161]].map(p => ci(p[0], p[1], 2.4, '#7e8da3')).join(''),
  shag: () => [0, 1].map(j => [0, 1, 2].map(i => cell(162 + j * 18, 120 + i * 18, 17, 17)).join('')).join('') + ci(180, 88, 32, '#ffe08a', 'stroke="#a8781a" stroke-width="3"') + [0, 45, 90, 135, 180, 225, 270, 315].map(a => rot(a, 180, 88, pa('M180 88L180 60', '#a8781a', 2))).join('') + ci(180, 88, 38, 'none', 'stroke="#fff1c4" stroke-width="3"'),
  branch: () => pa('M180 174V120L144 84L132 50M180 120L218 88L240 72M218 88L214 52M144 84L112 82', '#4d8f55', 13) + pa('M180 174V120L144 84L132 50M180 120L218 88L240 72M218 88L214 52M144 84L112 82', '#e6f7ff', 8),
  knot: () => pa('M166 174Q158 160 166 150Q156 140 166 130Q156 120 166 110Q158 100 168 90H192Q202 100 194 110Q204 120 194 130Q204 140 194 150Q202 160 194 174Z', '#4d8f55', 3, '', '#d8f5c0') + ci(180, 72, 19, '#ffd98a', 'stroke="#a8781a" stroke-width="3"')
};
lab('hair', 'Whose hair is this?', 'الشعرة دي بتاعة مين؟', 262, [
  { k: 'lab', q: 'كوباية فيها 8 خلايا وفوقها زيت', o: ['Labiaceous hair', 'Shaggy hair', 'Knotty hair'], a: 0, y: 'العيلة الشفوية: النعناع والزعتر.', n: 'الساق هنا خلية واحدة، والراس 8 خلايا.' },
  { k: 'bent', q: 'مكسورة من تحت', o: ['Mentha', 'Thyme', 'Cannabis'], a: 1, y: 'Bent hair: 2–3 خلايا ومتنية جنب القاعدة.', n: 'النعناع شعره عدل، والقنب جواه حصاية.' },
  { k: 'cys', q: 'إبرة قاعدتها منفوخة وفيها حصاية', o: ['Lobelia', 'Lavender', 'Cannabis'], a: 2, y: 'Cystolith من Ca carbonate، وعلى البشرة العليا بس.', n: 'الحصاية (cystolith) بصمة نبات واحد في المحاضرة.' },
  { k: 'shag', q: 'راس كورة من 8–16 خلية على ساق متعددة الخلايا', o: ['Cannabis', 'Mentha', 'Thyme'], a: 0, y: 'Shaggy hair، بتفرز الراتنج تحت الـ cuticle.', n: 'الساق هنا متعددة الخلايا، والشفوية ساقها خلية واحدة.' },
  { k: 'branch', q: 'شجرة متفرعة عليها نقط', o: ['Lobelia', 'Lavender', 'Mentha'], a: 1, y: 'Branched trichomes من السبلات والبتلات.', n: 'النعناع واللوبيليا شعرهم مش متفرع.' },
  { k: 'knot', q: 'جسم معقّد وآخره كورة', o: ['Bent hair', 'Cystolith hair', 'Knotty hair'], a: 2, y: 'Knotty hair، جوه بتلات اللافندر.', n: 'العقد دي هي اللي مدّياها اسمها.' }
], (it) => eps + HR[it.k](), 'الشعر هو بصمة الأعشاب.');

/* f5 — fruit market */
const FR = {
  peach: () => ci(180, 120, 84, '#ff9d5c', 'stroke="#d9652a" stroke-width="5"') + ci(180, 120, 72, '#ffd08a') + el(180, 122, 34, 42, '#8a4b22', 'stroke="#5e2f12" stroke-width="5"') + el(180, 122, 15, 23, '#f3dcb4'),
  tomato: () => ci(180, 120, 84, '#e23b2e', 'stroke="#a81f16" stroke-width="5"') + [30, 150, 270].map(a => rot(a, 180, 120, el(180, 82, 24, 26, '#ffb3a3') + [[170, 78], [190, 78], [180, 92]].map(p => el(p[0], p[1], 4, 6, '#fff0b8')).join(''))).join(''),
  orange: () => ci(180, 120, 86, '#f08a1c') + ci(180, 120, 76, '#fff1d6') + [...Array(9)].map((_, i) => rot(i * 40, 180, 120, pa('M180 114Q154 62 180 50Q206 62 180 114Z', '#ffd08a', 2, '', '#ffab3d'))).join(''),
  pod: () => pa('M70 128Q180 52 290 112Q190 196 70 128Z', '#2f8a45', 5, '', '#7fd18a') + [118, 152, 186, 220, 252].map((x, i) => ci(x, 124 - (i === 2 ? 2 : 0), 14, '#4fae52', 'stroke="#2f8a45" stroke-width="2"')).join('') + pa('M70 128Q180 52 290 112', K.go, 4) + pa('M70 128Q190 196 290 112', K.go, 4),
  sun: () => pa('M180 34Q246 110 218 190Q180 214 142 190Q114 110 180 34Z', '#2c2c35', 4, '', '#e9e6da') + pa('M180 72Q214 126 200 178Q180 190 160 178Q146 126 180 72Z', '#c79a2a', 3, '', '#ffe9a6') + pa('M160 60Q140 120 152 184M200 60Q220 120 208 184', '#2c2c35', 5),
  corn: () => pa('M180 34Q250 100 226 178Q180 214 134 178Q110 100 180 34Z', '#c98a10', 12, '', '#ffd23f') + pa('M180 110Q206 140 196 184Q180 192 164 184Q154 140 180 110Z', '#b98a2a', 3, '', '#fff3cf'),
  maple: () => pa('M170 92Q70 74 56 170Q120 160 172 112Z', '#a8781a', 3, '', '#f2cf8a') + pa('M190 92Q290 74 304 170Q240 160 188 112Z', '#a8781a', 3, '', '#f2cf8a') + ci(166, 100, 17, '#8fae4a', 'stroke="#5e7a26" stroke-width="3"') + ci(194, 100, 17, '#8fae4a', 'stroke="#5e7a26" stroke-width="3"') + pa('M180 86V40', '#5e7a26', 4),
  straw: () => pa('M180 212Q92 150 112 84Q146 56 180 74Q214 56 248 84Q268 150 180 212Z', '#a81f2e', 4, '', '#e8394a') + [[140, 104], [170, 100], [204, 104], [228, 100], [130, 130], [158, 130], [190, 130], [220, 128], [150, 158], [180, 160], [208, 156], [178, 186]].map(p => el(p[0], p[1], 4, 6, '#ffe08a')).join('') + pa('M130 74Q180 40 230 74Q180 88 130 74Z', LD, 2, '', LF),
  fig: () => pa('M180 34Q196 62 236 100Q268 160 218 196Q180 212 142 196Q92 160 124 100Q164 62 180 34Z', '#4b2a6b', 6, '', '#f3dcc8') + el(180, 146, 48, 40, '#d9516b') + RP.slice(0, 40).map((r, i) => ci(140 + r * 80, 116 + RP[i + 50] * 60, 3, '#ffe9a6')).join('')
};
lab('fruit', 'Name the fruit', 'اسمها العلمي إيه؟', 262, [
  { k: 'peach', q: 'خوخ: جواه حجر ناشف', o: ['Berry', 'Drupe', 'Pome'], a: 1, y: 'الحجر هو الـ endocarp.', n: 'الـ endocarp هنا متحجّر.' },
  { k: 'tomato', q: 'طماطم: كلها لحم وبذور كتير', o: ['Berry', 'Pepo', 'Drupe'], a: 0, y: 'Berry.', n: 'مفيش قشرة سميكة ولا حجر.' },
  { k: 'orange', q: 'برتقال: قشرته جلد', o: ['Pepo', 'Pome', 'Hesperidium'], a: 2, y: 'Berry بقشرة جلدية = hesperidium.', n: 'القشرة الجلدية ليها اسم خاص.' },
  { k: 'pod', q: 'بسلة: بتفتح من الناحيتين', o: ['Follicle', 'Legume', 'Silique'], a: 1, y: 'كربلة واحدة بتفتح من ventral وdorsal.', n: 'الـ follicle بيفتح من ناحية واحدة، والـ silique كربلتين.' },
  { k: 'sun', q: 'لب سوري: القشرة منفصلة عن البذرة', o: ['Achene', 'Caryopsis', 'Nut'], a: 0, y: 'Pericarp حر من الـ testa.', n: 'القشرة هنا مش لازقة.' },
  { k: 'corn', q: 'درة: القشرة لازقة في البذرة', o: ['Achene', 'Samara', 'Caryopsis'], a: 2, y: 'Pericarp ملتحم مع الـ testa.', n: 'هنا مفيش مسافة بين القشرة والبذرة.' },
  { k: 'maple', q: 'طيارة بجناحين', o: ['Samara', 'Cypsela', 'Capsule'], a: 0, y: 'Achene بجناح. والقيقب double samara.', n: 'دوّر على الاسم اللي معناه جناح.' },
  { k: 'straw', q: 'فراولة: زهرة واحدة وكرابل كتير', o: ['Composite', 'Aggregate', 'Simple'], a: 1, y: 'كل نقطة صفرا achene لوحدها.', n: 'الأصل زهرة واحدة، بس الكرابل كتير ومنفصلة.' },
  { k: 'fig', q: 'تين: أوضة مقفولة فيها أزهار', o: ['Sorosis', 'Strobile', 'Synconus'], a: 2, y: 'محور مجوّف وجواه الثمار = synconus.', n: 'الـ sorosis أناناس، والـ strobile hops.' }
], (it) => FR[it.k](), 'المرة الجاية وانت في السوق سمّيهم.');

/* f6 — umbelliferous sections */
const UM = (() => {
  const P = [[96, 176], [92, 104], [180, 60], [268, 104], [264, 176]], V = [[108, 138], [136, 82], [224, 82], [252, 138]], W = [[150, 196], [210, 196]];
  const vb = (f = '#7a4fc0') => P.map(p => ci(p[0], p[1], 8, f)).join(''), vt = l => l.map(p => el(p[0], p[1], 10, 6.5, '#b8642f', 'stroke="#6e3310" stroke-width="2"')).join('');
  return {
    fen: () => pa('M76 200L74 178L98 158L70 96L112 92L150 74L180 36L210 74L248 92L290 96L262 158L286 178L284 200Q180 186 76 200Z', '#a3486b', 4, '', '#ffd3e2') + pa('M118 170Q112 110 180 90Q248 110 242 170Q180 158 118 170Z', '#c08aa0', 3, '', '#fff6e2') + vb() + vt(V) + vt(W) + pa('M92 118h8M88 112h12M174 74h12M260 112h12M264 118h8', '#a3486b', 3),
    ani: () => pa('M84 186Q74 90 180 62Q286 90 276 186Q180 204 84 186Z', '#7c5a2a', 4, '', '#efe0b8') + pa('M112 168Q112 108 180 92Q248 108 248 168Q180 178 112 168Z', '#b79c60', 3, '', '#fff9e6') + [...Array(17)].map((_, i) => { const a = Math.PI * (1.02 + i * .06), x = 180 + 96 * Math.cos(a), y = 168 + 104 * Math.sin(a); return el(x * .95 + 9, y * .95 + 9, 6, 4.4, '#b8642f') + pa(`M${R(x)} ${R(y)}l${R(9 * Math.cos(a))} ${R(11 * Math.sin(a))}`, '#7c5a2a', 3); }).join('') + [130, 160, 200, 230].map(x => el(x, 184, 12, 5, '#b8642f')).join(''),
    cor: () => pa('M76 170Q70 60 180 50Q290 60 284 170Q180 206 76 170Z', '#7c5a2a', 4, '', '#efe0b8') + pa('M94 160Q92 82 180 72Q268 82 266 160', '#c0392b', 11) + pa('M110 156Q112 100 180 92Q248 100 250 156Q180 122 110 156Z', '#b79c60', 3, '', '#fff9e6') + vt([[148, 172], [212, 172]]),
    vis: () => pa('M82 184Q66 88 180 54Q294 88 278 184Q180 204 82 184Z', '#6b5a35', 4, '', '#e6ddc0') + pa('M112 172Q104 108 180 90Q256 108 248 172Q180 182 112 172Z', '#8a5a1f', 7, '', '#fff9e6') + P.map(p => ci(p[0] * .9 + 18, p[1] * .92 + 10, 14, '#fff', 'stroke="#8fa9cc" stroke-width="2"') + pa(`M${R(p[0] * .9 + 10)} ${R(p[1] * .92 + 14)}q8 -14 16 0`, '#7a4fc0', 6)).join('') + vt([[122, 140], [146, 98], [214, 98], [238, 140], [152, 186], [208, 186]])
  };
})();
lab('cremo', 'Umbelliferous fruits in T.S.', 'مقطع الثمرة ده مين؟', 256, [
  { k: 'fen', q: 'خماسي وضلوعه بارزة قوي', o: ['Fennel', 'Coriander', 'Anise'], a: 0, y: '5 ضلوع بارزة، و4 + 2 vittae، وreticulate parenchyma.', n: 'الضلوع البارزة قوي دي للشمر.' },
  { k: 'ani', q: 'قنوات كتير، وعليه شعر', o: ['Ammi visnaga', 'Anise', 'Fennel'], a: 1, y: 'الوحيد المشعر، وقنواته كتير ومتوصلة.', n: 'دوّر على الشعر على السطح.' },
  { k: 'cor', q: 'مفيش قنوات في الضهر، وفيه حزام أحمر', o: ['Anise', 'Fennel', 'Coriander'], a: 2, y: 'حلقة sclerenchyma، و2 vittae تحت بس، والبذرة مقعّرة.', n: 'عدّ القنوات: اتنين تحت بس.' },
  { k: 'vis', q: 'فراغ أبيض جنب كل حزمة', o: ['Coriander', 'Ammi visnaga', 'Anise'], a: 1, y: 'Lacunae حوالين الحزم، وطبقة مسامية من جوه.', n: 'الفراغات دي اسمها lacunae.' }
], (it) => UM[it.k](), 'شعر، خوذة، فراغ، ضلوع. أربع كلمات.');

/* g1 — underground */
const soil = '<rect x="0" y="86" width="360" height="190" fill="#7a522e"/><rect x="0" y="80" width="360" height="9" fill="#5fa14a"/>' + RP.slice(0, 30).map((r, i) => ci(r * 360, 100 + RP[i + 70] * 160, 2.4, '#5e3c1e')).join('');
const shoot = (x, h = 50) => pa(`M${x} 88V${88 - h}`, LD, 6) + pa(`M${x} ${88 - h + 16}Q${x - 34} ${88 - h} ${x - 40} ${88 - h + 20}Q${x - 18} ${88 - h + 30} ${x} ${88 - h + 16}M${x} ${88 - h + 8}Q${x + 34} ${88 - h - 8} ${x + 40} ${88 - h + 12}Q${x + 18} ${88 - h + 22} ${x} ${88 - h + 8}`, LD, 2, '', LF);
const UN = {
  rhi: () => shoot(90) + shoot(260) + pa('M60 134Q180 120 300 136', '#c99a5a', 32) + pa('M60 134Q180 120 300 136', '#e6bd80', 25) + [100, 140, 180, 220, 260].map(x => pa(`M${x} 114Q${x + 5} 130 ${x} 146`, '#a8742f', 3) + pa(`M${x} 146q-6 24 -14 40M${x} 146q6 24 12 38`, '#f3dcb4', 3)).join('') + pa('M90 120V88M260 120V88', LD, 6),
  cor: () => shoot(180) + pa('M124 154Q120 112 180 104Q240 112 236 154Q232 196 180 198Q128 196 124 154Z', '#5e3417', 4, '', '#a86a35') + [126, 146, 166].map(y => pa(`M${124 + Math.abs(y - 150) * .2} ${y}Q180 ${y + 16} ${236 - Math.abs(y - 150) * .2} ${y}`, '#5e3417', 3)).join('') + [150, 170, 190, 210].map(x => pa(`M${x} 196q-2 16 -8 28`, '#f3dcb4', 3)).join('') + pa('M180 104V88', LD, 6),
  tub: () => shoot(110) + pa('M110 88Q116 130 160 146', '#f3dcb4', 6) + el(216, 162, 70, 42, '#d9a860', 'stroke="#8a5a20" stroke-width="4"') + [[186, 146], [226, 140], [250, 164], [204, 178], [236, 186]].map(p => pa(`M${p[0] - 8} ${p[1]}q8 7 16 0`, '#8a5a20', 3) + ci(p[0], p[1] - 1, 3, '#7ee29a')).join(''),
  bul: () => shoot(180) + pa('M180 92Q128 130 128 166Q132 200 180 202Q228 200 232 166Q232 130 180 92Z', '#a3486b', 4, '', '#e39ab8') + pa('M180 104Q148 136 148 166Q152 190 180 192M180 104Q212 136 212 166Q208 190 180 192M180 112Q166 140 166 166Q170 184 180 186M180 112Q194 140 194 166Q190 184 180 186', '#fff0f6', 3) + '<rect x="146" y="196" width="68" height="9" rx="4" fill="#ffe9a6"/>' + [152, 166, 180, 194, 208].map(x => pa(`M${x} 205q-2 12 -5 22`, '#f3dcb4', 3)).join('')
};
lab('under', 'Underground stems', 'احفر وشوف. ده نوعه إيه؟', 262, [
  { k: 'rhi', q: 'نايم بالعرض وعليه عقد وجذور', o: ['Rhizome', 'Corm', 'Bulb'], a: 0, y: 'أهم مجموعة. زي الزنجبيل والنعناع.', n: 'بص: ماشي بالعرض.' },
  { k: 'cor', q: 'واقف وقصير ومنفوخ، وعليه حلقات بني', o: ['Stem tuber', 'Corm', 'Rhizome'], a: 1, y: 'زي القلقاس وColchicum.', n: 'ده واقف، ومليان من جوه.' },
  { k: 'tub', q: 'منفوخ وعليه عيون', o: ['Bulb', 'Corm', 'Stem tuber'], a: 2, y: 'العيون براعم، فهو ساق مش جذر. البطاطس.', n: 'العيون دي علامته.' },
  { k: 'bul', q: 'قرص صغير وفوقه ورق لحمي', o: ['Bulb', 'Rhizome', 'Stem tuber'], a: 0, y: 'الساق هي القرص الصغير تحت، والباقي ورق.', n: 'الطبقات اللي جوه بعض دي ورق.' }
], (it) => soil + UN[it.k](), 'فيه برعم أو عقد؟ يبقى ساق.');

/* g2 — section: stem or root */
const wd = (x, y, a, s) => `<g transform="translate(${R(x)} ${R(y)}) rotate(${R(a)}) scale(${s})"><path d="M-12-3Q0-20 12-3Z" fill="${PB}"/><path d="M-12 1H12L4 20H-4Z" fill="${XR}"/></g>`;
const pol = (n, r, s) => [...Array(n)].map((_, i) => { const a = i * 360 / n; return wd(180 + r * Math.sin(a * Math.PI / 180), 118 - r * Math.cos(a * Math.PI / 180), a, s); }).join('');
const TS = {
  ds: () => ci(180, 118, 98, '#e2f2d0', 'stroke="#4d8f55" stroke-width="6"') + pol(10, 58, 1) + ci(180, 118, 30, '#fff9e6'),
  ms: () => ci(180, 118, 98, '#e2f2d0', 'stroke="#4d8f55" stroke-width="6"') + ci(180, 118, 91, 'none', 'stroke="#a8552f" stroke-width="5"') + pol(20, 78, .55) + pol(9, 50, .8) + pol(3, 20, 1.05),
  dr: () => ci(180, 118, 98, '#f3e6c4', 'stroke="#a98d52" stroke-width="6"') + [84, 70, 56].map(r => ci(180, 118, r, 'none', 'stroke="#d9c48e" stroke-width="2" stroke-dasharray="9 6"')).join('') + ci(180, 118, 42, '#fbf3dc', 'stroke="#c0453f" stroke-width="5" stroke-dasharray="7 4"') + [0, 90, 180, 270].map(a => rot(a, 180, 118, pa('M174 118L178 84H182L186 118Z', XR, 1, '', XR)) + rot(a + 45, 180, 118, ci(180, 94, 7, PB))).join('')
};
lab('ts', 'Stem or root?', 'المقطع ده ساق ولا جذر؟', 256, [
  { k: 'ds', q: 'حزم في دايرة حوالين نخاع', o: ['Dicot stem', 'Monocot stem', 'Dicot root'], a: 0, y: 'حلقة open bundles حوالين pith، والـ pith مخزن.', n: 'الحزم هنا مترتبة في حلقة.' },
  { k: 'ms', q: 'حزم متبعترة، والصغير برّه', o: ['Dicot root', 'Monocot stem', 'Dicot stem'], a: 1, y: 'Closed ومتبعترة، وتحت البشرة sclerenchyma.', n: 'مفيش ترتيب ولا نخاع واضح.' },
  { k: 'dr', q: 'قشرة عريضة، والأحمر والأزرق بالتبادل', o: ['Monocot stem', 'Dicot stem', 'Dicot root'], a: 2, y: 'Cortex عريض، والـ xylem والـ phloem بالتبادل.', n: 'في الساق الخشب واللحاء فوق بعض، وهنا جنب بعض.' }
], (it) => TS[it.k](), 'الأحمر خشب، والأزرق لحاء.');

/* g3 — cut the drug */
const starB = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + ci(0, 0, 15, XR) + ci(0, 0, 8, '#e8eef8') + [0, 30, 60, 90, 120, 150].map(a => pa(`M${R(18 * Math.cos(a * Math.PI / 180))} ${R(18 * Math.sin(a * Math.PI / 180))}L${R(-18 * Math.cos(a * Math.PI / 180))} ${R(-18 * Math.sin(a * Math.PI / 180))}`, '#7a2a10', 2)).join('') + '</g>';
const CU = {
  rhu: () => ci(180, 118, 94, '#e8b06a', 'stroke="#9a5a1f" stroke-width="6"') + [...Array(30)].map((_, i) => rot(i * 12, 180, 118, pa('M180 30V56', '#a8481a', 3))).join('') + ci(180, 118, 62, '#f7d9a4') + [[180, 78], [142, 98], [218, 100], [160, 134], [202, 138], [180, 164], [138, 144], [224, 146]].map((p, i) => starB(p[0], p[1], .82)).join(''),
  sen: () => pa('M180 12Q196 40 220 46Q274 66 274 128Q266 212 180 214Q94 212 86 128Q86 66 140 46Q164 40 180 12Z', '#8a6a35', 6, '', '#f3e0b4') + ci(180, 132, 56, '#fff3d6', 'stroke="#b79c60" stroke-width="3"') + pa('M180 132L142 172A56 56 0 1 1 218 172Z', XR, 2, '', '#e58a6a') + [...Array(13)].map((_, i) => { const a = (-228 + i * 23) * Math.PI / 180; return pa(`M180 132L${R(180 + 52 * Math.cos(a))} ${R(132 + 52 * Math.sin(a))}`, XR, 2); }).join('') + tx(214, 30, 'Keel', K.go, 13, 'start'),
  liq: () => scope([...Array(5)].map((_, i) => `<rect x="${134 + i * 19}" y="10" width="16" height="220" fill="#f5dc9a" stroke="#a8781a" stroke-width="2.4"/>`).join('') + [0, 1].map(j => [...Array(14)].map((_, i) => rot(45, 124 + j * 112, 26 + i * 15, `<rect x="${118 + j * 112}" y="${20 + i * 15}" width="11" height="11" fill="#bfe6ff" stroke="#3f7fd0" stroke-width="2"/>`)).join('')).join(''), 'cu1'),
  gin: () => scope([[130, 80, -20], [200, 60, 30], [160, 130, 80], [226, 120, -40], [120, 160, 10], [190, 180, -10], [240, 180, 60]].map(p => `<g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})">` + pa('M-26 0Q-24 -17 4 -16Q22 -13 26 -4H34V4H26Q22 13 4 16Q-24 17 -26 0Z', '#7e8da3', 2.4, '', '#fff') + ci(27, 0, 3, '#33465f') + pa('M-14 -11Q-10 0 -14 11M-4 -13Q0 0 -4 13M8 -12Q12 0 8 12', '#aebbd0', 1.6) + '</g>').join(''), 'cu2'),
  cur: () => scope([[130, 70], [196, 60], [150, 120], [218, 118], [120, 168], [186, 172], [246, 166]].map((p, i) => el(p[0], p[1], 36, 27, '#ffd23f', 'stroke="#c98a10" stroke-width="3"') + pa(`M${p[0] - 20} ${p[1] - 4}q10 -10 20 0t20 0M${p[0] - 18} ${p[1] + 8}q10 -8 18 0t18 0`, '#e0a51a', 4)).join(''), 'cu3')
};
lab('cut', 'Cut it and look', 'قطعنا العقار. لقينا إيه؟', 262, [
  { k: 'rhu', q: 'نجوم متبعترة في النخاع', o: ['Senega', 'Rhubarb', 'Liquorice'], a: 1, y: 'Star spots: حزم amphivasal، اللحاء جوه والخشب حواليه.', n: 'النجوم موجودة في عقار واحد بس.' },
  { k: 'sen', q: 'ضلع بارز، وقصاده مثلث مقطوع من الخشب', o: ['Senega', 'Ipecacuanha', 'Rhubarb'], a: 0, y: 'Keel، وwedge-shaped medullary ray عكسه.', n: 'البروز ده اسمه keel.' },
  { k: 'liq', q: 'ألياف على جنبيها كريستالات', o: ['Rhubarb', 'Senega', 'Liquorice'], a: 2, y: 'Crystal sheath من prisms حوالين الألياف.', n: 'الراوند بلوراته clusters، مش prisms على ألياف.' }
], (it) => CU[it.k](), 'نجمة، ضلع، سوار: راوند، سنيجا، عرقسوس.');
lab('powder', 'Ginger or curcuma?', 'مسحوقين أصفر. مين فيهم؟', 262, [
  { k: 'gin', q: 'حبيبات نشا سليمة وليها طرف', o: ['Ginger', 'Curcuma'], a: 0, y: 'Staminaceous starch، والـ hilum عند الطرف.', n: 'الكركم نشاه اتهرى من السلق.' },
  { k: 'cur', q: 'كتل صفرا من غير حدود', o: ['Ginger', 'Curcuma'], a: 1, y: 'النشا gelatinized لأن الكركم بيتغلي قبل التجفيف.', n: 'الزنجبيل نشاه بيبان حبة حبة.' },
  { k: 'gin', q: 'غليناه مع قلوي، والحرقان راح', o: ['Capsicum', 'Ginger'], a: 1, y: 'Gingerol بيتكسر بالقلوي. أما capsaicin لأ.', n: 'حرقان الشطة مابيروحش غير بمؤكسد زي KMnO₄.' },
  { k: 'cur', q: 'حمض مركز، واللون قلب أحمر', o: ['Curcuma', 'Ginger'], a: 0, y: 'وعشان كده مينفعش نختبر اللجنين فيه بـ phloroglucinol + HCl.', n: 'اللي فيه الصبغة الصفرا هو اللي بيحمر.' }
], (it) => CU[it.k](), 'مسلوق = كركم. سليم = زنجبيل.');

/* a11 — who made it */
const AN = {
  bee: () => el(180, 120, 52, 34, '#ffc83a', 'stroke="#5e3c0a" stroke-width="4"') + pa('M164 89Q158 120 164 151M186 87Q182 120 186 153M208 93Q206 120 208 147', '#3a2606', 9) + ci(122, 116, 22, '#4a3210') + pa('M112 98Q100 80 90 82M122 95Q118 76 108 72', '#4a3210', 3) + el(176, 74, 20, 38, '#e6f4ff', 'opacity=".85" stroke="#8fb6de" stroke-width="2" transform="rotate(-24 176 74)"') + el(206, 76, 17, 34, '#e6f4ff', 'opacity=".85" stroke="#8fb6de" stroke-width="2" transform="rotate(18 206 76)"') + ci(116, 112, 3, '#fff'),
  whale: (h) => pa('M52 126Q50 74 140 74Q240 78 292 132L330 104L324 150L334 184L290 160Q210 190 112 178Q56 172 52 126Z', '#33506f', 4, '', '#6f8fb0') + pa('M56 142Q92 156 120 150', '#33506f', 3) + ci(132, 136, 4, '#16263b') + (h === 'h' ? el(98, 104, 38, 22, '#fff6d0', 'stroke="#ffc861" stroke-width="3"') : el(218, 146, 24, 14, '#5e4a35', 'stroke="#ffc861" stroke-width="3"')),
  sheep: () => [[130, 110], [160, 92], [196, 90], [228, 106], [236, 134], [206, 150], [168, 152], [134, 140]].map(p => ci(p[0], p[1], 27, '#fbf7ea')).join('') + ci(182, 122, 44, '#fbf7ea') + el(98, 112, 20, 26, '#4a4038') + ci(92, 106, 3, '#fff') + pa('M150 166V206M172 170V208M204 170V208M224 160V206', '#4a4038', 8),
  deer: () => el(196, 118, 66, 32, '#a8703a') + pa('M144 106L116 62', '#a8703a', 22) + el(104, 56, 25, 14, '#a8703a') + pa('M118 44L124 22M108 42L104 20', '#a8703a', 7) + ci(100, 52, 3, '#1c1208') + pa('M152 142V206M170 146V206M228 146V206M246 138V206', '#a8703a', 9) + el(212, 152, 13, 9, '#3a2010', 'stroke="#ffc861" stroke-width="3"'),
  cod: () => pa('M52 122Q110 66 214 92L286 74L280 122L288 168L214 150Q110 178 52 122Z', '#5e7a6a', 4, '', '#a9c4a8') + ci(88, 114, 6, '#16263b') + pa('M118 96Q128 122 118 148', '#5e7a6a', 3) + el(152, 134, 25, 11, '#8a2f22', 'stroke="#ffc861" stroke-width="3"') + pa('M66 136Q62 148 54 152', '#5e7a6a', 3),
  coc: () => pa('M180 218Q96 200 102 110Q120 34 180 34Q240 34 258 110Q264 200 180 218Z', '#2f7a3a', 5, '', '#5fae5a') + [[130, 90], [220, 78], [236, 140], [140, 170], [200, 190]].map(p => pa(`M${p[0]} ${p[1]}l9 -13M${p[0]} ${p[1]}l-8 -13`, '#f3e8c4', 3)).join('') + [[164, 108], [186, 98], [204, 114], [176, 128], [198, 136], [160, 144], [184, 152]].map(p => el(p[0], p[1], 12, 9, '#eceff5', 'stroke="#8a93a5" stroke-width="2"')).join(''),
  can: () => el(184, 126, 30, 64, '#1f8a4a', 'stroke="#0c4a24" stroke-width="4"') + pa('M184 68V186', '#0c4a24', 4) + ci(184, 52, 17, '#166b38') + pa('M176 38Q160 16 150 18M192 38Q208 16 218 18M156 96L118 78M154 128H112M158 160L124 182M212 96L250 78M214 128H256M210 160L244 182', '#0c4a24', 5)
};
lab('animal', 'Where does it come from?', 'المنتج ده جاي منين؟', 262, [
  { k: 'coc', q: 'حشرة أنثى على التين الشوكي', o: ['Carmine', 'Cantharidin', 'Propolis'], a: 0, y: 'Cochineal فيها carminic acid، وملحه مع المعدن اسمه carmine.', n: 'دي حشرة الصبغة الحمرا.' },
  { k: 'can', q: 'خنفسة خضرا بتلسع الجلد', o: ['Musk', 'Cantharidin', 'Cetin'], a: 1, y: 'للسنط والوشم من برّه. و10 mg بالفم قاتلة.', n: 'ده سلاح الخنفسة الكيماوي.' },
  { k: 'bee', q: 'متجمّع من الشجر، مش متفرز من النحلة', o: ['Royal jelly', 'Beeswax', 'Propolis'], a: 2, y: 'راتنج بتجمعه وتسد بيه الفتحات.', n: 'الشمع وغذاء الملكات بيتفرزوا من غدد النحلة.' },
  { k: 'cod', q: 'من كبد السمكة دي', o: ['Vitamins A and D oil', 'Spermaceti', 'Lanolin'], a: 0, y: 'Cod liver oil للكساح.', n: 'ده زيت كبد غني بفيتامينين.' },
  { k: 'wh', q: 'من تجويف راس الحوت', o: ['Ambergris', 'Spermaceti', 'Musk'], a: 1, y: 'Cetin = cetyl palmitate.', n: 'العنبر من الأمعاء مش من الراس.' },
  { k: 'wi', q: 'من أمعاء نفس الحوت', o: ['Spermaceti', 'Cod liver oil', 'Ambergris'], a: 2, y: 'Ambreine، وبيفضل amorphous.', n: 'الـ spermaceti من الراس.' },
  { k: 'sheep', q: 'من صوف الخروف', o: ['Lanolin', 'Beeswax', 'Gelatin'], a: 0, y: 'كوليسترول، ومنه فيتامين D₃.', n: 'Lana يعني صوف.' },
  { k: 'deer', q: 'غدة في ذكر الغزال', o: ['Ambergris', 'Musk', 'Propolis'], a: 1, y: 'Muskone، وبيتبلور مع الوقت.', n: 'العنبر من الحوت.' }
], (it) => it.k === 'wh' ? AN.whale('h') : it.k === 'wi' ? AN.whale('i') : AN[it.k](), 'كده لفّيت على كل حيوانات المحاضرة.');
function mountLabs() { $a('.lab[data-lab]').forEach(d => { if (d.dataset.on || d.offsetParent === null) return; d.dataset.on = 1; LAB[d.dataset.lab](d); }); }
window.MOUNT = mountLabs; window.LABS = LAB;

const LAT=/((?:[A-Za-z0-9*“"'(<\u00C0-\u024F\u0370-\u03FF½~+−-][^\u0600-\u06FF<]*)?[A-Za-z\u0370-\u03FF][^\u0600-\u06FF<]*[A-Za-z0-9.)”"'?!*%\u2070-\u209F\u00B2\u00B3\u207A\u207B⁺⁻₂₃′]|[A-Za-z])/;
function wrap(p) { // keep unbalanced brackets and end punctuation outside the LTR run
  let a = '', b = '';
  for (let k = 0; k < 6; k++) {
    const o = (p.match(/\(/g) || []).length, c = (p.match(/\)/g) || []).length; let m;
    if ((m = p.match(/[.,:;؟?]$/)) && !/(vs|etc)\.$/.test(p) && m[0] !== '?') { b = m[0] + b; p = p.slice(0, -1); } else if (c > o && p.endsWith(')')) { b = ')' + b; p = p.slice(0, -1); } else if (o > c && p.startsWith('(')) { a += '('; p = p.slice(1); } else break;
  }
  const l = p.match(/^\s*/)[0], t = p.match(/\s*$/)[0]; return a + l + `<bdi dir="ltr">${p.trim()}</bdi>` + t + b;
}
function bidi(h) {
  if (!h) return '';
  return h.split(/(<[^>]+>)/).map(t => t[0] === '<' ? t : t.split(new RegExp(LAT.source, 'g')).map(p => p === undefined ? '' : (/[A-Za-z\u0370-\u03FF]/.test(p) && !AR.test(p) ? wrap(p) : p)).join('')).join('');
}

mountLabs();})();
