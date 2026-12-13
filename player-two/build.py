"""Build Player Two into single files in dist/.

dist/index.html  the game as designed: choices as buttons.
dist/typing.html the typing experiment: the player types what she does, and src/parser.js picks the matching choice.

The engine and its data are plain CommonJS modules so the tests run them in Node.
This script wraps them in a tiny module loader for the browser, then inlines the art and UI scripts.
"""
from pathlib import Path
import json, posixpath

root = Path(__file__).parent
src = root / 'src'


def bundle(typing):
    skip = ('ui.js', 'art.js', 'art3d.js') if typing else ('ui.js', 'art.js', 'art3d.js', 'parser.js')
    modules = [p for p in sorted(src.rglob('*.js')) if p.name not in skip]
    parts = ['var P2 = (function () {', 'var defs = {}, cache = {};',
             'function resolve(from, to) { return posixpath(from, to); }',
             'function posixpath(from, to) { var base = from.split("/").slice(0, -1), segs = to.split("/");',
             '  segs.forEach(function (s) { if (s === "..") base.pop(); else if (s !== ".") base.push(s); }); return base.join("/"); }',
             'function load(name) { if (cache[name]) return cache[name].exports; var m = cache[name] = { exports: {} };',
             '  defs[name](m, m.exports, function (p) { return load(resolve(name, p)); }); return m.exports; }']
    for p in modules:
        name = posixpath.join('src', p.relative_to(src).as_posix())
        parts.append('defs[%s] = function (module, exports, require) {\n%s\n};' % (json.dumps(name), p.read_text()))
    parts.append('return { Game: load("src/engine.js")%s };' % (', Parser: load("src/parser.js")' if typing else ''))
    parts.append('})();')
    if typing:
        parts.append('window.P2_TYPING = true;')
    return '\n'.join(parts), len(modules)


CSS3D = '''
.worldwrap { position: relative; border: 1px solid #777686; background: #0f2328; }
.worldwrap[hidden], canvas[hidden] { display: none; }
canvas.world { display: block; width: 100%; aspect-ratio: auto; image-rendering: auto; border: 0; background: #0f2328; touch-action: manipulation; }
.worldwrap .tip { position: absolute; pointer-events: none; max-width: 220px; padding: 5px 9px; background: #ece2c8; color: #2a2430; font: 600 13px/1.3 system-ui, sans-serif; box-shadow: 2px 2px 0 rgba(0,0,0,.4); }
.worldwrap .tip[hidden] { display: none; }
.hint3d { margin: 6px 0 0; font: 13px/1.4 system-ui, sans-serif; color: #b9b0a4; }
'''

(root / 'dist').mkdir(exist_ok=True)
for out, typing in (('index.html', False), ('typing.html', True), ('3d.html', False)):
    b, n = bundle(typing)
    t = (src / 'template.html').read_text()
    if out == '3d.html':
        t = t.replace('<title>Player Two · Friday to Monday</title>', '<title>Player Two 3D test</title>\n'
                      '<meta name="claude:search" content="A short narrative game with its ground floor drawn as a lamplit 3D dollhouse, front walls cut away. You click objects and doorways or use the buttons to empty a quiet house over a weekend; the handheld game inside it stays pixel art.">')
        t = t.replace('</style>', CSS3D + '</style>')
        t = t.replace('<div id="status" hidden></div>', '<p class="hint3d" id="hint3d">In the house, click a glowing object or another room to act. The buttons below do the same.</p>\n  <div id="status" hidden></div>')
        art = (root / 'vendor' / 'three-0.149.0.min.js').read_text() + '\n' + (src / 'art.js').read_text() + '\n' + (src / 'art3d.js').read_text()
        t = t.replace('/*MODULES*/', b).replace('/*ART*/', art).replace('/*UI*/', (src / 'ui.js').read_text())
        (root / 'dist' / out).write_text(t)
        print('wrote dist/%s,' % out, len(t), 'bytes,', n, 'modules')
        continue
    if typing:
        t = t.replace('<title>Player Two · Friday to Monday</title>', '<title>Player Two typing test</title>\n'
                      '<meta name="claude:search" content="A short narrative game played by typing. You type what she does in a quiet house and on an old handheld, and the game matches it to what is possible. Pixel scenes, a dark page, and a command line, like a classic text adventure.">')
    t = t.replace('/*MODULES*/', b).replace('/*ART*/', (src / 'art.js').read_text()).replace('/*UI*/', (src / 'ui.js').read_text())
    (root / 'dist' / out).write_text(t)
    print('wrote dist/%s,' % out, len(t), 'bytes,', n, 'modules')
