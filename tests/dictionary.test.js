// node tests/dictionary.test.js — comprueba que todos los patrones del diccionario cuadran sus conteos
const fs = require('fs'), path = require('path');
const { parsePattern } = require('../src/engine.js');
const src = fs.readFileSync(path.join(__dirname, '../src/app.js'), 'utf8');
const DICT = eval(src.match(/const DICT = (\[[\s\S]*?\n\]);/)[1]);
let bad = 0;
for (const e of DICT) {
  const r = parsePattern(e.pat, { tech: e.tech, terms: 'auto', turnCounts: 'no' });
  const errs = r.rows.filter(x => x.errs.length || x.warns.length);
  if (errs.length) { bad++; console.log('✗', e.id, errs.map(x => x.n + ': ' + x.errs.concat(x.warns).join(' | ')).join('; ')); }
  else console.log('✓', e.id, r.rows.map(x => x.positions).join(','));
}
console.log(`${DICT.length - bad}/${DICT.length} correctos`); process.exit(bad ? 1 : 0);
