/* Motor de análisis de patrones — dos agujas y crochet */
const KOPS = {
  k: { c: 1, m: 1, es: 'derecho' },
  p: { c: 1, m: 1, es: 'revés' },
  ktbl: { c: 1, m: 1, es: 'derecho retorcido (por la hebra de atrás)' },
  ptbl: { c: 1, m: 1, es: 'revés retorcido (por la hebra de atrás)' },
  k2tog: { c: 2, m: 1, es: '2 juntos al derecho (disminución hacia la derecha)' },
  k3tog: { c: 3, m: 1, es: '3 juntos al derecho (disminución doble)' },
  p2tog: { c: 2, m: 1, es: '2 juntos al revés' },
  ssk: { c: 2, m: 1, es: 'deslizar, deslizar y tejer juntos (disminución hacia la izquierda)' },
  ssp: { c: 2, m: 1, es: 'deslizar, deslizar y tejer juntos al revés' },
  yo: { c: 0, m: 1, es: 'lazada' },
  m1l: { c: 0, m: 1, es: 'aumento invisible hacia la izquierda' },
  m1r: { c: 0, m: 1, es: 'aumento invisible hacia la derecha' },
  kfb: { c: 1, m: 2, es: 'tejer por delante y por detrás del mismo punto (aumento)' },
  pfb: { c: 1, m: 2, es: 'tejer al revés por delante y por detrás del mismo punto (aumento)' },
  sl: { c: 1, m: 1, es: 'deslizar' },
};
// Cómo se ve cada símbolo desde el derecho cuando se teje por el revés
const WS_FLIP = { k: 'p', p: 'k', ktbl: 'ptbl', ptbl: 'ktbl', k2tog: 'p2tog', p2tog: 'k2tog', ssk: 'ssp', ssp: 'ssk' };

const COPS = {
  sc: { m: 1, es: 'punto bajo', pl: 'puntos bajos' },
  hdc: { m: 1, es: 'punto medio alto', pl: 'puntos medio altos' },
  dc: { m: 1, es: 'punto alto', pl: 'puntos altos' },
  tr: { m: 1, es: 'punto alto doble', pl: 'puntos altos dobles' },
  slst: { m: 1, es: 'punto deslizado', pl: 'puntos deslizados' },
  puff: { m: 1, es: 'punto piña', pl: 'puntos piña' },
  bobble: { m: 1, es: 'punto bodoque', pl: 'puntos bodoque' },
  fpdc: { m: 1, es: 'punto alto en relieve por delante', pl: 'puntos altos en relieve por delante' },
  bpdc: { m: 1, es: 'punto alto en relieve por detrás', pl: 'puntos altos en relieve por detrás' },
  cl: { m: 1, es: 'racimo (3 puntos altos cerrados juntos)', pl: 'racimos' },
  sc2tog: { m: 1, c: 2, es: '2 puntos bajos juntos (disminución)', pl: 'disminuciones de punto bajo' },
  hdc2tog: { m: 1, c: 2, es: '2 puntos medio altos juntos (disminución)', pl: 'disminuciones de medio alto' },
  dc2tog: { m: 1, c: 2, es: '2 puntos altos juntos (disminución)', pl: 'disminuciones de punto alto' },
  inc: { m: 2, es: 'aumento (2 puntos bajos en el mismo punto)', pl: 'aumentos' },
  dec: { m: 1, c: 2, es: 'disminución (2 puntos bajos juntos)', pl: 'disminuciones' },
};

function normKnit(s) {
  return s.toLowerCase()
    .replace(/\bknit\b/g, 'k').replace(/\bpurl\b/g, 'p')
    .replace(/\bsl\s+(\d)/g, 'sl$1')
    .replace(/\b(k|p)\s+(\d)\s*tog\b/g, '$1$2tog')
    .replace(/\b(k|p)\s+(\d+)\b/g, '$1$2')
    .replace(/\bacross\b|\baround\b/g, 'to end')
    .replace(/\bstitch(es)?\b|\bst\b/g, 'sts')
    .replace(/\bto (the )?last sts\b/g, 'to last 1 sts')
    .replace(/\s+/g, ' ').trim();
}

