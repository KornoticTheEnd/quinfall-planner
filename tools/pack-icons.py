"""Packs the icon PNGs into data/icons.js: python3 -I tools/pack-icons.py <quinfall-data folder>"""
import base64, glob, io, json, os, sys
from PIL import Image
out = {}
for f in sorted(glob.glob(os.path.join(sys.argv[1], 'icons', '*.png'))):
    b = io.BytesIO(); Image.open(f).convert('RGBA').save(b, 'WEBP', quality=88)
    out['icons/' + os.path.basename(f)] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
here = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'icons.js')
open(here, 'w').write('window.QUINFALL_DATA.icons = ' + json.dumps(out, indent=0) + ';\n')
print(len(out), 'icons', os.path.getsize(here) // 1024, 'KB')
