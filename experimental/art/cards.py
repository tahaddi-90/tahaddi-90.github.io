# Pictures of the home cards that are not an exercise: nutrition, measurements, analysis. Rendered in Blender (Cycles).
# python cards.py food|body-m|body-f|stats OUT.png AVOCADO.glb ATHLETE.glb [samples]
# avocado: Khronos glTF-Sample-Assets, CC0. Athlete: www/athlete/*.glb with the Draco packing taken off. All the rest is modelled here.
import bpy,sys,math,random
from mathutils import Vector as V,noise
what,out,avo,ath=sys.argv[1:5];spp=int(sys.argv[5]) if len(sys.argv)>5 else 96
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;C=bpy.context;D=bpy.data;random.seed(4)
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=spp;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=640;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
W=D.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.02,.024,.032,1);W.node_tree.nodes['Background'].inputs[1].default_value=1 if what[:4]!='body' else .35
def mat(n,c,r=.5,m=0,e=0,sss=0,tr=0,coat=0,ior=1.45):
    a=D.materials.new(n);a.use_nodes=True;b=a.node_tree.nodes['Principled BSDF'];I=b.inputs;I['Base Color'].default_value=(*c,1);I['Roughness'].default_value=r;I['Metallic'].default_value=m;I['Transmission Weight'].default_value=tr;I['Coat Weight'].default_value=coat;I['IOR'].default_value=ior
    if e:I['Emission Color'].default_value=(*c,1);I['Emission Strength'].default_value=e
    if sss:I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.4,.15,.08);I['Subsurface Scale'].default_value=.05
    return a
def bump(a,scale,st,col=None):      # grain, and a second colour in patches
    t=a.node_tree;b=t.nodes['Principled BSDF'];n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=6;u=t.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=st;u.inputs['Distance'].default_value=.02;o=t.nodes.new('ShaderNodeTexCoord');t.links.new(o.outputs['Object'],n.inputs['Vector']);t.links.new(n.outputs['Fac'],u.inputs['Height']);t.links.new(u.outputs['Normal'],b.inputs['Normal'])
    if col:
        r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.38;r.color_ramp.elements[1].position=.64;r.color_ramp.elements[0].color=b.inputs['Base Color'].default_value;r.color_ramp.elements[1].color=(*col,1);t.links.new(n.outputs['Fac'],r.inputs[0]);t.links.new(r.outputs[0],b.inputs['Base Color'])
    return a
def obj(n,vs,fs,m,smooth=True,sub=0):
    me=D.meshes.new(n);me.from_pydata(vs,[],fs);me.update();o=D.objects.new(n,me);S.collection.objects.link(o);me.materials.append(m)
    for p in me.polygons:p.use_smooth=smooth
    if sub:k=o.modifiers.new('s','SUBSURF');k.levels=k.render_levels=sub
    return o
def lathe(n,pr,m,seg=72,wob=None,sub=0):      # a profile turned round z
    vs=[];fs=[]
    for i in range(seg):
        a=2*math.pi*i/seg
        for r,z in pr:
            q=wob(a,r,z) if wob else 1;vs.append((r*q*math.cos(a),r*q*math.sin(a),z))
    k=len(pr)
    for i in range(seg):
        for j in range(k-1):a=i*k+j;b=((i+1)%seg)*k+j;fs.append((a,b,b+1,a+1))
    o=obj(n,vs,fs,m,True,sub);C.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=1e-5);bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');return o
def light(p,to,size,w,c=(1,1,1)):
    l=D.lights.new('l','AREA');l.size=size;l.energy=w;l.color=c;o=D.objects.new('l',l);S.collection.objects.link(o);o.location=p;o.rotation_euler=(V(to)-V(p)).to_track_quat('-Z','Y').to_euler();return o
def cam(p,to,lens,f=None,ap=4):
    c=D.cameras.new('c');c.lens=lens;o=D.objects.new('c',c);S.collection.objects.link(o);o.location=p;o.rotation_euler=(V(to)-V(p)).to_track_quat('-Z','Y').to_euler();S.camera=o
    if f:c.dof.use_dof=True;c.dof.focus_distance=(V(f)-V(p)).length;c.dof.aperture_fstop=ap
