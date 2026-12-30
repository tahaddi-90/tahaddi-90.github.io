"""Helper bones and soft weights at shoulder and hip, so that raised and turned arms keep their form: rig.py female (after prep.py)
ShoulderMid / HipMid turn half as far as the arm or leg and carry the skin around the joint. ArmRoll1 / ArmRoll2 share out the turning of the upper arm along its length.
All are extra end bones: the Mixamo bones and their names stay as they are."""
import sys, numpy as np, scipy.sparse as sp
who = sys.argv[1]; f = f'mesh_{who}.npz'; z = dict(np.load(f)); N = [str(n) for n in z['names']]; B = 'mixamorig:'
if B+'LeftArmRoll1' in N: sys.exit('already done')
V, T, W, H, E = z['V'].astype(float), z['T'], z['W'].astype(float), z['heads'].astype(float), z['tails'].astype(float); par = [str(p) for p in z['parents']]; I = {n[10:]: i for i, n in enumerate(N)}; SS = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
_, w = np.unique(np.round(V, 5), axis=0, return_inverse=True); w = w.ravel(); n = w.max()+1; cnt = np.bincount(w, minlength=n)
e = np.r_[w[T[:, [0, 1]]], w[T[:, [1, 2]]], w[T[:, [2, 0]]]]; A = sp.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); A = ((A+A.T) > 0).astype(float); A = sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(), 1))@A
P = np.stack([np.bincount(w, V[:, i], n)/cnt for i in range(3)], 1); X = np.stack([np.bincount(w, W[:, i], n)/cnt for i in range(W.shape[1])], 1)
near = np.zeros(n)
for s in ('Left', 'Right'): near = np.maximum(near, 1-SS(.09, .19, np.linalg.norm(P-H[I[s+'Arm']], axis=1)))
near *= X[:, [i for i, k in enumerate(N) if 'Head' in k or 'Neck' in k or 'Hand' in k]].sum(1) < .3
for _ in range(14): X = X*(1-.7*near[:, None])+.7*near[:, None]*(A@X)
# the waist belongs to the pelvis: skin, shorts, trousers and tunic bend at the same height, so that none comes through the other in a deep squat
hz = (H[I['LeftUpLeg']][2]+H[I['RightUpLeg']][2])/2; keep = SS(0, .12, hz+.03-P[:, 2])
for s in ('Left', 'Right'): m = X[:, I[s+'UpLeg']]*(1-keep); X[:, I[s+'UpLeg']] -= m; X[:, I['Hips']] += m
new = []
def bone(name, head, tail, parent): N.append(B+name); par.append(B+parent); new.append((head, tail))
cols = []
for s in ('Left', 'Right'):
    a, fa, sh, sp2 = I[s+'Arm'], I[s+'ForeArm'], I[s+'Shoulder'], I['Spine2']; o = X[:, a].copy(); b = X[:, sh]+X[:, sp2]; m = np.minimum(o, b); k = b > 1e-6
    X[:, a] = o-m; g = np.where(k, 1-m/np.maximum(b, 1e-9), 1); X[:, sh] *= g; X[:, sp2] *= g; cols.append(2*m); bone(s+'ShoulderMid', H[a], H[a]+(H[fa]-H[a])*.2, s+'Shoulder')
    d = H[fa]-H[a]; t = (P-H[a])@d/(d@d); o = X[:, a].copy(); r1 = SS(.12, .5, t); r2 = SS(.5, .92, t); X[:, a] = o*(1-r1); cols += [o*r1*(1-r2), o*r2]; bone(s+'ArmRoll1', H[a]+d*.45, H[a]+d*.6, s+'Arm'); bone(s+'ArmRoll2', H[a]+d*.8, H[a]+d*.95, s+'Arm')
    u, hp = I[s+'UpLeg'], I['Hips']; o = X[:, u].copy(); m = np.minimum(o, X[:, hp]); X[:, u] = o-m; X[:, hp] -= m; cols.append(2*m); bone(s+'HipMid', H[u], H[u]+(H[I[s+'Leg']]-H[u])*.2, 'Hips')
X = np.c_[X, np.stack(cols, 1)]
if who == 'female':     # the lower part of the tunic hangs as one cloth: its weights run softly, so that it does not break open at the bent hip
    pn = [str(k) for k in z['parts']]; q = np.zeros(n); q[w[T[z['part'] == pn.index('tunic')].ravel()]] = 1; q *= 1-SS(hz+.12, hz+.24, P[:, 2]); q *= X[:, [i for i, k in enumerate(N) if 'Arm' in k or 'Hand' in k or 'Shoulder' in k]].sum(1) < .02
    for _ in range(60): X = X*(1-.8*q[:, None])+.8*q[:, None]*(A@X)
# four bones at most for each point, as WebGL uses
o = np.sort(X, 1)[:, -4][:, None]; X = np.where(X >= o, X, 0); X /= X.sum(1, keepdims=True); W = X[w]
if who == 'female':     # looser tunic: eased at the waist, flared and a little longer at the hem (after the review by Codex); the pictures are projected on the shape before that
    pn = [str(k) for k in z['parts']]; tu = np.zeros(len(V), bool); tu[T[z['part'] == pn.index('tunic')].ravel()] = True; arm_ = W[:, [i for i, k in enumerate(N) if 'Arm' in k or 'Hand' in k or 'Shoulder' in k]].sum(1); q = tu*(1-SS(.01, .25, arm_)); ea, he = q*SS(0, .26, 1.27-V[:, 2]), q*SS(0, .17, .965-V[:, 2])
    V2 = V.copy(); V2[:, 0] *= 1+.105*ea; V2[:, 1] *= 1+.115*ea; V2[:, 2] -= .026*he; tr = np.zeros(len(V), bool); tr[T[z['part'] == pn.index('trousers')].ravel()] = True; nn = np.zeros((n, 3)); fn = np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]); [np.add.at(nn, w[T[:, j]], fn) for j in range(3)]; nn /= np.linalg.norm(nn, axis=1, keepdims=True)+1e-12; V2 -= nn[w]*(.022*tr*SS(.76, .83, V[:, 2]))[:, None]       # the trousers stay under the tunic
    z['V2'] = V2.astype(np.float32); J = {k: N.index(B+k) for k in ('LeftUpLeg', 'RightUpLeg', 'LeftHipMid', 'RightHipMid')}
    for a_, b_ in (('LeftUpLeg', 'RightUpLeg'), ('LeftHipMid', 'RightHipMid')):       # both thighs carry the middle of the hem
        l, r_ = W[:, J[a_]].copy(), W[:, J[b_]].copy(); sm = l+r_; f_ = he*.78*(abs(V[:, 0]) < .092); nl = l+(sm*SS(-.092, .092, V[:, 0])-l)*f_; W[:, J[a_]], W[:, J[b_]] = nl, sm-nl
z.update(W=W.astype(np.float32), names=np.array(N), parents=np.array(par), heads=np.r_[H, [h for h, _ in new]].astype(np.float32), tails=np.r_[E, [t for _, t in new]].astype(np.float32)); np.savez_compressed(f, **z); print(who, 'bones', len(N))