const UK2US = [[/\bdtr\b/g, 'tr'], [/\btr2tog\b/g, 'dc2tog'], [/\bdc2tog\b/g, 'sc2tog'], [/\bhtr\b/g, 'hdc'], [/\btr\b/g, 'dc'], [/\bdc\b/g, 'sc'], [/\bss\b/g, 'slst']];
function normCro(s, uk) {
  s = s.toLowerCase();
  if (uk) { const keys = []; UK2US.forEach(([re, r], i) => { s = s.replace(re, '\u00a7' + i + '\u00a7'); keys[i] = r; }); s = s.replace(/\u00a7(\d)\u00a7/g, (_, i) => keys[+i]); }
  s = s.replace(/\bto (the )?last (st|ch)\b/g, 'to last 1 $2');
  return s
    .replace(/\bsl\s*st\b|\bslip stitch\b/g, 'slst')
    .replace(/\bsingle crochet\b/g, 'sc').replace(/\bhalf double crochet\b/g, 'hdc').replace(/\bdouble crochet\b/g, 'dc').replace(/\btreble crochet\b|\btriple crochet\b/g, 'tr')
    .replace(/\bchain\b/g, 'ch').replace(/\bskip\b/g, 'sk')
    .replace(/\bmagic (ring|circle|loop)\b|\badjustable ring\b/g, 'mr')
    .replace(/\bincrease\b/g, 'inc').replace(/\bdecrease\b/g, 'dec')
    .replace(/\bback loops? only\b/g, 'blo').replace(/\bfront loops? only\b/g, 'flo')
    .replace(/\binto\b/g, 'in').replace(/\beach of (the )?next\b/g, 'next')
    .replace(/\bstitch(es)?\b|\bsts\b/g, 'st')
    .replace(/\bpuff st\b/g, 'puff').replace(/\bbobble st\b/g, 'bobble')
    .replace(/\bch[- ]?3 picot\b/g, 'picot').replace(/\bch 3,? slst in (the )?(3rd|first) ch( from hook)?\b/g, 'picot')
    .replace(/\b3-?dc cluster\b|\bdc3tog cluster\b|\bcluster\b/g, 'cl')
    .replace(/\bfront post double crochet\b/g, 'fpdc').replace(/\bback post double crochet\b/g, 'bpdc')
    .replace(/\s+/g, ' ').trim();
}

/* Secuencia con grupos [..] x N, (..) N times; paréntesis sin repetición = nota */
function parseSeq(t, opParser) {
  const items = []; let i = 0, buf = '';
  const flush = () => { buf.split(/[,;]|\.(?!\d)/).forEach(p => { p = p.trim(); if (p) items.push(...opParser(p)); }); buf = ''; };
  while (i < t.length) {
    const ch = t[i];
    if (ch === '[' || ch === '(') {
      const close = ch === '[' ? ']' : ')'; let depth = 1, j = i + 1;
      while (j < t.length && depth) { if (t[j] === ch) depth++; else if (t[j] === close) depth--; j++; }
      const inner = t.slice(i + 1, j - 1), after = t.slice(j);
      const m = after.match(/^\s*(?:x\s*(\d+)|(\d+)\s*times?|(twice)|(to end|across|around))/);
      const sh = !m && after.match(/^\s*(?:in|into)\s+([^,;]+)/);
      flush();
      if (m) { items.push({ kind: 'grp', body: parseSeq(inner, opParser), times: m[1] ? +m[1] : m[2] ? +m[2] : m[3] ? 2 : 'fill' }); i = j + m[0].length; }
      else if (sh) { const t = sh[1].trim(); items.push({ kind: 'shell', body: parseSeq(inner, opParser), tgt: t, c: /^(the )?(same|mr)\b/.test(t) ? 0 : 1 }); i = j + sh[0].length; }
      else { items.push({ kind: 'note', text: inner }); i = j; }
      continue;
    }
    buf += ch; i++;
  }
  flush(); return items;
}

