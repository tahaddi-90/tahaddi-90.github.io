"""Projects the photos on the mesh: every texel takes the views that look straight at it and really see it."""
import sys, numpy as np, cv2
from fit import *
from scipy.spatial import cKDTree
from scipy.ndimage import distance_transform_edt, map_coordinates
who = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 2048
z = np.load(f'mesh_{who}.npz'); Vt, T, uv, part = z['V'], z['T'], z['uv'], z['part']; names = list(z['parts']); V = Views(who, 'refs')
fn = np.cross(Vt[T[:, 1]]-Vt[T[:, 0]], Vt[T[:, 2]]-Vt[T[:, 0]]); vn = np.zeros_like(Vt); [np.add.at(vn, T[:, j], fn) for j in range(3)]; vn /= np.linalg.norm(vn, axis=1, keepdims=True)+1e-12
def raster(xy, w, h):
    """triangle number and barycentric coordinates for each pixel; xy: n,3,2 in pixels"""
    for t, p in enumerate(xy):
        x0, y0 = np.maximum(np.floor(p.min(0)).astype(int), 0); x1, y1 = np.minimum(np.ceil(p.max(0)).astype(int)+1, (w, h))
        if x1 <= x0 or y1 <= y0: continue
        a, b, c = p; d = (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(d) < 1e-9: continue
        X, Y = np.meshgrid(np.arange(x0, x1)+.5, np.arange(y0, y1)+.5); u = ((X-a[0])*(c[1]-a[1])-(Y-a[1])*(c[0]-a[0]))/d; v = ((b[0]-a[0])*(Y-a[1])-(b[1]-a[1])*(X-a[0]))/d; e = -.02; k = (u >= e) & (v >= e) & (u+v <= 1-e)
        if k.any(): yield t, X[k].astype(int), Y[k].astype(int), u[k], v[k]
B_ = 'mixamorig:'; tex = np.full((N, N), -1); B = np.zeros((N, N, 2), np.float32); q = uv.copy()*N; q[..., 1] = N-q[..., 1]
for t, x, y, u, v in raster(q, N, N): tex[y, x] = t; B[y, x] = np.c_[u, v]
yy, xx = np.nonzero(tex >= 0); t = tex[yy, xx]; b = B[yy, xx]; w3 = np.c_[1-b.sum(1), b][:, :, None]; P = (Vt[T[t]]*w3).sum(1); Nn = (vn[T[t]]*w3).sum(1); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True)+1e-9; pt = part[t]
hand = z['W'][:, [i for i, k in enumerate(z['names']) if 'Hand' in k]].sum(1); hand = (hand[T[t]]*w3[..., 0]).sum(1)
views = ('front', 'back', 'right', 'left'); S = 4; acc = np.zeros((len(P), 3)); wt = np.zeros(len(P)); L = cv2.cvtColor(np.uint8(V.rgb), cv2.COLOR_RGB2LAB).astype(np.float32)
m = cv2.morphologyEx(np.uint8(V.m), cv2.MORPH_OPEN, np.ones((3, 3)))
cc, hh = cv2.findContours(m.copy(), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
for c_, h_ in zip(cc, hh[0]):
    if h_[3] >= 0 and cv2.contourArea(c_) < 60: cv2.drawContours(m, [c_], -1, 1, -1)
m = m > 0; inner = cv2.erode(np.uint8(m), np.ones((3, 3)), iterations=2) > 0; dist = distance_transform_edt(m); near = distance_transform_edt(~inner, return_distances=False, return_indices=True); rgb = V.rgb[near[0], near[1]].astype(np.float32)   # the background never bleeds in
hw = z['W'][:, list(z['names']).index(B_+'Head')]; hw = (hw[T[t]]*w3[..., 0]).sum(1); nm = np.array(names)[pt]; cloth = np.isin(nm, ('shorts', 'tunic', 'trousers', 'hijab')); face = np.isin(nm, ('face', 'eye_l', 'eye_r')); yp = V.y(P[:, 2])
import os
HI = {}
for v_ in ('front', 'right'):       # the close-up pictures of the head, laid on the same place by head.py
    if os.path.exists(f'head_{who}_{v_}.npz'): h_ = np.load(f'head_{who}_{v_}.npz'); s_ = int(h_['s']); a_ = h_['img'].astype(np.float32); Y_, X_ = np.mgrid[:a_.shape[0], :a_.shape[1]]; q_ = map_coordinates(np.float32(inner), [(Y_+.5)/s_-.5+int(h_['y0']), (X_+.5)/s_-.5+int(h_['x0'])], order=1) > .6; n_ = distance_transform_edt(~q_, return_distances=False, return_indices=True); HI[v_] = a_[n_[0], n_[1]], int(h_['x0']), int(h_['y0']), s_
def hi(v, px, py, col):
    if v not in HI: return col
    a_, x0_, y0_, s_ = HI[v]; q = [(py-y0_+.5)*s_-.5, (px-x0_+.5)*s_-.5]; f = (hw > .3)*(1-SS(128, 142, py))*SS(0, 2, px-x0_-1)*SS(0, 2, x0_+a_.shape[1]/s_-px-1); return col*(1-f[:, None])+f[:, None]*np.stack([map_coordinates(a_[..., i], q, order=1, mode='nearest') for i in range(3)], 1)
# depth of ear, eye and nose on the side photos against the model
FX = dict(male=([-60, -11.8, 37.8, 52], [-60, -2, 33, 52]), female=([-60, -5, 39.4, 53], [-60, -2, 38.5, 53]))[who]
skin = lambda c: (c[:, 0]-c[:, 2] > 28) & (c[:, 0] > 85)
for v in views:
    d = dict(front=(0, -1, 0), back=(0, 1, 0), right=(-1, 0, 0), left=(1, 0, 0))[v]; c = Nn@np.array(d); x, y, dep = V.px(v, Vt); x0 = x.min()-4; w, h = int((x.max()-x0+4)*S), 756*S
    # low resolution depth picture for the occlusion
    s = 2; zb = np.full((756*s, int((x.max()-x0+4)*s)), -9., np.float32); xy = np.stack([(x-x0)*s, y*s], -1)[T]
    for tt, X, Y, u, k in raster(xy, zb.shape[1], zb.shape[0]): D = dep[T[tt]]; np.maximum.at(zb, (Y, X), D[0]*(1-u-k)+D[1]*u+D[2]*k)
    Pv, mir = P, who == 'male' and v == 'left'
    px, py, pd = V.px(v, P); X = np.clip(((px-x0)*s).astype(int), 0, zb.shape[1]-1); Y = np.clip((py*s).astype(int), 0, zb.shape[0]-1); vis = pd > cv2.dilate(zb, np.ones((3, 3)))[Y, X]-np.where(hw > .02, .06, .03)-np.where((who == 'male') & (yp > 118) & (yp < 172) & (abs(P[:, 0]) < 60*V.k), .12, 0)
    
    if v == 'front': ax_ = P[:, 0]/V.k; px = np.where(face, V.c['cx']+np.sign(ax_)*np.interp(abs(ax_), [0, 20, 34], [0, 20, 22]), px); vis = vis | ((hw > .5) & (c > 0) & (yp < 126) & (yp > 45))
    if mir: px = V.px('right', P*[-1, 1, 1])[0]                    # his left picture is turned: the right one mirrored fits better
    if v in ('right', 'left'):                                     # head: features at their depth on the photo
        q = -P[:, 1]/V.k; q = np.where(hw > .5, np.interp(q, *FX), q); cc_, f_ = V.c['right' if mir else v]; px = cc_+f_*q
    g = np.clip((c-.12)/.88, 0, 1)**(2.5 if v in ('front', 'back') else 3)*vis
    if v == 'front': hf = (hw > .5) & (yp > 40); g = np.where(hf, (g*8+.2*vis)*(((1-SS(18.5, 23.5, abs(P[:, 0])/V.k))*(1-SS(90, 112, yp))+SS(.38, .62, c)*SS(90, 112, yp)) if who == 'male' else 1), g)
    dd = map_coordinates(dist, [py, px], order=1, mode='nearest'); g = g*np.clip((dd-.8)/3, 0, 1)
    samp = lambda X_: hi('right' if mir else v, X_, py, np.stack([map_coordinates(rgb[..., i], [py, X_], order=3, mode='nearest') for i in range(3)], 1)); col = samp(px)
    if who == 'male' and v in ('right', 'left'): h_ = (SS(20, 24.5, abs(P[:, 0])/V.k)*(1-SS(60, 76, yp))*(hw > .5)*SS(6, 16, -P[:, 1]/V.k))[:, None]; col = col*(1-h_)+h_*samp(px-f_*26)     # hair, not forehead, on the sides
    sk = skin(col); lum = col.min(1); g = g*~(cloth & (sk | (lum > 178) | (col[:, 0]-col[:, 2] > 9) | (np.isin(nm, ('trousers', 'shorts')) & (abs(P[:, 0]) < 16*V.k) & (yp > 404) & (yp < 474) & (lum > 52))))*~((nm == 'trousers') & (yp < 416) & (lum > 62))
    if v != 'front': g = g*~face
    else: g = np.where(face, np.maximum(c, .05)*(sk | (((P[:, 0]/V.k/20)**2+((yp-80)/32)**2) < 1)), g)
    acc += col*g[:, None]; wt += g
ok = wt > .03; C = acc/np.maximum(wt, 1e-6)[:, None]
# never seen (inside of legs, armpits): colour of the nearest seen places of the same part
for p in range(len(names)):
    a = np.flatnonzero((pt == p) & ok); e = np.flatnonzero((pt == p) & ~ok)
    if len(a) > 1 and len(e): a = a[::3] if len(a) > 200 else a; d, j = cKDTree(P[a]).query(P[e], min(24, len(a))); w = 1/(d+.004); C[e] = (C[a[j]]*w[..., None]).sum(1)/w.sum(1, keepdims=True)
# places seen only edgeways (inside of the arms, flank behind the arm): the tone of the same height, not stretched pixels
Wn = lambda *k: ((z['W'][:, [i for i, n_ in enumerate(z['names']) if any(str(n_).endswith(j) for j in k)]].sum(1)[T[t]])*w3[..., 0]).sum(1)
def soft(f, s_):      # no hard edge between what is seen and what is filled
    a = np.flatnonzero(s_)[::7]; o = f.copy()
    if len(a) > 60: e = np.flatnonzero(s_); d, j = cKDTree(P[a]).query(P[e], 60, workers=-1); w = np.exp(-(d/.016)**2)+1e-9; o[e] = (f[a][j]*w).sum(1)/w.sum(1)
    return o
def even(sel, axis, good, lo, hi_):
    for sg in (1, -1):
        s_ = sel & (np.sign(P[:, 0]) == sg); G_ = s_ & good
        if G_.sum() < 200: continue
        a_, e_ = np.percentile(axis[s_], (0, 100)); bn = np.linspace(a_, e_, 41); i_ = np.clip(np.digitize(axis, bn)-1, 0, 39); pr = np.full((40, 3), np.nan)
        for j in range(40):
            k = G_ & (i_ == j)
            if k.sum() > 20: pr[j] = np.median(C[k], 0)
        x_ = np.arange(40); h_ = ~np.isnan(pr[:, 0]); pr = np.stack([np.interp(x_, x_[h_], pr[h_, c]) for c in range(3)], 1); pr = np.stack([np.convolve(np.pad(pr[:, c], 4, 'edge'), np.ones(9)/9, 'valid') for c in range(3)], 1); y_ = np.clip((axis-a_)/(e_-a_)*40-.5, 0, 39)
        T_ = np.stack([np.interp(y_, x_, pr[:, c]) for c in range(3)], 1); pit = s_ & (yp > 175) & (yp < 262) & (C.sum(1) < .72*T_.sum(1)) & (Nn[:, 1] > -.75); f = soft(np.maximum((1-SS(lo, hi_, wt))*s_, pit*1.), s_)[:, None]; C[:] = C*(1-f)+f*np.stack([np.interp(y_, x_, pr[:, c]) for c in range(3)], 1)
arm = Wn('Arm', 'ForeArm'); trunk = Wn('Spine', 'Spine1', 'Spine2', 'Hips')
if who == 'male':
    even(nm == 'shorts', P[:, 2]*1., (wt > .3) & (abs(Nn[:, 1]) > .8), .3, 1.2); even((arm > .5) & (nm == 'body'), P[:, 2]*1., wt > .45, .05, .4); even((trunk > .5) & (nm == 'body') & (yp > 185), P[:, 2]*1., (wt > .35) & (abs(P[:, 0]) > .1), .04, .3)
else:
    s_ = (nm == 'tunic') & (trunk > .5) & (yp > 200); side = abs(Nn[:, 0]) > .55; gr = s_ & (C.mean(1) > 85) & (wt > .1); f = ((1-SS(.1, .5, wt))*(s_ & side)*SS(.55, .8, abs(Nn[:, 0]))); f = soft(f, s_)[:, None]; print('  panel', gr.sum(), np.median(C[gr], 0).round()); C = C*(1-f)+f*np.median(C[gr], 0)
if who == 'female':     # the sides of the face, hidden on the front picture by the hijab: tone of the cheek
    ck = V.rgb[86:92, [int(V.c['cx'])+i for i in (-17, -16, -15, 14, 15, 16)]].reshape(-1, 3).mean(0); r_ = np.hypot(P[:, 0]/V.k/22.5, (yp-79)/39); f = (SS(.84, 1.02, r_)*(nm == 'face'))[:, None]; C = C*(1-f)+f*ck*(1.0-.10*SS(95, 125, yp)[:, None])
hs = np.concatenate([V.rgb[y0:y1, x0:x1].reshape(-1, 3) for y0, y1, x0, x1 in (((384, 402, 94, 118),) if who == 'male' else ((376, 392, 40, 60), (376, 392, 276, 296)))]).astype(float); hs = hs[skin(hs)]; o_ = np.argsort(hs.sum(1)); tone = hs[o_[int(len(o_)*.3):int(len(o_)*.75)]].mean(0); tone = tone*.6+np.array([196, 146, 116])*(.4 if who == 'male' else .15)+tone*(0 if who == 'male' else .25); print('  hand tone', tone.round())
f = np.clip((hand-.6)/.3, 0, 1)[:, None]*(nm != 'tunic')[:, None]; rng = np.random.default_rng(1); C = C*(1-f)+f*tone*(1+.02*rng.standard_normal(len(P))[:, None])      # the fingers of the photo are bent, so the hand takes only its tone
if who == 'male': f = np.clip((yp-664)/4, 0, 1)[:, None]*(nm == 'body')[:, None]; C = C*(1-f)+f*np.array([26, 26, 29])
C[nm == 'socks'] = (24, 24, 27)
sh = np.char.startswith(nm.astype(str), 'shoe')       # shoes: own paint, no brand marks
if sh.any():
    q = P[sh]; sg = np.sign(q[:, 0]); base = np.full((sh.sum(), 3), 33.) + rng.normal(0, 3, sh.sum())[:, None]; ln = np.zeros(len(q))
    for s in (1, -1):
        k = sg == s; ax = P[sh][k]; h0, h1 = ax[:, 1].max(), ax[:, 1].min(); t_ = (h0-ax[:, 1])/(h0-h1); zz = ax[:, 2]; mx = np.interp(t_, *(lambda b_: (b_[0], b_[1]))((np.linspace(0, 1, 20), np.array([ax[(t_ >= a_-.05) & (t_ <= a_+.05), 0].mean() for a_ in np.linspace(0, 1, 20)])))); dx = abs(ax[:, 0]-mx); c_ = base[k]
        so = zz < .030+.006*np.clip(1-t_*3, 0, 1); c_[so] = 226; c_[so & (abs(zz-.017) < .0016)] = 196; c_[zz < .006] = 60
        top_ = Nn[sh][k][:, 2] > .35; la = top_ & (t_ > .36) & (t_ < .64) & (dx < .022); c_[la] = 22; c_[la & (np.sin(t_*2*np.pi*26) > .35) & (dx < .019)] = 74
        st = ~so & (abs(t_-.52+(zz-.05)*2.2) < .035) & (Nn[sh][k][:, 2] < .5) & (zz > .034) & (zz < .078); c_[st] = 92; base[k] = c_
    C[sh] = base
I = np.zeros((N, N, 3), np.float32); I[yy, xx] = np.clip(C, 0, 255); M = tex >= 0; i = distance_transform_edt(~M, return_distances=False, return_indices=True); I = I[i[0], i[1]]; bl = cv2.GaussianBlur(I, (0, 0), 1.6); I = np.clip(I+(I-bl)*.55, 0, 255); cv2.imwrite(f'skin_{who}.png', np.uint8(I[..., ::-1])); print(who, 'seen %.0f%%' % (100*ok.mean()), 'filled', round(M.mean(), 2))
