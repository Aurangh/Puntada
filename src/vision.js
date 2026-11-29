/* ---------- Reconocimiento por foto, sin IA: visión por computador clásica ---------- */
const PH = { img: null, crop: null, drag: null, tech: 'cro', disp: 1, res: null };

function phRegion(maxSide) {
  const img = PH.img; let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (PH.crop) { sx = PH.crop.x; sy = PH.crop.y; sw = PH.crop.w; sh = PH.crop.h; }
  const k = Math.min(1, maxSide / Math.max(sw, sh)); const w = Math.max(16, Math.round(sw * k)), h = Math.max(16, Math.round(sh * k));
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data; const R = new Float32Array(w * h), G = new Float32Array(w * h), B = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { R[i] = d[4 * i]; G[i] = d[4 * i + 1]; B[i] = d[4 * i + 2]; }
  return { w, h, R, G, B, k: w / sw, canvas: c };
}
function boxBlur(a, w, h, r) {
  const t = new Float32Array(w * h), o = new Float32Array(w * h), p = new Float64Array(Math.max(w, h) + 1);
  for (let y = 0; y < h; y++) { p[0] = 0; for (let x = 0; x < w; x++) p[x + 1] = p[x] + a[y * w + x];
    for (let x = 0; x < w; x++) { const lo = Math.max(0, x - r), hi = Math.min(w, x + r + 1); t[y * w + x] = (p[hi] - p[lo]) / (hi - lo); } }
  for (let x = 0; x < w; x++) { p[0] = 0; for (let y = 0; y < h; y++) p[y + 1] = p[y] + t[y * w + x];
    for (let y = 0; y < h; y++) { const lo = Math.max(0, y - r), hi = Math.min(h, y + r + 1); o[y * w + x] = (p[hi] - p[lo]) / (hi - lo); } }
  return o;
}
const blur2 = (a, w, h, r) => boxBlur(boxBlur(a, w, h, r), w, h, r);
const grayOf = g => { const L = new Float32Array(g.w * g.h); for (let i = 0; i < L.length; i++) L[i] = .299 * g.R[i] + .587 * g.G[i] + .114 * g.B[i]; return L; };
function pct(a, q) { const s = []; for (let i = 0; i < a.length; i += 3) s.push(a[i]); s.sort((x, y) => x - y); return s[Math.floor(q * (s.length - 1))]; }

/* 1. Simetría de color alrededor de un centro (180° y 90°) */
function symmetry(g) {
  const { w, h } = g; const ch = [g.R, g.G, g.B].map(c => { const b = blur2(c, w, h, 1); let m = 0, v = 0; for (const x of b) m += x; m /= b.length; for (const x of b) v += (x - m) ** 2; const sd = Math.sqrt(v / b.length) || 1; return b.map(x => (x - m) / sd); });
  const r = Math.max(8, Math.round(.2 * Math.min(w, h)));
  const score = (cx, cy, mode) => {
    let tot = 0;
    for (const c of ch) { let sa = 0, sb = 0, saa = 0, sbb = 0, sab = 0, n = 0;
      for (let dy = -r; dy < r; dy += 2) for (let dx = -r; dx < r; dx += 2) {
        const x1 = cx + dx, y1 = cy + dy, x2 = mode === 180 ? cx - dx : cx - dy, y2 = mode === 180 ? cy - dy : cy + dx;
        if (x2 < 0 || y2 < 0 || x2 >= w || y2 >= h) continue;
        const A = c[y1 * w + x1], B = c[y2 * w + x2]; sa += A; sb += B; saa += A * A; sbb += B * B; sab += A * B; n++; }
      const cov = sab / n - sa / n * sb / n, va = saa / n - (sa / n) ** 2, vb = sbb / n - (sb / n) ** 2; tot += cov / Math.sqrt(va * vb + 1e-9); }
    return tot / ch.length;
  };
  let best = [-2, 0, 0];
  for (let cy = r; cy < h - r; cy += 4) for (let cx = r; cx < w - r; cx += 4) { const s = score(cx, cy, 180); if (s > best[0]) best = [s, cx, cy]; }
  const [, bx, by] = best;
  for (let cy = by - 3; cy <= by + 3; cy++) for (let cx = bx - 3; cx <= bx + 3; cx++) { if (cx < r || cy < r || cx >= w - r || cy >= h - r) continue; const s = score(cx, cy, 180); if (s > best[0]) best = [s, cx, cy]; }
  return { s180: best[0], s90: score(best[1], best[2], 90), cx: best[1], cy: best[2], r };
}

