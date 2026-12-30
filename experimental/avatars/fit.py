"""Fits the MakeHuman body to the 4 views: joints first, then the outline of every slice."""
import numpy as np
from PIL import Image
from mh import *
A = 'macrodetails/'
# pixel data measured on refs/*.jpg (1344 x 756).  c: middle line of front, side a (faces right, seen from his/her right), back, side b
C = dict(
 female=dict(T={A+'caucasian-female-young': .85, A+'african-female-young': .15, A+'universal-female-young-averagemuscle-averageweight': 1, 'head/head-oval': .3},
   cx=168.0, bx=840.0, right=(1170.0, +1), left=(510.0, -1), H=1.68, top=30, sole=733,   # right view faces image right
   # joint: (|x| px from the middle, y px, forward px from the side middle line)
   J=dict(Hips=(0,335,2),Spine=(0,300,2),Spine1=(0,262,-2),Spine2=(0,205,-6),Neck=(0,143,-10),Head=(0,112,-9),HeadTop=(0,38,-7),
          Shoulder=(12,155,2),Arm=(66,166,-4),ForeArm=(92,268,-2),Hand=(117,366,20),UpLeg=(40,350,0),Leg=(47,515,8),Foot=(56,683,-14),ToeBase=(64,718,28))),
 male=dict(T={A+'caucasian-male-young': 1, A+'universal-male-young-maxmuscle-averageweight': 1},
   cx=222.5, bx=796.0, right=(507.0, +1), left=(1138.0, -1), H=1.82, top=41, sole=729,
   J=dict(Hips=(0,330,0),Spine=(0,298,2),Spine1=(0,258,0),Spine2=(0,205,-8),Neck=(0,143,-14),Head=(0,112,-6),HeadTop=(0,41,-6),
          Shoulder=(14,160,4),Arm=(77,176,-12),ForeArm=(102,285,-10),Hand=(117,378,26),UpLeg=(38,345,0),Leg=(51,520,-3),Foot=(63,682,-22),ToeBase=(74,716,30))))
SS = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((np.asarray(x, float)-a)/(b-a), 0, 1))

class Views:
    def __init__(s, who, folder):
        c = C[who]; s.c = c; s.who = who; s.I = Image.open(f'{folder}/{who}.jpg').convert('RGB'); a = np.asarray(s.I).astype(int)
        s.rgb = a; s.m = abs(a - np.median(a[:, :15].reshape(-1, 3), 0)).sum(2) > 55; s.k = c['H'] / (c['sole'] - c['top'] + 6)   # metres per pixel (hair and hijab above the skull)
    z = lambda s, y: (s.c['sole'] - np.asarray(y, float)) * s.k
    y = lambda s, z: s.c['sole'] - np.asarray(z, float) / s.k
    def px(s, view, P):
        """points -> image x, y and the depth towards the camera"""
        P = np.asarray(P, float); y = s.y(P[..., 2])
        if view == 'front': return s.c['cx'] + P[..., 0]/s.k, y, -P[..., 1]
        if view == 'back': return s.c['bx'] - P[..., 0]/s.k, y, P[..., 1]
        c, f = s.c[view]; return c - f*P[..., 1]/s.k, y, (-P[..., 0] if view == 'right' else P[..., 0])
    def runs(s, y):
        r = s.m[int(np.clip(round(float(y)), 0, 755))]; d = np.flatnonzero(np.diff(np.r_[0, r.astype(int), 0])); return [(a, b) for a, b in zip(d[::2], d[1::2]) if b-a > 5]
    def run(s, y, x, tol=6):
        for a, b in s.runs(y):
            if a - tol <= x <= b + tol: return a, b

def joints(V, M):
    """bones of the photo"""
    p = lambda n, sg=0: np.array([sg*V.c['J'][n][0]*V.k, -V.c['J'][n][2]*V.k, V.z(V.c['J'][n][1])]); b = {}
    ch = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'HeadTop']
    for i in range(6): b[B+ch[i]] = (p(ch[i]), p(ch[i+1]))
    for sg, S in ((1, 'Left'), (-1, 'Right')):
        for a, e in (('Shoulder', 'Arm'), ('Arm', 'ForeArm'), ('ForeArm', 'Hand'), ('UpLeg', 'Leg'), ('Leg', 'Foot'), ('Foot', 'ToeBase')): b[B+S+a] = (p(a, sg), p(e, sg))
    return b

