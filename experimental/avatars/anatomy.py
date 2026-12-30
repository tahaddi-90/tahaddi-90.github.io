"""Which muscle, its fibres and its borders for every point of the athlete's picture: anatomy.py <who> ../../www
The skinless man of the app (anat.bin) is laid bone by bone on the athlete; each texel takes the muscle just below it.
-> <who>-id.png (number of the muscle), <who>-an.webp (R fibres, G borders and hollows, B cloth), <who>-nr.webp (relief: muscles, skin and folds)"""
import os
if os.getenv('TAHADDI_LEGACY_I3')!='1':
    raise SystemExit('Legacy iteration 3 only. For current assets run fit4/rebuild.py in a checkout with d5d1a25.')
import sys, gzip, struct, json, numpy as np, cv2
from scipy.spatial import cKDTree
from scipy.ndimage import distance_transform_edt
who, www = sys.argv[1:3]; OPT = sys.argv[3:]; sys.argv = ['muscles.py', who, www+'/man.bin']; exec(open('muscles.py').read().split('W = np.zeros_like(P)')[0])       # the same placing of the bones as for the points
a = gzip.open(www+'/anat.bin').read(); l = struct.unpack('<I', a[:4])[0]; h = json.loads(a[4:4+l]); n = h['n']; o = 4+l
P = rd('<i2', 3*n).reshape(-1, 3)/16000; fb = rd('<i2', 2*n).reshape(-1, 2)/20000; I = rd('<u4', h['t']); Nn = rd('i1', 3*n).reshape(-1, 3)/127.; bi = rd('u1', 4*n).reshape(-1, 4); bw = rd('u1', 4*n).reshape(-1, 4); a1 = rd('u1', n); a2 = rd('u1', n); ids = rd('u1', n); te = rd('u1', n)/255.; cu = rd('u1', n)
Qa = h['Q']; O_ = lambda i: np.array(Qa[i]['o'])      # this man stands a little differently: his own bones
def seg2(i0, i1, ah, at): A, C_ = frame(O_(i0), O_(i1), np.array(Qa[i0]['u'], float)), frame(ah, at, af); g_ = np.linalg.norm(at-ah)/np.linalg.norm(O_(i1)-O_(i0)); return lambda p: ah+((p-O_(i0))@A.T*np.array([g_, r, r]))@C_
S.update({i: seg2(0, 2, hip, sh) for i in (0, 1, 2, 3, 22, 23)})
for sd, L in (('Right', 0), ('Left', 8)):
    for i, a_, b_ in ((4+L, 'Arm', 'ForeArm'), (5+L, 'ForeArm', 'Hand'), (9+L, 'UpLeg', 'Leg'), (10+L, 'Leg', 'Foot')): S[i] = seg2(i, i+1, H[sd+a_], H[sd+b_])
    e = L//8; S[20+e] = S[26+e] = S[5+L]; S[24+e] = S[9+L]; S[28+e] = S[10+L]
W = np.zeros_like(P); t_ = np.zeros(n)
for j in range(4):
    for i in np.unique(bi[:, j]):
        k = (bi[:, j] == i) & (bw[:, j] > 0)
        if i in S and k.any(): W[k] += bw[k, j][:, None]*S[i](P[k]); t_[k] += bw[k, j]
