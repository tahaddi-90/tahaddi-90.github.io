"""Blender step 1 (bpy): reduces the parts, unwraps them, writes one mesh. blender -b -P prep.py -- female"""
import bpy, sys, numpy as np
who = sys.argv[-1]; z = np.load(f'shapes_{who}.npz'); bpy.ops.wm.read_factory_settings(use_empty=True); objs = []
for n in z['parts']:
    V, F, W = z[n+'_V'], z[n+'_F'], z[n+'_W']; sub, tex, tris, thick = z[n+'_opt']; m = bpy.data.meshes.new(n); m.from_pydata(V.tolist(), [], [([int(a) for a in dict.fromkeys(f.tolist())]) for f in F]); m.validate(); o = bpy.data.objects.new(n, m); bpy.context.collection.objects.link(o)
    for i, k in enumerate(z['names']):
        w = W[:, i]; g = o.vertex_groups.new(name=str(k))
        for j in np.flatnonzero(w > .004): g.add([int(j)], float(w[j]), 'REPLACE')
    bpy.context.view_layer.objects.active = o
    if sub: q = o.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1; bpy.ops.object.modifier_apply(modifier='s')
    if tris: q = o.modifiers.new('d', 'DECIMATE'); q.ratio = min(1, tris/max(1, sum(len(p.vertices)-2 for p in m.polygons))); q.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    q = o.modifiers.new('t', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='t')
    if thick: q = o.modifiers.new('k', 'SOLIDIFY'); q.thickness = thick; q.offset = -1; q.use_rim_only = True; bpy.ops.object.modifier_apply(modifier='k'); q = o.modifiers.new('t', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='t')
    a = o.data.attributes.new('part', 'INT', 'FACE'); a.data.foreach_set('value', [list(z['parts']).index(n)]*len(o.data.polygons)); objs.append((o, tex))
def charts(o):
    """Cuts the surface like a tailor: front and back of trunk, arms, legs, hands and head. Large flat pieces keep the picture sharp."""
    m = o.data; n = len(m.polygons); T = np.zeros(n*3, np.int32); m.polygons.foreach_get('vertices', T); T = T.reshape(-1, 3); V = np.zeros(len(m.vertices)*3, np.float32); m.vertices.foreach_get('co', V); V = V.reshape(-1, 3)
    names_ = [str(k)[10:] for k in z['names']]; gi = {g.index: names_.index(g.name[10:]) for g in o.vertex_groups}; H = dict(zip(names_, z['heads'])); W = np.zeros((len(V), len(names_)), np.float32)
    for v in m.vertices:
        for g in v.groups: W[v.index, gi[g.group]] = g.weight
    grp = lambda k: 0 if k in ('Head', 'HeadTop_End', 'Neck') else {'L': 10, 'R': 20}[k[0]]+(1 if 'Hand' in k else 2 if 'Arm' in k else 3 if 'Foot' in k or 'Toe' in k else 4) if k[0] in 'LR' and 'Shoulder' not in k else 1
    G = np.array([grp(k) for k in names_]); U = np.unique(G); g = U[np.stack([W[:, G == u].sum(1) for u in U], 1)[T].sum(1).argmax(1)]
    fn = np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]); area = np.linalg.norm(fn, axis=1)/2; E = {}
    for t in range(n):
        for a in range(3): E.setdefault((min(T[t, a], T[t, a-1]), max(T[t, a], T[t, a-1])), []).append(t)
    A = np.array([q for q in E.values() if len(q) == 2]); q = fn.copy()
    for _ in range(12): r = q.copy(); np.add.at(r, A[:, 0], q[A[:, 1]]); np.add.at(r, A[:, 1], q[A[:, 0]]); q = r/2
    q /= np.linalg.norm(q, axis=1, keepdims=True)+1e-20; D = np.tile([0, -1., 0], (n, 1))
    for s, b in (('Left', 11), ('Right', 21)):
        k = g == b
        if k.any(): c = np.cross(H[s+'HandMiddle1']-H[s+'Hand'], H[s+'HandPinky1']-H[s+'HandIndex1']); D[k] = c/np.linalg.norm(c)
    ft = np.isin(g, (13, 23)); D[ft] = (0, 0, 1); lab = g*4+((q*D).sum(1) > (-.15 if o.name.startswith('face') else 0))
    for _ in range(6):       # smooth borders
        vote = np.zeros((n, 0)); L = np.unique(lab); c = np.zeros((n, len(L)), np.float32); ix = np.searchsorted(L, lab); c[np.arange(n), ix] += 1.1; np.add.at(c, (A[:, 0], ix[A[:, 1]]), 1); np.add.at(c, (A[:, 1], ix[A[:, 0]]), 1); lab = L[c.argmax(1)]
    for _ in range(60):      # small scraps go to their largest neighbour
        par = np.arange(n)
        def fd(i):
            while par[i] != i: par[i] = par[par[i]]; i = par[i]
            return i
        for a, b in A[lab[A[:, 0]] == lab[A[:, 1]]]: par[fd(a)] = fd(b)
        R = np.array([fd(i) for i in range(n)]); ar = np.bincount(R, area, n); cross = A[R[A[:, 0]] != R[A[:, 1]]]; nb = {}
        for a, b in cross: a, b = R[a], R[b]; nb.setdefault(a, {}); nb.setdefault(b, {}); nb[a][b] = nb[a].get(b, 0)+1; nb[b][a] = nb[b].get(a, 0)+1
        big = area.sum()*.006; done = set(); ch = 0
        for r in sorted(nb, key=lambda r: ar[r]):
            if ar[r] < min(big, .004) and r not in done: t = max(nb[r], key=nb[r].get); lab[R == r] = lab[t]; done |= {r, t}; ch += 1
        if not ch: break
    sm = np.zeros(len(m.edges), bool); ek = np.zeros(len(m.edges)*2, np.int32); m.edges.foreach_get('vertices', ek)
    for i, (a, b) in enumerate(ek.reshape(-1, 2)): t = E.get((min(a, b), max(a, b)), []); sm[i] = len(t) == 2 and R[t[0]] != R[t[1]]
    m.edges.foreach_set('use_seam', sm); print('  pieces', o.name, len(np.unique(R)), 'triangles', n)