def fit(who, folder='refs'):
    V = Views(who, folder); M = body(C[who]['T']); J = joints(V, M); G, O, S = {}, {}, {}; ob = M['bones']; nb = {}
    sc = np.mean([np.linalg.norm(np.subtract(*J[B+k]))/np.linalg.norm(ob[B+k]['tail']-ob[B+k]['head']) for k in ('LeftUpLeg', 'LeftLeg', 'LeftForeArm')]); print(who, 'size', round(sc, 3))
    for k in M['names']:
        p = ob[k]['parent']; d0 = ob[k]['tail'] - ob[k]['head']
        if k in J:
            h, t = J[k]; G[k] = rot(d0, t-h); S[k] = np.linalg.norm(t-h)/np.linalg.norm(d0)
            if 'Hips' in k or 'Spine' in k or 'Neck' in k or 'Head' in k: S[k] = np.linalg.norm(t-h)/np.linalg.norm(d0); 
        else: h = O[p] + G[p] @ (ob[k]['head'] - ob[p]['head']) * sc if p.endswith('Hand') or 'Hand' in p else J[p][1]; G[k] = G[p] if 'Toe' not in k else rot(d0, np.array([d0[0], d0[1], 0])); S[k] = sc
        O[k] = h; nb[k] = dict(head=h, tail=h + G[k] @ d0 * S[k], parent=p)
    Y = np.zeros_like(M['V'])
    for i, k in enumerate(M['names']):
        w = M['W'][:, i:i+1]; d = ob[k]['tail']-ob[k]['head']; d = d/np.linalg.norm(d); q = M['V'] - ob[k]['head']; al = (q @ d)[:, None]*d
        Y += w*(((q-al)*sc + al*S[k]) @ G[k].T + O[k])
    N0 = M['W'].sum(1) == 0; Y[N0] = M['V'][N0]*sc
    M['bones'] = nb; M['V'] = Y; M['sc'] = sc; return V, M

def group(M, *keys): return M['W'][:, [i for i, k in enumerate(M['names']) if any(q in k for q in keys)]].sum(1)

def outline(V, Y, F, free, views, rounds=10, stiff=6., reach=26, show=None):
    """pulls the points on the outline of the model to the outline of the photo; everything between follows smoothly.
    free: points whose outline is not used (hands, shoes, places covered by clothes)"""
    import cv2, scipy.sparse as sp
    from scipy.sparse.linalg import splu
    n = len(Y); Y = Y.copy(); u = np.unique(F); e = np.unique(np.sort(np.r_[F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 3]], F[:, [3, 0]]], 1), axis=0); e = e[e[:, 0] != e[:, 1]]
    A = sp.coo_matrix((np.ones(len(e)*2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); d = np.maximum(np.asarray(A.sum(1)).ravel(), 1); L = sp.eye(n)-sp.diags(1/d)@A; LL = (L.T@L).tocsc()
    S = 3; T = {}
    def contour(m):
        m = cv2.GaussianBlur(m, (0, 0), 1.2*S/2); c, _ = cv2.findContours((m > 127).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE); P = []; N = []
        for q in c:
            if len(q) < 60: continue
            p = q[:, 0].astype(float); t = np.roll(p, -5, 0)-np.roll(p, 5, 0); t /= np.linalg.norm(t, axis=1, keepdims=True)+1e-9; P.append(p); N.append(np.c_[t[:, 1], -t[:, 0]])
        return np.concatenate(P)/S, np.concatenate(N)
    from scipy.spatial import cKDTree
    span = {}
    for v in views:
        c = {'front': V.c['cx'], 'back': V.c['bx']}.get(v) or V.c[v][0]; m = np.uint8(V.m)*255; q = np.zeros_like(m); a, b = int(c-150), int(c+150); 
        if v in ('right', 'left'): a, b = int(c-75), int(c+75)
        q[:, max(a, 0):b] = m[:, max(a, 0):b]; span[v] = (a, b); q = cv2.resize(q, None, fx=S, fy=S, interpolation=cv2.INTER_LINEAR); P, N = contour(q); T[v] = (cKDTree(P), P, N)
    for r in range(rounds):
        W = np.zeros((n, 3)); B = np.zeros((n, 3)); err = []
        for v in views:
            x, y, _ = V.px(v, Y); im = np.zeros((756*S, 1344*S), np.uint8); q = np.stack([x, y], -1)[F]; cv2.fillPoly(im, [], 0)
            for t in np.round(q*S).astype(np.int32): cv2.fillConvexPoly(im, t, 255)
            C, CN = contour(im); dd, j = cKDTree(C).query(np.c_[x, y]); on = np.zeros(n, bool); on[u] = 1; on &= (dd < .9) & ~free; i = np.flatnonzero(on); k, P, N = T[v]
            D, h = k.query(np.c_[x, y][i], 40); ok = ((N[h]*CN[j[i]][:, None]).sum(-1) > .6); D = np.where(ok, D, 1e3); g = D.argmin(1); D = D[np.arange(len(i)), g]; h = h[np.arange(len(i)), g]; ok = (D < reach) & (P[h, 1] < 660); i, h, D = i[ok], h[ok], D[ok]; err.append(np.median(D))
            dx = (P[h, 0]-x[i])*V.k; dz = -(P[h, 1]-y[i])*V.k
            if v in ('front', 'back'): ax = 0; dx = dx if v == 'front' else -dx
            else: ax = 1; dx = -V.c[v][1]*dx
            np.add.at(W, (i, ax), 1.); np.add.at(B, (i, ax), dx); np.add.at(W, (i, 2), .6); np.add.at(B, (i, 2), .6*dz)
        print('  outline', r, np.round(err, 2))
        for a in range(3):
            K = splu((LL*stiff*(1 if r < rounds*.6 else .35) + sp.diags(W[:, a]+.004)).tocsc()); Y[:, a] += K.solve(B[:, a])*.9
    return Y
