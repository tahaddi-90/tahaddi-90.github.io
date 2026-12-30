"""Rebuild the tunic lining from the two boundary loops and retouch local UV seams."""
from pathlib import Path
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
from scipy.sparse.csgraph import connected_components
from scipy.ndimage import gaussian_filter,distance_transform_edt
from PIL import Image

def ramp(t):
 t=np.clip(t,0,1);return t*t*(3-2*t)
def unit(v):return v/np.maximum(np.linalg.norm(v,axis=1,keepdims=True),1e-9)

def boundaries(f):
 edges=np.stack([f.ravel(),np.roll(f,-1,axis=1).ravel()],1)
 _,ix,c=np.unique(np.sort(edges,axis=1),axis=0,return_counts=True,return_index=True)
 return edges[ix[c==1]]

def loop(edges):
 nxt=dict(edges);assert len(nxt)==len(edges)
 first=min(nxt);out=[first]
 while nxt[out[-1]]!=first:
  out.append(nxt[out[-1]])
  assert len(out)<=len(nxt)
 assert len(out)==len(nxt)
 return np.array(out)

def lining():
 # Weld only for adjacency. The actual UV chart splits remain in place.
 edges=boundaries(tris)
 hem=loop(edges[(part[edges[:,0]]==0)&(y[edges[:,0]]<.78)])
 waist=loop(edges[(part[edges[:,0]]==3)&(y[edges[:,0]]>.83)])[::-1]
 assert (len(hem),len(waist))==(82,72)
 # Zipper the two loops, following angular order with the shortest local diagonal.
 waist=np.roll(waist,-np.argmin(np.linalg.norm(u[waist]-u[hem[0]],axis=1)))
 i=j=0;strip=[];anchors=[]
 while i<len(hem) or j<len(waist):
  a,b=hem[i%len(hem)],waist[j%len(waist)]
  c,d=hem[(i+1)%len(hem)],waist[(j+1)%len(waist)]
  if i<len(hem) and (j==len(waist) or np.linalg.norm(u[c]-u[b])<np.linalg.norm(u[d]-u[a])):
   strip.append([c,a,b]);i+=1
  else:
   strip.append([a,b,d]);j+=1
  anchors.append(a)
 strip=np.array(strip)
 # Copy the exact weights on both rims. Split normals along the folded seam.
 # Use a small swatch of the nearest hem triangle to avoid crossing UV islands.
 atlas={}
 for face in f:
  for k in range(3):
   if inv[face[k]] in hemset:atlas[inv[face[k]]]=uv[np.roll(face,-k)]
 swatch=np.array([atlas[k] for k in anchors])
 swatch=.38*swatch+.62*swatch.mean(1,keepdims=True)
 pp=u[strip];sn=unit(np.cross(pp[:,1]-pp[:,0],pp[:,2]-pp[:,0]))
 extra=ix[strip.ravel()]
 for name,v in data.items():
  new=v[extra]
  if name=='NORMAL':new=unit(.24*sn.repeat(3,axis=0)+.76*v[extra])
  if name=='TEXCOORD_0':new=swatch.reshape(-1,2)
  data[name]=np.vstack((v,new))
 new_indices=np.arange(len(p),len(p)+len(extra),dtype='I').reshape(-1,3)
 np.vstack((f,new_indices)).astype('I').tofile(s+'faces.bin')
 check=boundaries(np.vstack((tris,strip)))
 assert len(check)==len(edges)-len(strip)
 print('Hem and waistband joined',len(strip),'faces. Longest reach',np.linalg.norm(pp[:,0]-pp[:,2],axis=1).max())
 for name,v in data.items():v.astype('f').tofile(s+name+'.bin')

def surface():
 # Rasterize just the affected faces. Blur across UV charts in rest-space, never across the body.
 src=Image.open(s+'.webp').convert('RGB')
 rgb=np.array(src,np.float32);size=rgb.shape[0]
 if s=='male':
  zone=(part==0)*ramp((abs(x)-.178)/.05)*ramp((y-.85)/.06)*ramp((1.26-y)/.11)
 else:
  pit=(part==0)*ramp((abs(x)-.084)/.045)*ramp((.244-abs(x))/.055)*ramp((y-1.022)/.084)*ramp((1.30-y)/.11)
  gusset=(part==3)*ramp((.09-abs(x))/.066)*ramp((.755-y)/.070)*ramp((y-.55)/.065)
  zone=pit+gusset
 mask=zone[inv]
 hits=[];points=[];alpha=[]
 for t in f[mask[f].max(1)>0]:
  tri=uv[t]*size-.5;B=(tri[1:]-tri[0]).T
  if abs(np.linalg.det(B))<1e-5:continue
  x0,y0=np.ceil(tri.min(0)).astype(int);x1,y1=np.floor(tri.max(0)).astype(int)
  yy,xx=np.mgrid[y0:y1+1,x0:x1+1].reshape(2,-1)
  ab=(np.stack([xx,yy],1)-tri[0])@np.linalg.inv(B).T
  w=np.column_stack([1-ab.sum(1),ab]);ok=w.min(1)>=0
  hits.append(yy[ok]*size+xx[ok]);points.append(w[ok]@p[t]);alpha.append(w[ok]@mask[t])
 ids=np.concatenate(hits);pos=np.vstack(points);mix=np.concatenate(alpha)
 colors=rgb.reshape(-1,3)[ids]
 if s=='male':
  seam=u[(zone>0)&(cnt>1)]
  dist=cKDTree(seam).query(pos)[0]
  # Build a single low-frequency colour field from both sides of each chart.
  # Use the original residual to keep small surface features.
  from scipy.ndimage import map_coordinates
  grid=.008
  xyz=(pos-pos.min(0))/grid+2
  bins=np.rint(xyz).astype(int);shape=tuple(bins.max(0)+3)
  def diffuse(values):
   vol=np.zeros(shape);np.add.at(vol,tuple(bins.T),values)
   return map_coordinates(gaussian_filter(vol,1.1),xyz.T,order=1)
  support=diffuse(1)
  field=np.stack([diffuse(c)/np.maximum(support,.001) for c in colors.T],1)
  factor=.84*ramp(1-dist/.023)+.1
  delta=(field-colors)*factor[:,None]
 else:
  # Suppress bright background contamination within the cloth only.
  lum=colors.mean(1,keepdims=True)
  delta=(np.minimum(.86*lum,31+.10*np.maximum(0,lum-36))-lum)*np.array([.98,1,1.02])
 edit=np.zeros_like(rgb);edit.reshape(-1,3)[ids]=delta*mix[:,None]
 # Extend edits by three pixels for texture filtering.
 valid=np.zeros((size,size),bool);valid.ravel()[ids]=True
 dist,near=distance_transform_edt(~valid,return_indices=True)
 edit=edit[tuple(near)]*ramp((4-dist)/3)[:,:,None]
 print(s,'affected pixels',int((np.max(abs(edit),2)>1).sum()),'mean absolute RGB delta in region',np.abs(delta*mix[:,None]).mean())
 Image.fromarray(np.clip(rgb+edit+.5,0,255).astype('uint8')).save(s+'new.webp',quality=94,method=6)