/* Repetición con asterisco */
function parseBody(t, opParser) {
  const idx = t.indexOf('*');
  if (idx < 0) return parseSeq(t, opParser);
  const pre = t.slice(0, idx); const rest = t.slice(idx + 1);
  const m = rest.match(/[;,.]?\s*rep(?:eat)?\s+from\s+\*+\s*(.*)$/);
  if (!m) return parseSeq(t.replace(/\*/g, ''), opParser);
  const inner = rest.slice(0, m.index).replace(/\*/g, '');
  let clause = m[1].trim(), times = 'fill', reserve = null, after = '';
  let c;
  if ((c = clause.match(/^(?:to end|across|around)\b[,;.]?\s*(.*)$/))) after = c[1];
  else if ((c = clause.match(/^to (?:the )?last\s+(\d+)\s*(?:sts?|st|ch)?[,;.]?\s*(.*)$/))) { reserve = +c[1]; after = c[2]; }
  else if ((c = clause.match(/^(\d+)\s+more\s+times?[,;.]?\s*(.*)$/))) { times = +c[1] + 1; after = c[2]; }
  else if ((c = clause.match(/^(\d+)\s+times?(?:\s+(?:in all|total))?[,;.]?\s*(.*)$/))) { times = +c[1]; after = c[2]; }
  else after = clause.replace(/^[^,;]*?[,;]/, '');
  // "working last sc in top of turning ch" y similares son aclaraciones
  after = after.replace(/^working [^,;]*[,;]?/, '');
  return [...parseSeq(pre, opParser), { kind: 'grp', body: parseSeq(inner, opParser), times, reserve, star: true }, ...parseSeq(after, opParser)];
}

/* ---------- Dos agujas ---------- */
function knitOp(piece) {
  let m;
  if (/^turn$/.test(piece) || piece === '') return [];
  if ((m = piece.match(/^(k|p)(?:\s*tbl)?\s+to (?:the )?end$/))) return [{ kind: 'op', op: m[1], n: 'fill' }];
  if ((m = piece.match(/^(k|p)\s+to (?:the )?last\s+(\d+)\s*sts?$/))) return [{ kind: 'op', op: m[1], n: 'fill', reserve: +m[2] }];
  if (/^k the knits and p the purls$/.test(piece) || /^work (even|in patt(ern)?)$/.test(piece)) return [{ kind: 'op', op: 'asis', n: 'fill' }];
  const out = [];
  for (const tok of piece.split(' ')) {
    if (!tok) continue;
    if ((m = tok.match(/^(k|p)(\d+)?(tbl)?$/))) { out.push({ kind: 'op', op: m[1] + (m[3] ? 'tbl' : ''), n: m[2] ? +m[2] : 1 }); continue; }
    if ((m = tok.match(/^(k|p)([23])tog(tbl)?$/))) { const op = m[1] + m[2] + 'tog'; if (KOPS[op]) { out.push({ kind: 'op', op, n: 1 }); continue; } }
    if (/^(ssk|ssp|yo|kfb|pfb)$/.test(tok)) { out.push({ kind: 'op', op: tok, n: 1 }); continue; }
    if ((m = tok.match(/^m1(l|r)?$/))) { out.push({ kind: 'op', op: m[1] === 'r' ? 'm1r' : 'm1l', n: 1 }); continue; }
    if ((m = tok.match(/^sl(\d+)?$/))) { out.push({ kind: 'op', op: 'sl', n: m[1] ? +m[1] : 1 }); continue; }
    if (/^(wyif|wyib|wyf|wyb|kwise|pwise|purlwise|knitwise)$/.test(tok) && out.length && out[out.length - 1].op === 'sl') { out[out.length - 1].note = /f$|wyif/.test(tok) ? 'con la hebra adelante' : /b$/.test(tok) ? 'con la hebra atrás' : ''; continue; }
    if (/^(sts?|to|end|and|then|work|rep|from|row|rnd|in|patt)$/.test(tok)) continue;
    return [{ kind: 'unknown', text: piece }];
  }
  return out;
}

