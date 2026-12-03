"""Build Player Two's Friday slice into one file: dist/index.html.

The engine and its data are plain CommonJS modules so the tests run them in Node.
This script wraps them in a tiny module loader for the browser, then inlines the art and UI scripts.
"""
from pathlib import Path
import json, posixpath

root = Path(__file__).parent
src = root / 'src'
modules = [p for p in sorted(src.rglob('*.js')) if p.name not in ('ui.js', 'art.js')]

parts = ['var P2 = (function () {', 'var defs = {}, cache = {};',
         'function resolve(from, to) { return posixpath(from, to); }',
         'function posixpath(from, to) { var base = from.split("/").slice(0, -1), segs = to.split("/");',
         '  segs.forEach(function (s) { if (s === "..") base.pop(); else if (s !== ".") base.push(s); }); return base.join("/"); }',
         'function load(name) { if (cache[name]) return cache[name].exports; var m = cache[name] = { exports: {} };',
         '  defs[name](m, m.exports, function (p) { return load(resolve(name, p)); }); return m.exports; }']
for p in modules:
    name = posixpath.join('src', p.relative_to(src).as_posix())
    parts.append('defs[%s] = function (module, exports, require) {\n%s\n};' % (json.dumps(name), p.read_text()))
parts.append('return { Game: load("src/engine.js") };')
parts.append('})();')
bundle = '\n'.join(parts)

t = (src / 'template.html').read_text()
t = t.replace('/*MODULES*/', bundle).replace('/*ART*/', (src / 'art.js').read_text()).replace('/*UI*/', (src / 'ui.js').read_text())
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'index.html').write_text(t)
print('wrote dist/index.html,', len(t), 'bytes,', len(modules), 'modules')