for s in ['female','male']:
 data={k:np.fromfile(s+k+'.bin','f').reshape(-1,d) for k,d in [('POSITION',3),('NORMAL',3),('TEXCOORD_0',2),('TEXCOORD_1',2),('WEIGHTS_0',4),('JOINTS_0',4)]}
 p=data['POSITION'];uv=data['TEXCOORD_0'];f=np.fromfile(s+'faces.bin','I').reshape(-1,3)
 u,ix,inv,cnt=np.unique(p,axis=0,return_index=True,return_inverse=True,return_counts=True)
 inv=inv.ravel();tris=inv[f];x,y,z=u.T
 A=coo_matrix((np.ones(tris.size),(tris.ravel(),np.roll(tris,-1,axis=1).ravel())),shape=(len(u),)*2)
 A=((A+A.T)>0).astype(float);_,part=connected_components(A,directed=False)
 A=diags(1/np.asarray(A.sum(1)).ravel())@A
 surface()
 if s=='female':
  edges=boundaries(tris);hemset=set(edges[(part[edges[:,0]]==0)&(y[edges[:,0]]<.78),0])
  # Reduce the skirt's flare at the free edge, carry more of each front corner on its own thigh.
  hem=(part==0)*ramp((.91-y)/.147)
  W=np.zeros((len(u),60));np.add.at(W,(np.arange(len(u))[:,None],data['JOINTS_0'][ix].astype(int)),data['WEIGHTS_0'][ix])
  front=hem*ramp((z+.014)/.145)
  # Share the middle gently across both thighs, avoiding a hard split at x=0.
  left=ramp((x+.09)/.18)
  W*=1-.49*front[:,None]
  W[:,2]+=.49*front*left;W[:,7]+=.49*front*(1-left)
  under=(part==0)*ramp((abs(x)-.105)/.05)*ramp((.244-abs(x))/.045)*ramp((y-1.01)/.092)*ramp((1.315-y)/.115)
  for _ in range(3):W+=(A@W-W)*(.31*under[:,None])
  # Original inner trouser panels cross the midline at the gusset. Separate
  # according to the thigh weights, preserving continuity at the shared seam.
  gus=(part==3)*ramp((.063-abs(x))/.038)*ramp((.092-abs(z))/.048)*ramp((.721-y)/.06)*ramp((y-.515)/.07)
  side=W[:,2]-W[:,7]
  u[:,0]+=gus*(side*.012-.38*x)
  for _ in range(4):
   u+=.4*gus[:,None]*(A@u-u)
   W+=.32*gus[:,None]*(A@W-W)
  change=(front+under+gus)>0
  j=np.argsort(-W,axis=1)[:,:4];wt=np.take_along_axis(W,j,1);wt/=wt.sum(1,keepdims=True)
  for k,v in [('JOINTS_0',j),('WEIGHTS_0',wt)]:data[k][change[inv]]=v[inv[change[inv]]]
  u[:,0]*=1-.048*hem;u[:,2]*=1-.065*hem*ramp((.075-z)/.13)
  u[:,2]-=.032*front*ramp((.2-abs(x))/.09)
  u[:,1]-=.015*front
  for _ in range(9):u+=.38*under[:,None]*(A@u-u)
  p[:]=u[inv]
  aa,bb,cc=u[tris].transpose(1,0,2);fn=np.cross(bb-aa,cc-aa)
  n=np.zeros_like(u)
  for t in tris.T:np.add.at(n,t,fn)
  change=((A@(under+hem+gus))>0)[inv]
  n=unit(n)
  # The concave underarm has skinny triangles. Filter normals over the actual cloth topology.
  for _ in range(10):n=unit(n+(.52*under+.32*gus)[:,None]*(A@n-n))
  data['NORMAL'][change]=n[inv[change]]
  lining()