/* 2. Red de huecos: manchas oscuras locales pequeñas y su regularidad */
function gapLattice(g) {
  const { w, h } = g; const L = grayOf(g); const bl = blur2(L, w, h, 14); const loc = new Float32Array(w * h);
  for (let i = 0; i < loc.length; i++) loc[i] = L[i] - bl[i];
  const thr = pct(loc, .08); let m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = loc[i] < thr ? 1 : 0;
  const morph = (src, keep) => { const o = new Uint8Array(w * h); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += src[(y + dy) * w + x + dx]; o[y * w + x] = keep(s) ? 1 : 0; } return o; };
  m = morph(morph(m, s => s === 9), s => s > 0); // apertura
  const lab = new Int32Array(w * h); const pts = []; let id = 0; const st = [];
  const maxA = w * h * .002;
  for (let i = 0; i < m.length; i++) if (m[i] && !lab[i]) {
    id++; st.push(i); lab[i] = id; let n = 0, sx = 0, sy = 0;
    while (st.length) { const j = st.pop(); n++; const x = j % w, y = (j - x) / w; sx += x; sy += y;
      for (const k of [j - 1, j + 1, j - w, j + w]) if (k >= 0 && k < m.length && m[k] && !lab[k] && Math.abs((k % w) - x) <= 1) { lab[k] = id; st.push(k); } }
    if (n >= 4 && n <= maxA) pts.push([sx / n, sy / n]);
  }
  if (pts.length < 8) return { n: pts.length, pts, spacing: 0, regular: 0, angles: [], perp: false };
  const d1 = [], vecs = [];
  for (let i = 0; i < pts.length; i++) { let b1 = [1e9, -1], b2 = [1e9, -1];
    for (let j = 0; j < pts.length; j++) { if (i === j) continue; const dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1], d = dx * dx + dy * dy; if (d < b1[0]) { b2 = b1; b1 = [d, j]; } else if (d < b2[0]) b2 = [d, j]; }
    d1.push(Math.sqrt(b1[0])); for (const b of [b1, b2]) vecs.push([pts[b[1]][0] - pts[i][0], pts[b[1]][1] - pts[i][1]]); }
  const sp = d1.slice().sort((a, b) => a - b)[d1.length >> 1];
  const regular = d1.filter(d => Math.abs(d - sp) < .3 * sp).length / d1.length;
  const hist = new Array(12).fill(0); vecs.forEach(([x, y]) => { const a = ((Math.atan2(y, x) * 180 / Math.PI) % 180 + 180) % 180; hist[Math.min(11, Math.floor(a / 15))]++; });
  const order = hist.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]); const a1 = order[0][1] * 15 + 7.5;
  let a2 = null; for (const [, i] of order.slice(1)) { const a = i * 15 + 7.5; const dd = Math.min(Math.abs(a - a1), 180 - Math.abs(a - a1)); if (dd >= 45) { a2 = a; break; } }
  const perp = a2 != null && Math.abs(Math.min(Math.abs(a2 - a1), 180 - Math.abs(a2 - a1)) - 90) <= 25;
  return { n: pts.length, pts, spacing: sp, regular, angles: [a1, a2], perp };
}

/* 3. Anillos de color a lo largo de 8 rayos desde el centro */
function colorRings(g, cx, cy) {
  const { w, h } = g; const R = blur2(g.R, w, h, 1), G = blur2(g.G, w, h, 1), B = blur2(g.B, w, h, 1);
  const K = 8; let C = []; for (let i = 0; i < K; i++) { const j = Math.floor((i + .5) / K * w * h); C.push([R[j], G[j], B[j]]); }
  const near = j => { let bi = 0, bd = 1e12; for (let i = 0; i < K; i++) { const d = (R[j] - C[i][0]) ** 2 + (G[j] - C[i][1]) ** 2 + (B[j] - C[i][2]) ** 2; if (d < bd) { bd = d; bi = i; } } return bi; };
  for (let it = 0; it < 8; it++) { const s = C.map(() => [0, 0, 0, 0]); for (let j = 0; j < w * h; j += 5) { const k = near(j); s[k][0] += R[j]; s[k][1] += G[j]; s[k][2] += B[j]; s[k][3]++; } C = s.map((v, i) => v[3] ? [v[0] / v[3], v[1] / v[3], v[2] / v[3]] : C[i]); }
  const minrun = Math.max(3, Math.round(Math.min(w, h) * .012)); const counts = [], widths = [];
  for (let a = 0; a < 8; a++) { const dx = Math.cos(a * Math.PI / 4), dy = Math.sin(a * Math.PI / 4); const seq = [];
    for (let t = 0; ; t++) { const x = Math.round(cx + dx * t), y = Math.round(cy + dy * t); if (x < 0 || y < 0 || x >= w || y >= h) break; seq.push(near(y * w + x)); }
    const runs = []; let cur = seq[0], n = 0;
    for (const v of seq.concat([-1])) { if (v === cur) n++; else { if (n >= minrun) { if (runs.length && runs[runs.length - 1][0] === cur) runs[runs.length - 1][1] += n; else runs.push([cur, n]); } cur = v; n = 1; } }
    counts.push(runs.length); runs.forEach(r => widths.push(r[1])); }
  counts.sort((a, b) => a - b); widths.sort((a, b) => a - b);
  return { rings: counts[4], min: counts[0], max: counts[7], width: widths.length ? widths[widths.length >> 1] : 0, colors: C };
}