/* ---------- Crochet ---------- */
function croTargets(stitch, count, blo, tgtText) {
  const parts = tgtText ? tgtText.split(/\s+and\s+(?:in\s+|on\s+)?/) : [''];
  const out = [];
  for (let t of parts) {
    t = t.trim(); let m; const base = { kind: 'op', st: stitch, k: count, loop: blo };
    if (!t) out.push({ ...base, c: COPS[stitch].c || 1, tgt: 'next' });
    else if ((m = t.match(/^(?:the )?next (\d+) ?(?:st|ch|sc|dc|hdc|tr)?s?$/))) out.push({ ...base, c: COPS[stitch].c || 1, reps: +m[1], tgt: 'nextn' });
    else if (/^(?:the )?next\b/.test(t)) out.push({ ...base, c: COPS[stitch].c || 1, tgt: /sp/.test(t) ? 'sp' : 'next' });
    else if (/^each\b|^every\b/.test(t)) out.push({ ...base, c: COPS[stitch].c || 1, n: 'fill', tgt: 'each', unit: /\bch\b/.test(t) ? 'cadeneta' : 'punto' });
    else if (/^(?:the )?same\b/.test(t)) out.push({ ...base, c: 0, tgt: 'same' });
    else if (/^(?:the )?first\b/.test(t)) out.push({ ...base, c: 'first', tgt: 'first' });
    else if (/^(?:the )?last\b/.test(t)) out.push({ ...base, c: COPS[stitch].c || 1, tgt: 'last' });
    else if ((m = t.match(/^(\d+)(?:st|nd|rd|th) ch from (?:the )?hook$/))) out.push({ ...base, c: +m[1], tgt: 'hook', hook: +m[1] });
    else if (/^(?:the )?mr$/.test(t)) out.push({ ...base, c: 0, tgt: 'mr' });
    else if (/^top of|^turning ch|^ch-?\d*-?sp|^sp\b/.test(t)) out.push({ ...base, c: 1, tgt: 'sp' });
    else out.push({ kind: 'unknown', text: stitch + ' in ' + t });
  }
  return out;
}
function croOp(piece) {
  let m;
  if (/^(turn|fasten off|do not turn)$/.test(piece) || piece === '') return [];
  if (/^(join|slst to\b|join with)/.test(piece)) return [{ kind: 'op', st: 'join', c: 0, m: 0 }];
  if (/^picot$/.test(piece)) return [{ kind: 'op', st: 'picot', c: 0, m: 0 }];
  if ((m = piece.match(/^ch\s*(\d+)?$/))) return [{ kind: 'op', st: 'ch', k: m[1] ? +m[1] : 1, c: 0 }];
  if ((m = piece.match(/^sk(?:ip)?\s+(?:the )?(?:next\s+)?(\d+)?\s*(?:st|ch|sc|dc|hdc|tr|ch-?\d*-? ?sp|sp)?s?$/))) return [{ kind: 'op', st: 'sk', c: m[1] ? +m[1] : 1, m: 0 }];
  m = piece.match(/^(?:(\d+)\s+)?(sc2tog|hdc2tog|dc2tog|fpdc|bpdc|sc|hdc|dc|tr|slst|puff|bobble|cl|inc|dec)(?:\s+(blo|flo))?(?:\s+(?:in|on|around)\s+(.*))?$/);
  if (m) return croTargets(m[2], m[1] ? +m[1] : (m[2] === 'inc' ? 1 : 1), m[3] || '', m[4] || '');
  return [{ kind: 'unknown', text: piece }];
}

