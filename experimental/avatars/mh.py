"""MakeHuman base mesh (CC0) -> posed body with a Mixamo skeleton, numpy only.
Axes: x = the character's left, y = back (the face looks to -y), z = up, metres. Same as Blender."""
import numpy as np, gzip, json, os
MH = os.environ.get('MPFB', '/tmp/mh/x_mpfb2/src/mpfb/data')
OBJ = os.environ.get('MHOBJ', '/tmp/mh/x_makehuman/makehuman/data/3dobjs/base.obj')
B = 'mixamorig:'

def load():
    v, vt, f, ft, g, cube = [], [], [], [], [], {}
    c = ''
    for l in open(OBJ):
        t = l.split()
        if not t: continue
        if t[0] == 'v': v.append([float(x) for x in t[1:4]])
        elif t[0] == 'vt': vt.append([float(x) for x in t[1:3]])
        elif t[0] == 'g': c = t[1]
        elif t[0] == 'f':
            q = [p.split('/') for p in t[1:]]; i = [int(p[0]) - 1 for p in q]
            if c.startswith('joint'): cube.setdefault(c, set()).update(i); continue
            i = (i + [i[-1]])[:4]; j = [int(p[1]) - 1 for p in q]; j = (j + [j[-1]])[:4]
            f.append(i); ft.append(j); g.append(c)
    return np.array(v), np.array(vt), np.array(f), np.array(ft), np.array(g), {k: sorted(s) for k, s in cube.items()}

def target(n, name):
    d = np.zeros((n, 3))
    for l in gzip.open(f'{MH}/targets/{name}.target.gz', 'rt'):
        t = l.split()
        if t and t[0][0] != '#': d[int(t[0])] = [float(x) for x in t[1:4]]
    return d

def body(targets):
    """vertices with the shapes added, in metres; bones as head/tail; weights"""
    v, vt, f, ft, g, cube = load()
    v = v + sum(target(len(v), k) * w for k, w in targets.items())
    V = np.c_[v[:, 0], -v[:, 2], v[:, 1]] * .1
    rig = json.load(open(f'{MH}/rigs/standard/rig.mixamo.json'))['bones']
    def pt(d):
        if d['strategy'] == 'CUBE': return V[cube[d['cube_name']]].mean(0)
        if d['strategy'] == 'MEAN': return V[d['vertex_indices']].mean(0)
        return V[d['vertex_index']]
    bones = {k: dict(head=pt(b['head']), tail=pt(b['tail']), parent=b['parent']) for k, b in rig.items()}
    names = order(bones); W = np.zeros((len(V), len(names)))
    for k, L in json.load(open(f'{MH}/rigs/standard/weights.mixamo.json'))['weights'].items():
        if k in names:
            a = np.array(L); W[a[:, 0].astype(int), names.index(k)] = a[:, 1]
    s = W.sum(1, keepdims=True); W = np.where(s > 0, W / np.maximum(s, 1e-9), 0)
    return dict(V=V, vt=vt, F=f, FT=ft, G=g, bones=bones, names=names, W=W)

def order(b):
    o = []
    def go(p):
        for k in b:
            if (b[k]['parent'] or '') == p: o.append(k); go(k)
    go(''); return o

def rot(a, b):
    """rotation that turns direction a into b"""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def axis(u, t):
    u = np.array(u, float) / np.linalg.norm(u); K = np.array([[0, -u[2], u[1]], [u[2], 0, -u[0]], [-u[1], u[0], 0]]); return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K

def pose(M, R, V=None, W=None):
    """R: {bone: rotation in world axes, applied on top of its parent's}. Returns vertices and moved bones (the new rest pose)"""
    G, O = {}, {}; b = M['bones']; nb = {}
    for k in M['names']:
        p = b[k]['parent']; Gp = G.get(p, np.eye(3))
        O[k] = b[k]['head'] if not p else O[p] + Gp @ (b[k]['head'] - b[p]['head'])
        G[k] = Gp @ R.get(k, np.eye(3)); nb[k] = dict(head=O[k], tail=O[k] + G[k] @ (b[k]['tail'] - b[k]['head']), parent=p)
    V = M['V'] if V is None else V; W = M['W'] if W is None else W; Y = np.zeros_like(V)
    for i, k in enumerate(M['names']):
        w = W[:, i:i + 1]
        if w.any(): Y += w * ((V - b[k]['head']) @ G[k].T + O[k])
    Y[W.sum(1) == 0] = V[W.sum(1) == 0]
    return Y, nb