def put(o,p,rot=(0,0,0),s=1):o.location=p;o.rotation_euler=[math.radians(x) for x in rot];o.scale=(s,)*3 if not isinstance(s,tuple) else s;return o
def cop(o,*a):n=o.copy();S.collection.objects.link(n);return put(n,*a)
def ring(r,z=0,t=.004,e=9):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=160,minor_segments=10,location=(0,0,z));C.object.data.materials.append(mat('ring',(.12,.5,1),.4,e=e));return C.object
def floor(c=(.012,.014,.02),r=.32):bpy.ops.mesh.primitive_plane_add(size=40);C.object.data.materials.append(bump(mat('floor',c,r),9,.05));return C.object

if what=='food':
    floor((.014,.015,.02),.35)
    plate=lathe('plate',[(0,.012),(.62,.012),(.78,.03),(1.0,.12),(1.03,.135),(1.02,.115),(.80,.012),(.6,-.004),(0,-.004)],mat('plate',(.055,.06,.07),.22,coat=.6),160)
    put(plate,(0,0,.006))
    # lettuce: ruffled leaves
    G=bump(mat('leaf',(.09,.27,.03),.42,sss=.15),14,.5,(.25,.46,.07))
    def leaf(p,rot,s,sd):
        vs=[];fs=[];N=36;M=48
        for i in range(N+1):
            for j in range(M+1):
                u=i/N;v=(j/M-.5)*2;w=math.sin(math.pi*min(1,u*.86+.08))**.7*.42;x=u;y=v*w;e=abs(v)**3*.5+u**5*.6;z=.10*math.sin(v*17+sd+u*6)*e+.06*math.sin(u*23+sd*2)*abs(v)**2+.22*v*v*w+.16*u*u+.012*noise.noise(V((x*9,y*9,sd)));vs.append((x,y,z))
        for i in range(N):
            for j in range(M):a=i*(M+1)+j;fs.append((a,a+1,a+M+2,a+M+1))
        o=obj('leaf',vs,fs,G);k=o.modifiers.new('t','SOLIDIFY');k.thickness=.008;return put(o,p,rot,s)
    for i,(a,s) in enumerate([(100,.62),(138,.66),(62,.62),(172,.6),(36,.46),(80,.5),(120,.5)]):leaf((.26*math.cos(math.radians(a)),.26*math.sin(math.radians(a)),.06),(0,-16-(i%3)*7,a),s,i*1.7)
    # avocado halves
    bpy.ops.import_scene.gltf(filepath=avo);A=[o for o in C.selected_objects if o.type=='MESH'][0];A.parent=None;A.rotation_mode='XYZ';C.view_layer.update()
    d=max(A.dimensions);q=.62/(d/A.scale[0]);put(A,(-.36,-.12,.17),(58,0,24),q);cop(A,(-.02,.2,.27),(60,0,28),q*.98)
    # egg halves
    wh=mat('white',(.93,.92,.87),.28,sss=.25);yk=bump(mat('yolk',(.95,.42,.03),.45,sss=.3),40,.2,(1,.55,.06))
    n=18;pr=[(.19*math.sin(math.pi/2*i/n),-.17*math.cos(math.pi/2*i/n)) for i in range(n+1)];pr+=[(.187,.006),(.115,.008),(.108,.002)];E=lathe('egg',pr,wh,64)
    Y=lathe('yolk',[(0,.024),(.06,.022),(.1,.016),(.124,.006),(.12,-.02),(0,-.03)],yk,48)
    for p,r in [((.36,-.24,.2),(38,6,20)),((.62,.05,.22),(34,-6,48)),((.06,-.42,.17),(36,0,-6))]:cop(E,p,r,(1,1.24,1));cop(Y,p,r,1)
    E.location=Y.location=(0,0,-9)
    # cherry tomatoes
    T=mat('tom',(.62,.012,.008),.13,sss=.25,coat=.7);gs=mat('stem',(.1,.24,.03),.6)
    def tom(p,s,r):
        o=lathe('tom',[(.0,.082),(.02,.088),(.055,.086),(.09,.055),(.1,.0),(.088,-.05),(.05,-.088),(0,-.098)],T,48,sub=2);put(o,p,r,s)
        vs=[(0,0,.092)];fs=[]
        for k in range(5):
            a=2*math.pi*k/5;b=len(vs)
            vs+=[(.018*math.cos(a-.5),.018*math.sin(a-.5),.094),(.018*math.cos(a+.5),.018*math.sin(a+.5),.094),(.05*math.cos(a),.05*math.sin(a),.1),(.085*math.cos(a+.1),.085*math.sin(a+.1),.084+.03*(k%2))];fs+=[(0,b,b+2,b+1),(b,b+3,b+2),(b+1,b+2,b+3)]
        c=obj('cal',vs,fs,gs);k=c.modifiers.new('t','SOLIDIFY');k.thickness=.006;put(c,p,r,s)
    for p,s,r in [((-.55,-.36,.17),1.12,(25,12,0)),((-.36,-.52,.15),1.0,(40,-20,0)),((-.17,-.62,.14),.94,(20,25,0)),((.42,.36,.24),1.1,(28,0,0)),((.62,.3,.22),1.0,(40,10,0)),((-.68,-.15,.19),.98,(30,-30,0))]:tom(p,s,r)
    # cucumber slices
    im=mat('cuc',(.62,.76,.36),.25,sss=.3);sd=mat('seed',(.80,.84,.55),.3);sk=bump(mat('cskin',(.03,.13,.02),.35),20,.3,(.08,.24,.04))
    cu=lathe('cuc',[(0,.02),(.06,.018),(.13,.02),(.148,.018),(.15,0),(.148,-.018),(0,-.02)],im,56);cu.data.materials.append(sk)
    for f in cu.data.polygons:
        if (f.center.xy).length>.139:f.material_index=1
    for i in range(5):
        c=cop(cu,(.33+.1*i,-.60+.075*i,.12+.03*(i%2)),(24,-22,30+14*i),.98);C.view_layer.update()
        for k in range(12):
            a=math.pi*k/6;bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=12,ring_count=8);o=C.object;bpy.ops.object.shade_smooth();o.data.materials.append(sd);q=V((.07*math.cos(a),.07*math.sin(a),.019));o.location=c.matrix_world@q;o.rotation_euler=(c.matrix_world.to_quaternion()@V((0,0,1)).rotation_difference(V((0,0,1)))).to_euler();o.rotation_euler.rotate_axis('Z',a);o.scale=(.018,.007,.003)
    put(cu,(0,0,-9))
    # orange behind
    og=bump(mat('orange',(.95,.27,.01),.34,sss=.2,coat=.25),38,.35);put(lathe('orange',[(.36*math.sin(math.pi*i/24),.35-.35*math.cos(math.pi*i/24)) for i in range(25)],og,72,None,1),(.80,1.08,0));put(lathe('nub',[(0,.012),(.02,.01),(.028,0)],gs,10),(.76,1.0,.694))
    # apple
    ap=bump(mat('apple',(.5,.01,.012),.2,coat=.6,sss=.1),3,.04,(.72,.16,.04));put(lathe('apple',[(0,.62),(.05,.60),(.1,.63),(.2,.68),(.32,.62),(.39,.46),(.38,.28),(.29,.1),(.17,.02),(.08,.04),(0,.07)],ap,72,lambda a,r,z:1+.025*math.cos(5*a)*(1-z),2),(-.72,1.12,0),(4,0,0),.98)
    st=lathe('st',[(0,0),(.016,0),(.013,.16),(.02,.2),(0,.2)],mat('st',(.12,.06,.02),.7),12);put(st,(-.72,1.12,.58),(8,14,0))
    light((-2.2,.8,2.8),(0,0,.1),1.6,150,(1,.93,.84));light((2.4,1.6,1.6),(0,.2,.2),1.2,70,(.75,.86,1));light((.4,-2.6,2.2),(0,0,.1),2.2,34);light((0,3.2,1.2),(0,.6,.3),1.6,50,(1,.3,.25))
    cam((0,-2.75,2.35),(0,.17,.19),58,(-.05,-.2,.2),3.2)
