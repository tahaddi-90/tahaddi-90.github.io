"""Adds a few moves to the finished move files without making the others again: moves_add.py www/athlete/<who>-mv.bin <file with the new moves>
The new moves come from capture_all.py (only the wanted names) and moves.py, run in a copy of tools3d/avatars and www/athlete, because moves.py writes over the whole file."""
import json, struct, sys
def rd(p):
    b = open(p, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; return json.loads(b[4:4+n]), b[4+n:]
(H, B), (h, b) = rd(sys.argv[1]), rd(sys.argv[2]); assert H['bones'] == h['bones'] and H['s'] == h['s']
for k, (o, *r) in h['m'].items():
    assert k not in H['m'], k+' is there already'
    H['m'][k] = [o+len(B), *r]
    H['al'].pop(k, None)
q = json.dumps(H, separators=(',', ':')).encode(); q += b' '*(-len(q) % 4); open(sys.argv[1], 'wb').write(struct.pack('<I', len(q))+q+B+b); print(sys.argv[1], len(H['m']), 'moves')