/* ---------- Evaluación ---------- */
function opCons(it, tech) {
  if (tech === 'knit') return it.op === 'asis' ? 1 : KOPS[it.op].c;
  return typeof it.c === 'number' ? it.c : 1;
}
function opMake(it, tech) {
  if (tech === 'knit') return it.op === 'asis' ? 1 : KOPS[it.op].m;
  if (it.st === 'ch') return it.turning ? (it.counts ? 1 : 0) : 1;
  if (it.st === 'join' || it.st === 'sk' || it.st === 'picot') return 0;
  return (COPS[it.st].m) * (it.k || 1);
}
function unitOf(items, tech) { // [consumo, hechos] por pasada, sin rellenos
  let c = 0, m = 0;
  for (const it of items) {
    if (it.kind === 'op') { const r = it.n === 'fill' ? 0 : (it.reps || (tech === 'knit' ? it.n : 1)); c += opCons(it, tech) * r; m += opMake(it, tech) * r; }
    else if (it.kind === 'grp' && it.times !== 'fill') { const u = unitOf(it.body, tech); c += u[0] * it.times; m += u[1] * it.times; }
    else if (it.kind === 'shell') { c += it.c; m += unitOf(it.body, tech)[1]; }
  }
  return [c, m];
}
function findFills(items) {
  const f = [];
  for (const it of items) if ((it.kind === 'op' && it.n === 'fill') || (it.kind === 'grp' && it.times === 'fill')) f.push(it);
  return f;
}

let GID = 0;
function evalRow(items, avail, tech, ctx) {
  const errs = [], warns = [];
  // contexto de crochet: cadeneta de vuelta y "en el primer punto"
  if (tech === 'cro') {
    let seenStitch = false, turnCounts = false;
    items.forEach((it, i) => {
      if (it.kind !== 'op') return;
      if (it.st === 'ch' && !seenStitch && !ctx.firstRow) {
        it.turning = true; const nt = items[i + 1];
        const note = nt && nt.kind === 'note' ? nt.text : '';
        it.counts = /does not count|doesn'?t count|not counted/.test(note) ? false : /counts? as/.test(note) ? true : ctx.turnDefault;
        if (it.counts) { it.c = 1; turnCounts = true; }
      } else if (it.st !== 'ch') seenStitch = true;
      if (it.c === 'first') it.c = turnCounts ? 0 : 1;
    });
    const walk = arr => arr.forEach(it => { if (it.kind === 'grp') walk(it.body); else if (it.c === 'first') it.c = 1; });
    walk(items);
  }
  const unknown = []; const walkU = arr => arr.forEach(it => { if (it.kind === 'unknown') unknown.push(it.text); if (it.kind === 'grp' || it.kind === 'shell') walkU(it.body); });
  walkU(items);
  if (unknown.length) errs.push('No reconozco: «' + unknown.join('», «') + '»');
  const fills = findFills(items);
  if (fills.length > 1) errs.push('Hay más de una instrucción «hasta el final» en la vuelta.');
  const fixed = unitOf(items, tech);
  let fillTimes = 0;
  if (fills.length === 1) {
    const f = fills[0];
    const u = f.kind === 'op' ? [opCons(f, tech), opMake(f, tech)] : unitOf(f.body, tech);
    const free = avail - fixed[0];
    if (u[0] <= 0) errs.push('La repetición no consume puntos y no se puede ajustar al ancho.');
    else if (free < 0) errs.push(`La vuelta necesita ${fixed[0]} puntos pero solo hay ${avail}.`);
    else if (free % u[0]) errs.push(`La repetición usa ${u[0]} puntos y no cabe en los ${free} disponibles (sobran ${free % u[0]}).`);
    else fillTimes = free / u[0];
    if (f.reserve != null) {
      const idx = items.indexOf(f); const tail = unitOf(items.slice(idx + 1), tech)[0];
      if (tail !== f.reserve) warns.push(`El patrón dice «hasta los últimos ${f.reserve} puntos», pero el final de la vuelta usa ${tail}.`);
    }
  }
  // expansión
  const made = []; let cons = 0;
  const prevRS = ctx.prevRS || [];
  const emit = (it, times) => {
    for (let r = 0; r < times; r++) {
      if (tech === 'knit') {
        if (it.op === 'asis') { const col = ctx.ws ? cons : prevRS.length - 1 - cons; const below = prevRS[col] || 'k'; made.push(ctx.ws ? (WS_FLIP[below] || below) : below); cons += 1; continue; }
        const K = KOPS[it.op]; cons += K.c;
        if (it.op === 'kfb' || it.op === 'pfb') { made.push(it.op[0], it.op); } else made.push(it.op);
      } else {
        cons += typeof it.c === 'number' ? it.c : 1;
        const g = it.st === 'ch' ? 'ch' : it.st;
        if (it.st === 'join' || it.st === 'sk') continue;
        if (it.st === 'picot') { made.push({ g: 'picot', pos: 0 }); continue; }
        if (it.st === 'ch') { made.push({ g: it.turning ? 'tch' : 'ch', k: it.k || 1, pos: opMake(it, tech) }); continue; }
        if (it.st === 'inc') { const gid = ++GID; made.push({ g: 'sc', pos: 1, gid, gi: 0, gn: 2 }, { g: 'sc', pos: 1, gid, gi: 1, gn: 2 }); continue; }
        const k = it.k || 1; const gid = k > 1 && it.tgt !== 'mr' ? ++GID : 0;
        for (let q = 0; q < k; q++) made.push({ g, loop: it.loop, pos: 1, gid, gi: q, gn: k });
      }
    }
  };
  const run = (arr, mult) => {
    for (let r = 0; r < mult; r++) for (const it of arr) {
      if (it.kind === 'op') emit(it, it.n === 'fill' ? fillTimes : (it.reps || (tech === 'knit' ? it.n : 1)));
      else if (it.kind === 'grp') run(it.body, it.times === 'fill' ? fillTimes : it.times);
      else if (it.kind === 'shell') { const c0 = cons, n0 = made.length; run(it.body, 1); cons = c0 + it.c; const gid = ++GID; const part = made.slice(n0); part.forEach((g, q) => { g.gid = gid; g.gi = q; g.gn = part.length; g.shell = true; }); }
    }
  };
  if (!errs.length) run(items, 1);
  const positions = tech === 'knit' ? made.length : made.reduce((a, g) => a + g.pos, 0);
  if (!errs.length && cons !== avail && !(tech === 'cro' && ctx.round && avail === 0)) {
    if (cons < avail) (tech === 'cro' ? warns : errs).push(`Quedan ${avail - cons} puntos sin trabajar al final de la vuelta.`);
    else errs.push(`La vuelta usa ${cons} puntos pero solo hay ${avail}.`);
  }
  return { made, positions, cons, errs, warns, fillTimes };
}