elif what[:4]=='body':
    f=what[-1]=='f';bpy.ops.import_scene.gltf(filepath=ath);R=[o for o in D.objects if o.type=='ARMATURE'][0];M=[o for o in D.objects if o.type=='MESH' and o.vertex_groups]
    for o in [o for o in D.objects if o.type=='MESH' and not o.vertex_groups]:o.hide_render=True
    if len(sys.argv)>6:
        a=[a for a in D.actions if a.name.startswith(sys.argv[6])][0];R.animation_data_create()
        for t in R.animation_data.nla_tracks:t.mute=True
        R.animation_data.action=a
        if hasattr(R.animation_data,'action_slot') and a.slots:R.animation_data.action_slot=a.slots[0]
    print([a.name for a in D.actions]);S.frame_set(1);C.view_layer.update();dg=C.evaluated_depsgraph_get();P=[];B=[]
    for o in M:e=o.evaluated_get(dg);m=e.to_mesh();g={i for i,x in enumerate(o.vertex_groups) if 'Arm' in x.name or 'Hand' in x.name};P+=[e.matrix_world@v.co for v in m.vertices];B+=[P[i-len(m.vertices)] for i,v in enumerate(m.vertices) if sum(x.weight for x in v.groups if x.group in g)<.4];e.to_mesh_clear()
    H=max(p.z for p in P);z0=.635*H if not f else .60*H;print('height',H)
    arms=[R.matrix_world@b.head for b in R.pose.bones if 'Hand' in b.name and b.name.endswith('Hand')];print('hands',arms)
    # the tape lies on the outline of the waist
    ys=[p for p in B if abs(p.z-z0)<.012*H and abs(p.x)<(.125 if not f else .15)*H];cx=sum(p.x for p in ys)/len(ys);cy=(min(p.y for p in ys)+max(p.y for p in ys))/2;N=240;rad=[]
    for i in range(N):
        a=2*math.pi*i/N;d=V((math.cos(a),math.sin(a)));rad.append(max((p.x-cx)*d.x+(p.y-cy)*d.y for p in ys))      # support line of the outline
    pts=[]
    for i in range(N):
        a=2*math.pi*i/N;g=(rad[(i+1)%N]-rad[i-1])/(4*math.pi/N);r=rad[i]+.004;pts.append((cx+r*math.cos(a)-g*math.sin(a),cy+r*math.sin(a)+g*math.cos(a)))
    L=[0]
    for i in range(N):L.append(L[-1]+math.dist(pts[i],pts[(i+1)%N]))
    h=.019;tp=mat('tape',(1,.62,.02),.38,coat=.3);bk=mat('ink',(.01,.01,.01),.6);dy=lambda q:.0*q
    def strip(a,b,lo,hi,m,off):      # a piece of the band between two lengths
        vs=[];n=max(2,int((b-a)/.004)+1)
        for k in range(n+1):
            s=a+(b-a)*k/n;s%=L[-1];i=next(i for i in range(N) if L[i+1]>=s);t=(s-L[i])/(L[i+1]-L[i]);p=V(pts[i]).lerp(V(pts[(i+1)%N]),t);tg=(V(pts[(i+1)%N])-V(pts[i])).normalized();nn=V((tg.y,-tg.x));p=p+nn*off;vs+=[(p.x,p.y,z0+lo),(p.x,p.y,z0+hi)]
        return obj('strip',vs,[(2*k,2*k+2,2*k+3,2*k+1) for k in range(n)],m)
    b=strip(0,L[-1]-1e-6,-h,h,tp,0);k=b.modifiers.new('t','SOLIDIFY');k.thickness=.0015
    x=0;j=0
    while x<L[-1]-.008:strip(x,x+(.0022 if j%5 else .0032),h-(.026 if j%5==0 else .013),h-.001,bk,.0016);x+=.01;j+=1
    FN=min(range(N),key=lambda i:pts[i][1])      # front: the closest point to the camera, -y
    for k in range(-6,7):
        s=(L[FN]+k*.05)%L[-1];i=next(i for i in range(N) if L[i+1]>=s);e=V(pts[(i+1)%N]);tg=(e-V(pts[i])).normalized();p=V(pts[i]).lerp(e,(s-L[i])/(L[i+1]-L[i]));nn=V((tg.y,-tg.x));t=D.curves.new('t','FONT');t.body=str(80+k*5);t.size=.017;t.align_x='CENTER';t.extrude=.0002;t.materials.append(bk);o=D.objects.new('t',t);S.collection.objects.link(o);q=p+nn*.0022;o.location=(q.x,q.y,z0-h+.0035);o.rotation_euler=(math.pi/2,0,math.atan2(nn.x,-nn.y))
    # end of the tape hanging in front, with a metal tip
    p=pts[FN];y=p[1]-.006;xx=p[0]+.03;V4=[];n=30
    for k in range(n+1):
        u=k/n;V4+=[(xx-.0+.012*u*u,y-.012*math.sin(u*2.6),z0+h-.17*u),(xx+2*h+.012*u*u,y-.012*math.sin(u*2.6),z0+h-.17*u)]
    o=obj('end',V4,[(2*k,2*k+1,2*k+3,2*k+2) for k in range(n)],tp);k=o.modifiers.new('t','SOLIDIFY');k.thickness=.0015
    for k in range(3,30):
        u=k/n*1.0;zz=z0+h-.17*u;yy=y-.012*math.sin(u*2.6)-.0017;w=.03 if k%5==0 else .014;obj('m',[(xx+.012*u*u,yy,zz),(xx+.012*u*u+w,yy,zz),(xx+.012*u*u+w,yy,zz-.0018),(xx+.012*u*u,yy,zz-.0018)],[(0,1,2,3)],bk)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(xx+h+.012,y-.007,z0+h-.172));C.object.scale=(2*h+.003,.004,.013);C.object.data.materials.append(mat('tip',(.7,.7,.72),.2,m=1))
    T=(cx,cy,z0+.03*H);light((-1.5,-1.7,H*1.05),T,.8,46,(1,.95,.9));light((1.5,1.2,H*.95),T,.7,60,(.45,.65,1));light((-1.4,1.3,H*.8),T,.6,44,(1,.25,.2));light((.8,-2.2,H*.5),T,1.4,7 if not f else 26)
    if f:light((-1.2,-1.5,H*1.1),T,.8,60);light((1.6,1.0,H*.9),T,.7,70,(.5,.7,1))
    cam((.32,-2.6,z0+.10),(cx,cy,z0+.0*H),104 if not f else 100)