def folded(o):
    uv = np.zeros(len(o.data.loops)*2, np.float32); o.data.uv_layers.active.data.foreach_get('uv', uv); N = 2048; g = np.zeros((N, N), np.int32); T = uv.reshape(-1, 3, 2)*N; bad = 0
    for p in T:
        x0, y0 = np.floor(p.min(0)).astype(int); x1, y1 = np.ceil(p.max(0)).astype(int)+1; a, q, c = p; d = (q[0]-a[0])*(c[1]-a[1])-(q[1]-a[1])*(c[0]-a[0])
        if abs(d) < 1e-9: continue
        X, Y = np.meshgrid(np.arange(x0, x1)+.5, np.arange(y0, y1)+.5); u = ((X-a[0])*(c[1]-a[1])-(Y-a[1])*(c[0]-a[0]))/d; v = ((q[0]-a[0])*(Y-a[1])-(q[1]-a[1])*(X-a[0]))/d; k = (u > .05) & (v > .05) & (u+v < .95); np.add.at(g, (np.clip(Y[k].astype(int), 0, N-1), np.clip(X[k].astype(int), 0, N-1)), 1)
    print('  picture used', round((g > 0).mean(), 2), 'folded over', round((g > 1).sum()/max(1, (g > 0).sum()), 4))
for o, tex in objs:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; (o.data.uv_layers.active or o.data.uv_layers.new(name='UV')); charts(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.unwrap(method='CONFORMAL', margin=.002); bpy.ops.uv.minimize_stretch(iterations=40); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    # every part at the same texel density, times its own importance
    uv = o.data.uv_layers.active.data; a = np.zeros(len(uv)*2, np.float32); uv.foreach_get('uv', a); a = a.reshape(-1, 3, 2); d = a[:, 1:]-a[:, :1]; au = abs(d[:, 0, 0]*d[:, 1, 1]-d[:, 0, 1]*d[:, 1, 0]).sum()/2; av = sum(p.area for p in o.data.polygons); a *= np.sqrt(av/au)*tex
    if who == 'male' and o.name.startswith('body'):          # the head gets more of the picture
        nv = np.zeros(len(uv), np.int32); o.data.loops.foreach_get('vertex_index', nv); key = {}; par = list(range(len(a)))
        def fd(i):
            while par[i] != i: par[i] = par[par[i]]; i = par[i]
            return i
        for i in range(len(a)):
            for j in range(3): k = (int(nv[i*3+j]), round(float(a[i, j, 0]), 5), round(float(a[i, j, 1]), 5)); r = key.setdefault(k, i); par[fd(i)] = fd(r)
        R = np.array([fd(i) for i in range(len(a))]); zc = np.array([p.center.z for p in o.data.polygons]); xc = np.array([abs(p.center.x) for p in o.data.polygons])
        for r in np.unique(R):
            k = R == r
            if np.mean((zc[k] > 1.52) & (xc[k] < .14)) > .6: a[k] *= 1.7
    uv.foreach_set('uv', a.ravel())
bpy.ops.object.select_all(action='DESELECT')
for o, _ in objs: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0][0]; bpy.ops.object.join(); o = bpy.context.object; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.003, rotate=True, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT'); folded(o)
m = o.data; n = len(m.polygons); T = np.zeros(n*3, np.int32); m.polygons.foreach_get('vertices', T); uv = np.zeros(n*6, np.float32); m.uv_layers.active.data.foreach_get('uv', uv); P = np.zeros(n, np.int32); m.attributes['part'].data.foreach_get('value', P); V = np.zeros(len(m.vertices)*3, np.float32); m.vertices.foreach_get('co', V); W = np.zeros((len(m.vertices), len(z['names'])), np.float32); gi = {g.index: list(z['names']).index(g.name) for g in o.vertex_groups}
for v in m.vertices:
    for g in v.groups: W[v.index, gi[g.group]] = g.weight
np.savez_compressed(f'mesh_{who}.npz', V=V.reshape(-1, 3), T=T.reshape(-1, 3), uv=uv.reshape(-1, 3, 2), part=P, W=W, **{k: z[k] for k in ('parts', 'names', 'heads', 'tails', 'parents')}); print(who, 'triangles', n, 'uv', uv.min(), uv.max())
