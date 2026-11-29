"""Une src/ en un único index.html (la app funciona como un solo archivo)."""
from pathlib import Path
root = Path(__file__).parent; src = root / 'src'
engine = (src / 'engine.js').read_text().replace("if (typeof module !== 'undefined') module.exports = { parsePattern };", "")
html = (src / 'ui.html').read_text().replace('/*__ENGINE__*/', engine).replace('/*__APP__*/', (src / 'app.js').read_text()).replace('/*__VISION__*/', (src / 'vision.js').read_text())
(root / 'index.html').write_text(html)
print('index.html', len(html), 'bytes')