/* 4. Periodicidad: ancho de punto (x) y alto de hilera (y) por autocorrelación */
function periods(g) {
  const { w, h } = g; const L = grayOf(g); const b = blur2(L, w, h, 6); const hp = L.map((v, i) => v - b[i]);
  const ac = (len, other, get) => { const maxLag = Math.floor(len / 3); const acc = new Float64Array(maxLag + 1);
    for (let o = 0; o < other; o += 2) { for (let lag = 0; lag <= maxLag; lag++) { let s = 0; for (let i = 0; i + lag < len; i++) s += get(o, i) * get(o, i + lag); acc[lag] += s / (len - lag); } }
    const n = acc.map(v => v / (acc[0] || 1)); let i = 1; while (i < maxLag && n[i] > n[i + 1]) i++; let best = -1, bi = 0;
    for (let k = Math.max(i, 3); k < maxLag; k++) if (n[k] > n[k - 1] && n[k] >= n[k + 1] && n[k] > best) { best = n[k]; bi = k; }
    return { p: bi, s: Math.max(0, best) }; };
  const x = ac(w, h, (row, i) => hp[row * w + i]); const y = ac(h, w, (col, i) => hp[i * w + col]);
  return { px: x.p, sx: x.s, py: y.p, sy: y.s };
}

/* 5. Reglas de decisión (umbrales provisionales) */
function decide(tech, m) {
  const out = []; const add = (ids, conf, why) => ids.forEach(id => out.push({ id, conf, why }));
  const sym = Math.max(m.sym.s180, m.sym.s90); const lat = m.gap.n >= 30 && m.gap.regular >= .7 && m.gap.perp;
  const roundish = sym >= .45 && m.rings.rings >= 3;
  if (tech === 'cro') {
    if (roundish && lat) add(['granny'], 'alta', ['Hay un centro con simetría de color (' + m.sym.s180.toFixed(2) + ')', `Red regular de huecos: ${m.gap.n} huecos, ${Math.round(m.gap.regular * 100)} % regulares, en dos direcciones perpendiculares`, `Unos ${m.rings.rings} anillos de color alrededor del centro`]);
    else if (roundish) add(['circulo', 'granny'], 'media', ['Hay un centro con simetría de color (' + m.sym.s180.toFixed(2) + ')', 'No aparece una red regular de huecos: probablemente es un motivo macizo']);
    else if (lat) add(['malla', 'puntoV'], 'media', ['Red regular de huecos sin un centro claro: tela calada en hileras']);
    else if (m.per.sy > .25 && m.per.sy > 1.6 * m.per.sx) add(['blo', 'grano'], 'baja', ['Líneas horizontales marcadas que se repiten cada ' + m.per.py + ' px']);
    else if (m.per.px && m.per.py) { const ar = m.per.py / m.per.px;
      if (ar < 1.3) add(['sc', 'grano', 'pina', 'bodoque'], 'baja', [`Hileras bajas: alto/ancho ≈ ${ar.toFixed(1)}`]);
      else if (ar < 2.2) add(['hdc', 'sc'], 'baja', [`Hileras medianas: alto/ancho ≈ ${ar.toFixed(1)}`]);
      else add(['dc', 'relieve', 'conchas'], 'baja', [`Hileras altas: alto/ancho ≈ ${ar.toFixed(1)}`]); }
  } else {
    if (lat || (m.gap.n >= 12 && m.gap.regular >= .6)) add(['calado', 'ola'], 'media', ['Agujeros pequeños repartidos con regularidad']);
    const sx = m.per.sx, sy = m.per.sy;
    if (sy > .25 && sy > 1.6 * sx) add(['bobo', 'franjas'], 'baja', ['Franjas horizontales que se repiten cada ' + m.per.py + ' px']);
    else if (sx > .25 && sx > 1.6 * sy) add(['el11', 'el22', 'el31', 'retorcido'], 'baja', ['Columnas verticales que se repiten cada ' + m.per.px + ' px']);
    else if (sx > .2 && sy > .2) add(['arroz', 'arrozd', 'damero', 'cesta'], 'baja', ['Dibujo que se repite a lo ancho y a lo alto']);
    else add(['jersey', 'revers', 'lino'], 'baja', ['Superficie uniforme, sin una repetición marcada']);
  }
  const seen = new Set(); return out.filter(o => !seen.has(o.id) && seen.add(o.id));
}

