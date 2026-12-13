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
    skip = ('ui.js', 'art.js') if typing else ('ui.js', 'art.js', 'parser.js')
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


(root / 'dist').mkdir(exist_ok=True)
for out, typing in (('index.html', False), ('typing.html', True)):
    b, n = bundle(typing)
    t = (src / 'template.html').read_text()
    if typing:
        t = t.replace('<title>Player Two · Friday to Monday</title>', '<title>Player Two typing test</title>\n'
                      '<meta name="claude:search" content="A short narrative game played by typing. You type what she does in a quiet house and on an old handheld, and the game matches it to what is possible. Pixel scenes, a dark page, and a command line, like a classic text adventure.">')
    t = t.replace('/*MODULES*/', b).replace('/*ART*/', (src / 'art.js').read_text()).replace('/*UI*/', (src / 'ui.js').read_text())
    (root / 'dist' / out).write_text(t)
    print('wrote dist/%s,' % out, len(t), 'bytes,', n, 'modules')
