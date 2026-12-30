"""Blender step 2 (bpy): mesh + Mixamo skeleton + actions -> .blend and compressed .glb.  blender -b -P build.py -- female"""
import os
if os.getenv('TAHADDI_LEGACY_I3')!='1':
    raise SystemExit('Legacy iteration 3 only. For current assets run fit4/rebuild.py in a checkout with d5d1a25.')
import bpy, sys, os, numpy as np
from mathutils import Matrix, Vector
who = sys.argv[-1]; z = np.load(f'mesh_{who}.npz'); mo = np.load(f'motion_{who}.npz'); names = [str(n) for n in z['names']]; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.fps = 20; C = sc.collection; os.makedirs('out', exist_ok=True)
ar = bpy.data.armatures.new('Armature'); A = bpy.data.objects.new(who, ar); C.objects.link(A); bpy.context.view_layer.objects.active = A; bpy.ops.object.mode_set(mode='EDIT')
for n, h, t, p in zip(names, z['heads'], z['tails'], z['parents']):
    b = ar.edit_bones.new(n); b.head = h; b.tail = t if np.linalg.norm(t-h) > .004 else h+np.array([0, 0, .02]); b.parent = ar.edit_bones[str(p)] if p else None; b.align_roll(Vector((0, -1, 0)) if abs(b.vector.normalized().y) < .8 else Vector((0, 0, 1)))
bpy.ops.object.mode_set(mode='OBJECT')
def strong(V, T):       # the man: fuller shoulders, upper arms, chest and calves (centre, reach along x y z in metres, height in metres)
    nn = np.zeros_like(V); w = np.unique(V.round(5), axis=0, return_inverse=True)[1].ravel(); fn = np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]); ns = np.zeros((w.max()+1, 3)); [np.add.at(ns, w[T[:, j]], fn) for j in range(3)]; nn = (ns/(np.linalg.norm(ns, axis=1, keepdims=True)+1e-12))[w]
    hd = {str(n)[10:]: h for n, h in zip(z['names'], z['heads'])}; skin = np.zeros(len(V), bool); skin[T[z['part'] == [str(k) for k in z['parts']].index('body')].ravel()] = True; add = np.zeros(len(V))
    for s in ('Left', 'Right'):
        a, e, k, f = (np.array(hd[s+n], float) for n in ('Arm', 'ForeArm', 'Leg', 'Foot')); out = np.array([np.sign(a[0]), 0, 0])
        for c, r, h in ((a+(e-a)*.16+out*.045, .075, .015), (a+(e-a)*.62, .065, .005), (np.array([a[0]*.52, a[1]-.10, a[2]-.115]), .075, .007), (k+(f-k)*.27+np.array([0, .045, 0]), .07, .004)): add += h*np.exp(-(((V-c)/r)**2).sum(1))
    return V+nn*(add*skin)[:, None]
VS = z['V2'] if 'V2' in z.files else strong(z['V'].astype(float), z['T']) if who == 'male' else z['V']
m = bpy.data.meshes.new(who+'_body'); m.from_pydata(VS.tolist(), [], z['T'].tolist()); l = m.uv_layers.new(name='UV'); l.data.foreach_set('uv', z['uv'].ravel()); mid = np.load(f'mus_{who}.npz')['id'] if os.path.exists(f'mus_{who}.npz') else np.full(len(z['V']), 127); l2 = m.uv_layers.new(name='muscle'); l2.data.foreach_set('uv', np.stack([(mid[z['T'].ravel()]+.5)/128, np.full(z['T'].size, .5)], 1).ravel()); m.uv_layers.active_index = 0; m.uv_layers['UV'].active_render = True; m.polygons.foreach_set('use_smooth', [True]*len(m.polygons)); o = bpy.data.objects.new(who+'_body', m); C.objects.link(o); o.parent = A
for i, n in enumerate(names):
    g = o.vertex_groups.new(name=n); w = z['W'][:, i]
    for j in np.flatnonzero(w > .01): g.add([int(j)], float(w[j]), 'REPLACE')
q = o.modifiers.new('Armature', 'ARMATURE'); q.object = A
t = bpy.data.materials.new(who); t.use_nodes = True; N = t.node_tree; b = N.nodes['Principled BSDF']; i = N.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(f'skin2_{who}.png')); N.links.new(i.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .78; rn = N.nodes.new('ShaderNodeTexImage'); rn.image = bpy.data.images.load(os.path.abspath(f'rough_{who}.png')); rn.image.colorspace_settings.name = 'Non-Color'; sp_ = N.nodes.new('ShaderNodeSeparateColor'); N.links.new(rn.outputs[0], sp_.inputs[0]); N.links.new(sp_.outputs['Green'], b.inputs['Roughness']); b.inputs['Metallic'].default_value = 0; b.inputs['Specular IOR Level'].default_value = .3; t.use_backface_culling = False; m.materials.append(t)
rest = {b.name: b.matrix_local.copy() for b in ar.bones}; A.animation_data_create(); PB = A.pose.bones
for p in PB: p.rotation_mode = 'QUATERNION'
for cl in mo['clips']:
    cl = str(cl); R, H = mo[cl+'_R'], mo[cl+'_H']; act = bpy.data.actions.new(cl); act.use_fake_user = True; A.animation_data.action = act; n = len(R)
    for f in range(n):
        W = {}
        for j, k in enumerate(names):
            p = ar.bones[k].parent; r = rest[k]; g = Matrix(R[f, j].tolist()).to_4x4(); hd = Vector(H[f]) if p is None else W[p.name]@(rest[p.name].inverted()@r.translation); M = g@r.to_3x3().to_4x4(); M.translation = hd; W[k] = M
            loc = r if p is None else rest[p.name].inverted()@r; bs = loc.inverted()@(M if p is None else W[p.name].inverted()@M); pb = PB[k]; u = bs.to_quaternion(); 
            if f and u.dot(pb.rotation_quaternion) < 0: u.negate()
            pb.rotation_quaternion = u; still = 'Hand' in k and k[-1].isdigit()
            if not still or f in (0, n//2, n-1): pb.keyframe_insert('rotation_quaternion', frame=f)
            if p is None: pb.location = bs.translation; pb.keyframe_insert('location', frame=f)
A.animation_data.action = bpy.data.actions['idle']; sc.frame_end = 40
bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(f'out/{who}.blend'), compress=True)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(f'out/{who}.glb'), export_format='GLB', export_animation_mode='ACTIONS', export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6, export_image_format='WEBP', export_image_quality=86, export_optimize_animation_size=True, export_yup=True, export_skins=True, export_def_bones=False, export_force_sampling=True)
print(who, 'glb MB', round(os.path.getsize(f'out/{who}.glb')/1e6, 2), 'triangles', len(m.polygons), 'actions', len(bpy.data.actions))
