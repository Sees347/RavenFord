from pathlib import Path
import sys
D=Path(__file__).resolve().parent
dest=Path(sys.argv[1]) if len(sys.argv)>1 else D
def read(f):return (D/f).read_text('utf-8-sig')
js=read('base.js').replace('/*MODULES*/','\n'.join(read(f+'.js') for f in ['campaign','player','overlay']))
html=read('shell.html').replace('<!--GAME-SOURCE-->',js)
(dest/'RavenFord_v3.2.html').write_bytes(html.encode('utf8'))
print('RavenFord_v3.2.html',len(html))