/* ---------- Explicación en español ---------- */
function esKnit(it, times) {
  const K = KOPS[it.op];
  if (it.op === 'asis') return 'tejer los puntos como se presentan (derecho sobre derecho, revés sobre revés) hasta el final';
  const n = it.n === 'fill' ? times : it.n;
  let s;
  if (it.op === 'k' || it.op === 'p' || it.op === 'ktbl' || it.op === 'ptbl') s = `${n} ${K.es}`;
  else if (it.op === 'sl') s = `deslizar ${n} punto${n > 1 ? 's' : ''}${it.note ? ' ' + it.note : ''}`;
  else s = (n > 1 ? n + '× ' : '') + K.es;
  if (it.n === 'fill') s += it.reserve != null ? ` (hasta que ${it.reserve === 1 ? 'quede 1 punto' : 'queden ' + it.reserve + ' puntos'})` : ' hasta el final';
  return s;
}
const TGT = { next: 'en el siguiente punto', nextn: '', each: 'en cada punto hasta el final', same: 'en el mismo punto', first: 'en el primer punto', last: 'en el último punto', mr: 'en el anillo mágico', sp: 'en el siguiente espacio' };
function esCro(it, times) {
  if (it.st === 'ch') return it.turning ? `${it.k} cadeneta${it.k > 1 ? 's' : ''} para subir (${it.counts ? 'cuenta como punto' : 'no cuenta como punto'})` : `${it.k} cadeneta${it.k > 1 ? 's' : ''}`;
  if (it.st === 'sk') return `saltar ${it.c} punto${it.c > 1 ? 's' : ''}`;
  if (it.st === 'join') return 'cerrar la ronda con un punto deslizado';
  if (it.st === 'picot') return 'piquito: 3 cadenetas y un punto deslizado en la primera';
  const C = COPS[it.st]; const k = it.k || 1;
  let name = k > 1 ? `${k} ${C.pl}` : `1 ${C.es}`;
  if (it.st === 'inc' || /2tog|dec/.test(it.st)) name = k > 1 ? `${k} ${C.pl}` : C.es;
  const loop = it.loop === 'blo' ? ' por la hebra trasera' : it.loop === 'flo' ? ' por la hebra delantera' : '';
  let where = it.tgt === 'hook' ? `en la ${it.hook}.ª cadeneta desde el ganchillo` : it.tgt === 'nextn' ? `en cada uno de los siguientes ${it.reps} puntos` : TGT[it.tgt] || '';
  if (it.n === 'fill') where = `en cada ${it.unit || 'punto'} restante (${times})`;
  if (it.st === 'inc' && it.n === 'fill') name = 'aumento';
  return `${name}${loop} ${where}`.trim();
}
function explain(items, tech, fillTimes) {
  const parts = [];
  for (const it of items) {
    if (it.kind === 'op') parts.push(tech === 'knit' ? esKnit(it, fillTimes) : esCro(it, fillTimes));
    else if (it.kind === 'grp') {
      const t = it.times === 'fill' ? fillTimes : it.times;
      const tail = it.times === 'fill' ? (it.reserve != null ? `, hasta que ${it.reserve === 1 ? 'quede 1 punto' : 'queden ' + it.reserve + ' puntos'}` : ' hasta el final') : '';
      parts.push(`repetir ${t} ${t === 1 ? 'vez' : 'veces'}${tail}: [${explain(it.body, tech, fillTimes)}]`);
    }
    else if (it.kind === 'shell') {
      const where = /same/.test(it.tgt) ? 'en el mismo punto' : /mr|ring/.test(it.tgt) ? 'en el anillo mágico' : /sp/.test(it.tgt) ? 'en el siguiente espacio' : 'en el siguiente punto';
      parts.push(`(${explain(it.body, tech, fillTimes).replace(/ en el siguiente punto/g, '')}) ${where}`);
    }
  }
  return parts.join(', ');
}