W /= np.maximum(t_, 1)[:, None]; nt = [e_[2]//(3 if sum(q_[2]+q_[3] for q_ in h['ids']) == len(I) else 1) for e_ in h['ids']]; F0 = I[:3*sum(nt)].reshape(-1, 3); kid = np.repeat(np.arange(len(nt)), nt)           # the first triangles are the ones seen from outside; the rest lies deeper
F0, kid = F0[(k0 := (kid < 68) & ~np.isin(kid, (31, 32, 35, 36, 37, 40, 42, 43, 44, 66)) | np.isin(kid, (78, 79))) & (t_[F0] > 150).all(1)], kid[k0 & (t_[F0] > 150).all(1)]; ar_ = np.linalg.norm(np.cross(W[F0[:, 1]]-W[F0[:, 0]], W[F0[:, 2]]-W[F0[:, 0]]), axis=1); rg_ = np.random.default_rng(3); pk = rg_.choice(len(F0), 500000, p=ar_/ar_.sum()); u_ = rg_.random((500000, 2)); u_ = np.where(u_.sum(1, keepdims=True) > 1, 1-u_, u_); bc = np.c_[1-u_.sum(1), u_]; mx_ = lambda v: (v[F0[pk]]*(bc[..., None] if v.ndim > 1 else bc)).sum(1)
F_, TE, AO, dom, ID = mx_(fb), mx_(te), mx_(a1/255.), bi[F0[pk, 0], bw[F0[pk, 0]].argmax(1)], kid[pk]; W = mx_(W); k0 = ~((ID == 30) & (W[:, 1] < -.03) & (abs(W[:, 0]) < .078)); W, F_, TE, AO, dom, ID = (v[k0] for v in (W, F_, TE, AO, dom, ID)); print('  outside', len(F0), sum(nt))
x = np.load(f'texel_{who}.npz'); N = int(x['n']); yy, xx, Q, pt, tr = (x[k] for k in ('yy', 'xx', 'P', 'part', 't')); nm = np.array([str(k) for k in z['parts']])[pt]; on = np.isin(nm, ('body', 'shorts', 'tunic', 'trousers')) & (x['hand'] < .5) & (x['head'] < .5) & (x['foot'] < .5) & ~((nm == 'body') & (Q[:, 2] < .135))
SS = lambda a_, b_, v: (lambda q: q*q*(3-2*q))(np.clip((v-a_)/(b_-a_), 0, 1))
# Trunk, upper arm, forearm, thigh and lower leg are compared slice by slice: same height on the bone, same angle around the middle of the slice. So a muscle keeps its shape also where the two bodies differ in girth.
wt_ = z['W'][z['T'][tr]].mean(1); SEG = [(('Hips', 'Spine', 'Spine1', 'Spine2', 'LeftShoulder', 'RightShoulder', 'Neck'), (0, 1, 2, 3, 22, 23), hip, sh, 1)]
for sd, L in (('Right', 0), ('Left', 8)):
    for ks, b_, a_, c_ in ((('Arm', 'ArmRoll1', 'ArmRoll2', 'ShoulderMid'), 4, 'Arm', 'ForeArm'), (('ForeArm',), 5, 'ForeArm', 'Hand'), (('UpLeg', 'HipMid'), 9, 'UpLeg', 'Leg'), (('Leg',), 10, 'Leg', 'Foot')): SEG.append((tuple(sd+k for k in ks), (b_+L,), H[sd+a_], H[sd+c_], 0))
sc_ = np.stack([wt_[:, [nm_ in ks for nm_ in wn_]].sum(1) for ks, *_ in SEG for wn_ in [nm0 for nm0 in [[str(k)[len(B):] for k in z['names']]]]], 1); seg_ = sc_.argmax(1); best = np.full(len(Q), 127); f = np.zeros((len(Q), 2)); ht = np.zeros(len(Q)); tn = np.zeros(len(Q)); ao = np.ones(len(Q))
near_seg = {0: range(9), **{k: (0, k, k+(1 if k % 2 else -1)) for k in range(1, 9)}}
for k, (ks, bs, a_, b_, trunk_) in enumerate(SEG):
    d_ = b_-a_; L_ = np.linalg.norm(d_); d_ = d_/L_; e1 = np.array([1., 0, 0]); e1 = unit(e1-d_*(e1@d_)); e2 = np.cross(d_, e1); lim = (-.75, 1.25) if trunk_ else (-.35, 1.2)
    def loc(p): q = p-a_; return q@d_/L_, q@e1, q@e2
    te_, xe, ye = loc(Q); et = on & (seg_ == k); bones = set(b for m_ in near_seg[k] for b in SEG[m_][1]) if not trunk_ else {0, 1, 2, 3, 22, 23, 4, 12, 9, 17}; ta, xa, ya = loc(W); at = np.isin(dom, list(bones)) & (ta > lim[0]) & (ta < lim[1]) & (np.hypot(xa, ya) < (.32 if trunk_ else .16)); own_ = np.isin(dom, bs)
    if not et.any(): continue
    tb = np.linspace(*lim, 41); mid_ = (tb[1:]+tb[:-1])/2
    def prof(t_, x_, y_, sel):
        o_ = np.full((40, 4), np.nan); q = np.digitize(t_, tb)-1
        for c in range(40):
            r_ = sel & (q == c)
            if r_.sum() > 25: x0, x1 = np.percentile(x_[r_], (1.5, 98.5)); y0, y1 = np.percentile(y_[r_], (1.5, 98.5)); o_[c] = (x0+x1)/2, (y0+y1)/2, (x1-x0)/2, (y1-y0)/2
        g_ = ~np.isnan(o_[:, 0]); o_ = np.stack([np.interp(mid_, mid_[g_], o_[g_, c]) for c in range(4)], 1); return np.stack([np.convolve(np.pad(o_[:, c], 2, 'edge'), np.ones(5)/5, 'valid') for c in range(4)], 1)
    norm = lambda pr, t_, x_, y_: ((x_-np.interp(t_, mid_, pr[:, 0]))/np.interp(t_, mid_, pr[:, 2]), (y_-np.interp(t_, mid_, pr[:, 1]))/np.interp(t_, mid_, pr[:, 3]))
    pe, pa = prof(te_, xe, ye, et), prof(ta, xa, ya, at & own_); ue, ve = norm(pe, te_[et], xe[et], ye[et]); ua, va = norm(pa, ta[at], xa[at], ya[at]); R0_ = float(pe[8:32, 2:].mean())
    def pol(u, v): r_ = np.hypot(u, v)+1e-9; return r_, np.c_[u/r_, v/r_]*R0_
    ra, da = pol(ua, va); re_, de = pol(ue, ve); A3, E3 = np.c_[ta[at]*L_, da], np.c_[te_[et]*L_, de]; i_ = np.flatnonzero(at); dd, jj = cKDTree(A3).query(A3, 24, workers=-1); outer = ra > .90*ra[jj].max(1); A3, i_, ra = A3[outer], i_[outer], ra[outer]
    d, j = cKDTree(A3).query(E3, 20, workers=-1); w = np.exp(-(d/np.maximum(d[:, 3:4]*1.1, .004))**2)+1e-9; idj = ID[i_[j]]; idj = np.where(idj > 67, 68, idj); sc = np.zeros((len(E3), 69), np.float32); [np.add.at(sc, (np.arange(len(E3)), idj[:, c]), w[:, c]) for c in range(20)]; b = sc.argmax(1); m = (idj == b[:, None])*w; m /= m.sum(1, keepdims=True)
    band = (b > 67) & (te_[et] > .12) & (bs[0] in (9, 17))
    if b_ is not None and bs[0] in (9, 17): b = np.where((b > 67) & (te_[et] > .12), 46, b)       # the long band at the side of the thigh: the big muscle under it shows
    ht[et] = (ra[j]*w).sum(1)/w.sum(1)*R0_
    best[et] = np.where(b > 67, 126, b); f[et] = (F_[i_[j]]*m[..., None]).sum(1); g_ = f[et]; g_[band] = np.c_[np.arctan2(ve, ue)*R0_/.0045/200, te_[et]*L_/.09/200][band]; f[et] = g_; tn[et] = np.where(band, 0, (TE[i_[j]]*w).sum(1)/w.sum(1)); ao[et] = (AO[i_[j]]*w).sum(1)/w.sum(1)
if '-v' in OPT:      # check picture: the muscles on the app's man and on the athlete
    r3 = np.random.default_rng(5).integers(60, 255, (128, 3)); r3[127] = 40
    im_ = []
    for pp, ii in ((W, ID), (Q[on], best[on])):
        for ax_, s_ in ((0, 1), (0, -1), (1, 1), (1, -1)):
            o_ = np.zeros((900, 420, 3), np.uint8); dp = pp[:, 1-ax_]*s_*(1 if ax_ == 0 else -1); q = np.argsort(-dp); q = q[dp[q] < np.inf]; X_ = np.clip(210+pp[q, ax_]*470, 0, 419).astype(int); Y_ = np.clip(880-pp[q, 2]*470, 0, 899).astype(int); o_[Y_, X_] = r3[np.minimum(ii[q], 127)]; im_.append(o_)
    cv2.imwrite(f'out/chk_{who}.png', np.vstack([np.hstack(im_[:4]), np.hstack(im_[4:])]))
fr = lambda v: v-np.floor(v)
def h2(p): p = np.stack([fr(p[:, 0]*.1031), fr(p[:, 1]*.1030)], 1); p = p+(p*(p[:, ::-1]+33.33)).sum(1, keepdims=True); return fr((p[:, 0]+p[:, 1])*p[:, 0])
def n2(v): i = np.floor(v); g = v-i; g = g*g*(3-2*g); A = lambda u, t: h2(i+[u, t]); return (A(0, 0)*(1-g[:, 0])+A(1, 0)*g[:, 0])*(1-g[:, 1])+(A(0, 1)*(1-g[:, 0])+A(1, 1)*g[:, 0])*g[:, 1]
f1, f2 = n2(f*200), n2(f*420); fib = (.58+.34*SS(.1, .8, f1))*(.86+.18*f2); fib = fib*(1-tn*.55)+tn*.55*.95
cloth = ~np.isin(nm, ('body', 'face', 'hands')) | (x['foot'] > .5); G = np.zeros((N, N, 3), np.float32); ID_ = np.full((N, N), 127); ID_[yy, xx] = best; G[yy, xx] = np.stack([np.where(on, fib, .6), np.clip(.45+.65*ao, 0, 1), cloth], 1)
M = np.zeros((N, N), bool); M[yy, xx] = True; ix = distance_transform_edt(~M, return_distances=False, return_indices=True); ID_, G = ID_[ix[0], ix[1]], G[ix[0], ix[1]]
L_ = np.unique(ID_); t1 = np.zeros((N, N), np.float32); t2 = t1.copy(); new = ID_.copy()            # smooth borders, and how near the next muscle is
for k in L_: v = cv2.GaussianBlur((ID_ == k).astype(np.float32), (0, 0), 3.2); up_ = v > t1; t2 = np.where(up_, t1, np.maximum(t2, v)); new = np.where(up_, k, new); t1 = np.where(up_, v, t1)
ID_ = new.astype(np.uint8); G[..., 1] *= SS(-.05, .42, t1-t2)*(.5+.5*SS(0, 15, distance_transform_edt(t1-t2 > .25)))       # dark at the border, full in the middle
RELIEF = .62
# relief: what the picture shows in fine light and shade, and the muscles between their borders
im = cv2.resize(cv2.imread(f'skin_{who}.png'), (N, N), interpolation=cv2.INTER_AREA).astype(np.float32).mean(2); base = np.maximum(cv2.GaussianBlur(im, (0, 0), 14), 12); hp = np.clip((cv2.GaussianBlur(im, (0, 0), 1.2)-base)/base, -.6, .6)
T_ = np.stack([Q]); px = np.full((N, N, 3), np.nan, np.float32); px[yy, xx] = Q; mpp = np.nanmedian(np.linalg.norm(np.diff(px, axis=1), axis=2)); print(who, 'mm per texel', round(mpp*1000, 2), 'muscles', (np.unique(ID_) < 68).sum())
bl_ = lambda v, g_: cv2.GaussianBlur(np.float32(v), (0, 0), g_); hm_ = np.zeros((N, N), np.float32); ok_ = hm_ > 1
# the real swelling of each muscle, taken from the skinless man. Each part of the body is smoothed by itself and fades towards its joints, so no step shows where two parts meet.
for k in range(len(SEG)):
    s_ = on & (nm == 'body') & (seg_ == k)
    if not s_.any(): continue
    m_ = np.zeros((N, N), np.float32); v_ = m_.copy(); m_[yy, xx] = s_; v_[yy, xx] = np.where(s_, ht, 0); st_ = np.where(cv2.erode(m_, np.ones((3, 3))) > .5, cv2.dilate(v_, np.ones((3, 3)))-cv2.erode(v_, np.ones((3, 3))), 0) > .012; calm = 1-SS(.05, .6, bl_(cv2.dilate(np.float32(st_), np.ones((13, 13))), 8)); ok_ |= m_ > .5; e_ = 1e-3; nb = lambda g_: bl_(v_, g_)/(bl_(m_, g_)+e_)
    hm_ += np.where(m_ > .5, nb(2.6)-nb(17), 0)*SS(.55, .97, bl_(m_, 9))*calm
hm_ = .007*np.tanh(hm_/.007)
print('  swelling mm', np.percentile(hm_[ok_], (2, 50, 98)).round(4)*1000 if ok_.any() else '-')
sk_ = cv2.imread(f'skin_{who}.png').astype(np.float32)
if ok_.any():      # an even skin tone: large dark patches of the pictures are the light of the studio, not the man
    S_ = sk_.shape[0]; mk = cv2.resize(np.float32(ok_[ix[0], ix[1]]), (S_, S_), interpolation=cv2.INTER_NEAREST); ls = cv2.resize(sk_, (512, 512), interpolation=cv2.INTER_AREA); ms = cv2.resize(np.float32(ok_), (512, 512), interpolation=cv2.INTER_AREA); lo_ = cv2.GaussianBlur(ls*ms[..., None], (0, 0), 7)/(cv2.GaussianBlur(ms, (0, 0), 7)[..., None]+1e-3); tone = np.array([124., 156., 205.]); gain = np.clip((tone/np.maximum(lo_, 20))**.8, .6, 1.9); gain = cv2.resize(gain.astype(np.float32), (S_, S_), interpolation=cv2.INTER_LINEAR); print('  skin tone', tone.round()); sk_ = sk_*(1+(gain-1)*mk[..., None])
if who == 'male':      # his shorts are one dark cloth; light patches came from the background of the pictures
    ms_ = np.zeros((N, N), np.uint8); ms_[yy, xx] = nm == 'shorts'; ms_ = cv2.resize(cv2.dilate(ms_, np.ones((3, 3))), sk_.shape[:2][::-1], interpolation=cv2.INTER_NEAREST) > 0; lu = sk_[ms_].mean(1, keepdims=True); sk_[ms_] = np.minimum(lu, 44+.12*np.maximum(lu-44, 0))*np.array([1.12, 1., .95])*.85
hb_ = cv2.resize(hm_, sk_.shape[:2][::-1], interpolation=cv2.INTER_CUBIC); dk_ = np.clip(-hb_/.0045, 0, 1)[..., None]; lt_ = np.clip(hb_/.0045, 0, 1)[..., None]; sk_ = sk_*(1-dk_*np.array([.20, .18, .14]))*(1+.10*lt_); cv2.imwrite(f'skin2_{who}.png', np.uint8(np.clip(sk_, 0, 255)))
Hm = hm_*RELIEF+np.where(ID_ < 127, cv2.GaussianBlur(G[..., 1], (0, 0), 2.5), 1.)*(1-G[..., 2])*.0010+hp*np.where(G[..., 2] > .5, .0032, .0016)*(1-.0*hp); hd = np.zeros((N, N), np.float32); hd[yy, xx] = np.maximum(x['head'], x['hand']); hd = cv2.GaussianBlur(hd, (0, 0), 3); Hm = Hm*(1-.7*np.clip(hd, 0, 1))
gx, gy = np.gradient(Hm, axis=1)/mpp, np.gradient(Hm, axis=0)/mpp; nz = 1/np.sqrt(gx*gx+gy*gy+1); NR = np.stack([-gx*nz, gy*nz, nz], 2)*.5+.5       # the v of the picture runs upwards
R = lambda v: np.uint8(np.clip(v, 0, 1)*255+.5)
out = www+'/athlete/'; cv2.imwrite(f'{out}{who}-id.png', ID_, [cv2.IMWRITE_PNG_COMPRESSION, 9]); cv2.imwrite(f'{out}{who}-an.webp', R(G)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 82]); cv2.imwrite(f'{out}{who}-nr.webp', R(NR)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 86])