/* ---------- Interfaz de foto ---------- */
function phDraw() {
  const cv = $('phCanvas'); if (!PH.img) { cv.style.display = 'none'; return; } cv.style.display = 'block';
  const maxW = Math.min(640, cv.parentElement.clientWidth || 640); PH.disp = Math.min(1, maxW / PH.img.width);
  cv.width = Math.round(PH.img.width * PH.disp); cv.height = Math.round(PH.img.height * PH.disp);
  const x = cv.getContext('2d'); x.drawImage(PH.img, 0, 0, cv.width, cv.height);
  const c = PH.crop; if (c) { x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, 0, cv.width, cv.height);
    x.drawImage(PH.img, c.x, c.y, c.w, c.h, c.x * PH.disp, c.y * PH.disp, c.w * PH.disp, c.h * PH.disp);
    x.strokeStyle = '#e3845f'; x.lineWidth = 2; x.strokeRect(c.x * PH.disp, c.y * PH.disp, c.w * PH.disp, c.h * PH.disp); }
}
function phPos(e) { const cv = $('phCanvas'), b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * cv.width / PH.disp, (e.clientY - b.top) / b.height * cv.height / PH.disp]; }
function phInit() {
  document.querySelectorAll('#phTech button').forEach(b => b.onclick = () => { PH.tech = b.dataset.t; document.querySelectorAll('#phTech button').forEach(x => x.classList.toggle('on', x === b)); });
  $('phFile').onchange = ev => { const f = ev.target.files[0]; if (!f) return; const img = new Image(); img.onload = () => { PH.img = img; PH.crop = null; $('phOut').innerHTML = ''; $('phHint').textContent = 'Arrastra sobre la foto para marcar un motivo o una zona. Sin recorte se analiza la foto entera.'; phDraw(); }; img.src = URL.createObjectURL(f); };
  const cv = $('phCanvas');
  cv.onpointerdown = e => { if (!PH.img) return; cv.setPointerCapture(e.pointerId); PH.drag = phPos(e); };
  cv.onpointermove = e => { if (!PH.drag) return; const [x, y] = phPos(e), [x0, y0] = PH.drag; PH.crop = { x: Math.max(0, Math.min(x, x0)), y: Math.max(0, Math.min(y, y0)), w: Math.abs(x - x0), h: Math.abs(y - y0) }; phDraw(); };
  cv.onpointerup = () => { PH.drag = null; if (PH.crop && (PH.crop.w < 24 || PH.crop.h < 24)) PH.crop = null; phDraw(); };
  $('phClear').onclick = () => { PH.crop = null; phDraw(); };
  $('phRun').onclick = () => { if (!PH.img) { $('phOut').innerHTML = '<p class="err">Primero elige una foto.</p>'; return; } $('phOut').innerHTML = '<p class="where">Analizando…</p>'; setTimeout(phAnalyze, 30); };
}
function phAnalyze() {
  const t0 = performance.now();
  const gS = phRegion(240), gG = phRegion(700), gP = phRegion(360);
  const sym = symmetry(gS); const gap = gapLattice(gG); const rings = colorRings(gS, sym.cx, sym.cy); const per = periods(gP);
  const m = { sym, gap, rings, per }; const cands = decide(PH.tech, m); PH.res = m;
  // imagen anotada
  const c = gG.canvas, x = c.getContext('2d'); const f = gG.w / gS.w;
  x.strokeStyle = '#fff'; x.lineWidth = 1.5; gap.pts.forEach(([px, py]) => { x.beginPath(); x.arc(px, py, 3, 0, 7); x.stroke(); });
  if (sym.s180 >= .3) { x.strokeStyle = '#e3845f'; x.lineWidth = 3; const X = sym.cx * f, Y = sym.cy * f; x.beginPath(); x.moveTo(X - 14, Y); x.lineTo(X + 14, Y); x.moveTo(X, Y - 14); x.lineTo(X, Y + 14); x.stroke(); }
  const pct0 = v => Math.round(v * 100) + ' %';
  const rows = [
    ['Centro con simetría', sym.s180 >= .45 ? `Sí (180°: ${sym.s180.toFixed(2)}, 90°: ${sym.s90.toFixed(2)})` : `No claro (${sym.s180.toFixed(2)})`],
    ['Huecos detectados', `${gap.n}${gap.n >= 8 ? ` · separación ${(gap.spacing / gG.k).toFixed(0)} px · ${pct0(gap.regular)} regulares` : ''}`],
    ['Direcciones de la red', gap.angles[1] != null ? `${Math.round(gap.angles[0])}° y ${Math.round(gap.angles[1])}°${gap.perp ? ' (perpendiculares)' : ''}` : '—'],
    ['Anillos de color', sym.s180 >= .45 ? `≈ ${rings.rings} (entre ${rings.min} y ${rings.max} según la dirección)` : '—'],
    ['Repetición horizontal', per.px ? `${Math.round(per.px / gP.k)} px · fuerza ${per.sx.toFixed(2)}` : '—'],
    ['Repetición vertical', per.py ? `${Math.round(per.py / gP.k)} px · fuerza ${per.sy.toFixed(2)}` : '—'],
  ];
  const confTxt = { alta: 'Coincidencia alta', media: 'Coincidencia media', baja: 'Pista débil' };
  $('phOut').innerHTML = `<div class="phgrid"><div><img src="${c.toDataURL('image/jpeg', .85)}" alt="Zona analizada con los huecos y el centro marcados" style="width:100%;border-radius:10px"></div>
    <div><h3 style="margin-top:0">Medidas</h3><table class="meas">${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
    <p class="where" style="margin-top:8px">Análisis en ${Math.round(performance.now() - t0)} ms, en este dispositivo.</p></div></div>
    ${PH.crop ? '' : '<p class="wrn">Sin recorte: si la foto tiene fondo, personas o varias zonas, marca un solo motivo para que el resultado sea fiable.</p>'}
    <h3>Puede ser…</h3>
    ${cands.length ? `<div class="cards">${cands.map(o => { const e = DICT.find(d => d.id === o.id); return `<div class="st"><div class="meta"><span class="chip ${o.conf === 'alta' ? 'ok' : o.conf === 'media' ? 'warn' : ''}">${confTxt[o.conf]}</span></div><div class="thumb">${thumb(e)}</div><h4>${esc(e.name)}</h4><p>${o.why.map(esc).join('. ')}.</p><button class="btn" data-id="${e.id}">Abrir en el analizador</button></div>`; }).join('')}</div>` : '<p class="where">No hay ninguna coincidencia clara.</p>'}
    <p class="where" style="margin-top:14px">Las reglas solo están probadas con un granny square. El resto son pistas provisionales hasta calibrar con fotos de cerca y planas.</p>
    <p><button class="btn sec" id="phAsk">Seguir con preguntas</button></p>`;
  $('phOut').querySelectorAll('button[data-id]').forEach(b => b.onclick = () => loadEntry(b.dataset.id));
  $('phAsk').onclick = () => { setIdMode('preguntas'); W.path = [{ step: 'start', ans: PH.tech === 'cro' ? 'Puntos como postes con un nudo arriba' : 'Columnas de V entrelazadas' }]; W.tech = PH.tech; renderWiz(PH.tech === 'cro' ? 'c1' : 'k1'); };
}
function setIdMode(mode) {
  document.querySelectorAll('#idMode button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
  $('wiz').style.display = mode === 'preguntas' ? '' : 'none'; $('photo').style.display = mode === 'foto' ? '' : 'none';
  if (mode === 'foto') phDraw();
}
document.querySelectorAll('#idMode button').forEach(b => b.onclick = () => setIdMode(b.dataset.m));
phInit(); setIdMode('preguntas');