/* Pasos para el modo tejer: cada instrucción en su línea, repeticiones como bloque */
function stepsOf(items, tech, fillTimes) {
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1); const out = [];
  for (const it of items) {
    if (it.kind === 'op') out.push({ t: cap(tech === 'knit' ? esKnit(it, fillTimes) : esCro(it, fillTimes)) });
    else if (it.kind === 'shell') out.push({ t: cap(explain([it], tech, fillTimes)) });
    else if (it.kind === 'grp') { const n = it.times === 'fill' ? fillTimes : it.times;
      out.push({ rep: n, tail: it.times === 'fill' ? (it.reserve != null ? (it.reserve === 1 ? 'hasta que quede 1 punto' : `hasta que queden ${it.reserve} puntos`) : 'hasta el final') : '', steps: stepsOf(it.body, tech, fillTimes) }); }
  }
  return out;
}

/* ---------- Patrón completo ---------- */
function parsePattern(text, opts) {
  const tech = opts.tech; const lines = text.split(/\n/).map(l => l.trim()).filter(Boolean);
  let start = opts.castOn || 0, startFrom = opts.castOn ? 'campo' : null;
  const rows = []; const defs = {}; const notes = [];
  let ukDetected = /\buk terms\b/i.test(text), usDetected = /\bus terms\b/i.test(text);
  const uk = tech === 'cro' && (opts.terms === 'uk' || (opts.terms === 'auto' && ukDetected));
  for (const raw of lines) {
    let line = raw.replace(/\s+/g, ' ');
    const lab = line.match(/^(rows?|rnds?|rounds?|r)\s*([\d\s,\-–&]+(?:and\s+\d+)?)\s*(\((rs|ws)\))?\s*[:.\-–]\s*(.*)$/i);
    if (!lab) {
      let m;
      if (!rows.length && (m = line.match(/^(?:co|cast on)\s+(\d+)/i)) && tech === 'knit') { if (!opts.castOn) { start = +m[1]; startFrom = 'patrón'; } continue; }
      if (!rows.length && (m = line.match(/^(?:ch|chain)\s+(\d+)\b/i)) && tech === 'cro') { if (!opts.castOn) { start = +m[1]; startFrom = 'patrón'; } continue; }
      if (/^(us|uk) terms/i.test(line) || /^(notes?|abbreviations?|materials?|gauge)\b/i.test(line)) { notes.push(line); continue; }
      if (!rows.length && !/[*,]/.test(line)) { notes.push(line); continue; }
      rows.push({ nums: [rows.length + 1], round: false, side: null, body: line, raw });
      continue;
    }
    const nums = [];
    lab[2].replace(/and/g, ',').replace(/&/g, ',').split(',').forEach(p => {
      const r = p.trim().match(/^(\d+)\s*[-–]\s*(\d+)$/); if (r) { for (let n = +r[1]; n <= +r[2]; n++) nums.push(n); } else if (/^\d+$/.test(p.trim())) nums.push(+p.trim());
    });
    rows.push({ nums, round: /^r(nd|ound)/i.test(lab[1]), side: lab[4] ? lab[4].toUpperCase() : null, body: lab[5], raw });
  }
  // desplegar filas y "rep rows a-b"
  const flat = [];
  for (const r of rows) {
    const rep = r.body.match(/^rep(?:eat)?\s+rows?\s+(\d+)\s*(?:[-–]|and|to)\s*(\d+)/i) || r.body.match(/^rep(?:eat)?\s+(?:rnds?|rounds?)\s+(\d+)\s*(?:[-–]|and|to)\s*(\d+)/i);
    const rep1 = r.body.match(/^rep(?:eat)?\s+(?:row|rnd|round)\s+(\d+)\b/i);
    r.nums.forEach((n, idx) => {
      let body = r.body, src = null;
      if (rep) { const a = +rep[1], b = +rep[2]; const k = a + (idx % (b - a + 1)); src = k; body = defs[k] ? defs[k].body : body; }
      else if (rep1) { src = +rep1[1]; body = defs[src] ? defs[src].body : body; }
      const e = { n, round: r.round, side: r.side, body, src, raw: r.raw };
      defs[n] = e; flat.push(e);
    });
  }
  flat.sort((a, b) => a.n - b.n);
  // evaluar
  let avail = start, prevRS = [];
  const out = [];
  flat.forEach((r, i) => {
    let body = r.body; let count = null; let m;
    const cre = /\(\s*(\d+)\s*(?:sts?|stitches|sc|dc|hdc|puntos|p\.?|st)?\s*\)\s*[.,]?\s*(?:turn\.?)?\s*$|[–—]\s*(\d+)\s*(?:sts?|stitches)\.?\s*$/i;
    if ((m = body.match(cre))) { count = +(m[1] || m[2]); body = body.slice(0, m.index); }
    const norm = tech === 'knit' ? normKnit(body) : normCro(body, uk);
    const items = parseBody(norm.replace(/[.]\s*$/, ''), tech === 'knit' ? knitOp : croOp);
    const ws = tech === 'knit' && !r.round && (r.side ? r.side === 'WS' : r.n % 2 === 0);
    const ctx = { firstRow: i === 0, round: r.round, turnDefault: opts.turnCounts === 'yes', prevRS, ws };
    const res = evalRow(items, avail, tech, ctx);
    if (count != null && !res.errs.length && count !== res.positions) res.errs.push(`El patrón indica ${count} puntos, pero la vuelta produce ${res.positions}.`);
    // glifos vistos por el derecho (dos agujas)
    let rsView = null;
    if (tech === 'knit' && !res.errs.length) {
      const g = res.made.map(x => ws ? (WS_FLIP[x] || x) : x);
      rsView = ws ? g : g.slice().reverse(); // índice 0 = columna izquierda del gráfico
      prevRS = rsView;
    }
    const expl = res.errs.length ? '' : explain(items, tech, res.fillTimes);
    const steps = res.errs.length ? [] : stepsOf(items, tech, res.fillTimes);
    out.push({ ...r, items, ...res, count, ws, rsView, avail, expl, steps });
    if (!res.errs.length) avail = res.positions;
  });
  return { tech, rows: out, start, startFrom, notes, uk, ukDetected, usDetected, round: out.length > 0 && out.every(r => r.round) };
}

if (typeof module !== 'undefined') module.exports = { parsePattern };
