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
for o, tex in objs:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.25, island_margin=.004); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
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
bpy.context.view_layer.objects.active = objs[0][0]; bpy.ops.object.join(); o = bpy.context.object; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.003, rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
m = o.data; n = len(m.polygons); T = np.zeros(n*3, np.int32); m.polygons.foreach_get('vertices', T); uv = np.zeros(n*6, np.float32); m.uv_layers.active.data.foreach_get('uv', uv); P = np.zeros(n, np.int32); m.attributes['part'].data.foreach_get('value', P); V = np.zeros(len(m.vertices)*3, np.float32); m.vertices.foreach_get('co', V); W = np.zeros((len(m.vertices), len(z['names'])), np.float32); gi = {g.index: list(z['names']).index(g.name) for g in o.vertex_groups}
for v in m.vertices:
    for g in v.groups: W[v.index, gi[g.group]] = g.weight
np.savez_compressed(f'mesh_{who}.npz', V=V.reshape(-1, 3), T=T.reshape(-1, 3), uv=uv.reshape(-1, 3, 2), part=P, W=W, **{k: z[k] for k in ('parts', 'names', 'heads', 'tails', 'parents')}); print(who, 'triangles', n, 'uv', uv.min(), uv.max())
