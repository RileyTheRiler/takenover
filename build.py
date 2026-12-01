"""Inline src/engine.js and src/ui.js into src/template.html, writing dist/index.html."""
from pathlib import Path
root = Path(__file__).parent
t = (root / 'src/template.html').read_text()
t = t.replace('/*ENGINE*/', (root / 'src/engine.js').read_text()).replace('/*UI*/', (root / 'src/ui.js').read_text())
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist/index.html').write_text(t)
print('wrote dist/index.html,', len(t), 'bytes')
