"""Which muscle lies under each point of the athlete: muscles.py <who> ../../www/man.bin -> mus_<who>.npz
The anatomical man of the app knows the muscle under every point of his skin. Each point of the athlete takes the muscle of the point at the same place on the same bone."""
import sys, gzip, struct, json, numpy as np
from scipy.spatial import cKDTree
who = sys.argv[1]; a = gzip.open(sys.argv[2]).read(); l = struct.unpack('<I', a[:4])[0]; h = json.loads(a[4:4+l]); n = h['n']; o = 4+l
def rd(t, k):
    global o
    b = np.dtype(t).itemsize*k; v = np.frombuffer(a, t, k, o); o += b; return v
P = rd('<i2', 3*n).reshape(-1, 3).astype(float); V = rd('<i2', 3*n); X = rd('<i2', 2*n); I = rd('<u4', h['t']); N = rd('i1', 3*n).reshape(-1, 3)/127.; bi = rd('u1', 4*n).reshape(-1, 4); bw = rd('u1', 4*n).reshape(-1, 4); ao = rd('u1', n); gr = rd('u1', n); kd = rd('u1', n); i1 = rd('u1', n)
z = np.load(f'mesh_{who}.npz'); B = 'mixamorig:'; nm = [str(k)[len(B):] for k in z['names']]; H = dict(zip(nm, z['heads'])); T = dict(zip(nm, z['tails']))
P = P/16000; Q = h['Q']; R0 = lambda i: np.array(Q[i]['o'])
unit = lambda v: v/np.linalg.norm(v)
def frame(head, tail, front): d = unit(tail-head); f = unit(front-d*(front@d)); return np.stack([d, f, np.cross(d, f)])
mf, af = np.array([1., 0, 0]), np.array([0, -1., 0])       # the front of the app's man is +x, of the athlete -y
def seg(mh, mt, ah, at, r): A, C_ = frame(mh, mt, mf), frame(ah, at, af); s = np.linalg.norm(at-ah)/np.linalg.norm(mt-mh); return lambda p: ah+((p-mh)@A.T*np.array([s, r, r]))@C_
r = 1.08 if who == 'male' else .98; S = {}; up = lambda y: np.array([0., y, 0]); mid = lambda k: (H['Left'+k]+H['Right'+k])/2
hip, sh = mid('UpLeg'), mid('Arm'); trunk = seg(up(.94), up(1.44), hip, sh, r); w0 = H['LeftArm'][0]/.18
TR = lambda p: (lambda q: q*np.array([1, 1, 1]))(trunk(p)); S.update({i: TR for i in (0, 1, 2, 3, 22, 23)})
for sd, L, o_ in (('Right', 0, 4), ('Left', 8, 4)):         # the app's z>0 side is the right of the athlete
    for i, a_, b_ in ((4+L, 'Arm', 'ForeArm'), (5+L, 'ForeArm', 'Hand'), (9+L, 'UpLeg', 'Leg'), (10+L, 'Leg', 'Foot')): S[i] = seg(R0(i), R0(i+1), H[sd+a_], H[sd+b_], r)
    e = L//8; S[20+e] = S[26+e] = S[5+L]; S[24+e] = S[9+L]; S[28+e] = S[10+L]
W = np.zeros_like(P); t_ = np.zeros(n)
for j in range(4):
    for i in np.unique(bi[:, j]):
        k = (bi[:, j] == i) & (bw[:, j] > 0)
        if i in S and k.any(): W[k] += bw[k, j][:, None]*S[i](P[k]); t_[k] += bw[k, j]
ok = (t_ > 150) & (i1 < 200); W = W/np.maximum(t_, 1)[:, None]; W0, I0 = W[ok], i1[ok]; MN = np.stack([-N[:, 2], -N[:, 0], N[:, 1]], 1)[ok]
F = z['T']; Vt = z['V']; fn = np.cross(Vt[F[:, 1]]-Vt[F[:, 0]], Vt[F[:, 2]]-Vt[F[:, 0]]); vn = np.zeros_like(Vt); [np.add.at(vn, F[:, j], fn) for j in range(3)]; vn /= np.linalg.norm(vn, axis=1, keepdims=True)+1e-12
d, j = cKDTree(np.c_[W0, MN*.07]).query(np.c_[Vt, vn*.07], 9); id_ = np.full(len(Vt), 127); near = np.exp(-(d/.02)**2)+1e-6
best = np.zeros((len(Vt), 128)); [np.add.at(best, (np.arange(len(Vt)), np.minimum(I0[j[:, c]], 127)), near[:, c]) for c in range(9)]; id_ = best.argmax(1); id_[(id_ > 67)] = 127
parts = [str(k) for k in z['parts']]; vp = np.zeros(len(Vt), int); vp[F.ravel()] = np.repeat(z['part'], 3); on = np.isin(vp, [parts.index(k) for k in ('body', 'shorts', 'tunic', 'trousers') if k in parts]); wn = [str(k)[len(B):] for k in z['names']]
on &= z['W'][:, [i for i, k in enumerate(wn) if 'Hand' in k or 'Head' in k or 'Toe' in k or 'Foot' in k]].sum(1) < .5; id_[~on] = 127
np.savez_compressed(f'mus_{who}.npz', id=id_.astype(np.uint8)); print(who, 'muscles', len(np.unique(id_))-1, 'points', int((id_ < 127).sum()), 'of', len(id_), 'distance cm', (np.median(d[on, 0])*100).round(1))