elif what=='stats':
    floor((.010,.012,.017),.22)
    hs=[.42,.62,.55,.86,1.02,1.34];w=.27
    for i,h in enumerate(hs):
        c=(.62,.02,.02) if i==5 else (.10+.012*i,.115+.012*i,.14+.014*i);bpy.ops.mesh.primitive_cube_add(size=1,location=((i-2.5)*.37,0,h/2));o=C.object;o.scale=(w,w,h);bpy.ops.object.transform_apply(scale=True);k=o.modifiers.new('b','BEVEL');k.width=.025;k.segments=5;o.data.materials.append(mat('bar%d'%i,c,.25,coat=.6,e=.35 if i==5 else 0))
        for p in o.data.polygons:p.use_smooth=False
    P=[((i-2.5)*.37,-.02,h+.27+(.03*i)) for i,h in enumerate(hs)];c=D.curves.new('l','CURVE');c.dimensions='3D';c.bevel_depth=.017;c.bevel_resolution=6;c.resolution_u=24;s=c.splines.new('BEZIER');s.bezier_points.add(5)
    for b,p in zip(s.bezier_points,P):b.co=p;b.handle_left_type=b.handle_right_type='AUTO'
    red=mat('line',(.9,.012,.01),.4,e=1.6);c.materials.append(red);S.collection.objects.link(D.objects.new('l',c))
    for i,p in enumerate(P):bpy.ops.mesh.primitive_uv_sphere_add(radius=.048 if i<5 else .07,segments=40,ring_count=24,location=p);bpy.ops.object.shade_smooth();C.object.data.materials.append(mat('dot',(1,1,1),.3,e=1.2) if i<5 else red)
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,14,0),rotation=(math.pi/2,0,0));C.object.data.materials.append(mat('back',(.008,.01,.014),.9))
    ring(1.35,.004,.007,7)
    light((-2.2,-2,3.2),(0,0,.6),1.6,150);light((2.4,1.8,2.2),(0,0,.6),1.3,120,(.5,.7,1));light((0,-3,1),(0,0,.5),2,18)
    cam((-1.15,-4.6,1.75),(0,0,.76),58)
S.render.filepath=out;bpy.ops.render.render(write_still=True)
