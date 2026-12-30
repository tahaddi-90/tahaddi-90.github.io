"""The app's own exercises on the Mixamo skeleton: motion.py female moves.json -> motion_female.npz (rotation of every bone in world axes and the place of the hips)"""
import sys, json, numpy as np
from mh import rot, axis, B
who = sys.argv[1]; D = json.load(open(sys.argv[2])); z = np.load(f'mesh_{who}.npz'); N = [str(n) for n in z['names']]; H = z['heads'].astype(float); E = z['tails'].astype(float); par = [N.index(p) if p else -1 for p in z['parents']]; I = {n[10:]: i for i, n in enumerate(N)}
A = np.array([[0, 0, -1], [-1, 0, 0], [0, 1, 0]], float)        # app (x forward, y up, z right) -> here
def fr(q): o, s, u, v = np.asarray(q, float).reshape(4, 3); U, _, Vt = np.linalg.svd(np.c_[s, u, v]); return A@o, A@(U@Vt)
Q = [fr([*q['o'], *q['s'], *q['u'], *q['v']]) for q in D['Q']]
SRC = dict(Hips=0, Spine=0, Spine1=1, Spine2=2, Neck=2, Head=3)
LIMB = dict(Right=(4, 5, 6, 7, 9, 10, 11), Left=(12, 13, 14, 15, 17, 18, 19)); d = lambda a, b: H[I[b]]-H[I[a]]
leg = np.linalg.norm(d('LeftUpLeg', 'LeftLeg'))+np.linalg.norm(d('LeftLeg', 'LeftFoot')); aleg = np.linalg.norm(Q[17][0]-Q[18][0])+np.linalg.norm(Q[18][0]-Q[19][0]); S = leg/aleg; print(who, 'scale', round(S, 3))
wsel = np.random.default_rng(0).permutation(len(z['V']))[:5000]; pv, pw = z['V'][wsel].astype(float), z['W'][wsel]
def ik(a, t, l1, l2, pole):
    r = t-a; L = np.clip(np.linalg.norm(r), abs(l1-l2)+.02, (l1+l2)*.999); r = r/np.linalg.norm(r); p = pole-r*(pole@r); p /= np.linalg.norm(p)+1e-9; c = (l1*l1+L*L-l2*l2)/(2*l1*L); return a+l1*(r*c+p*np.sqrt(max(0, 1-c*c))), a+r*L
def solve(F, curl=.35, dz={}):
    f = [fr(q) for q in F]; R = [f[i][1]@Q[i][1].T for i in range(20)]; G = {}; O = {}
    hip = f[0][0]*S; G['Hips'] = R[0]; O['Hips'] = hip-R[0]@((Q[0][0]*S-H[I['Hips']])*[0, 1, 0])*0
    # the hip joints decide the place of the pelvis
    m = (H[I['LeftUpLeg']]+H[I['RightUpLeg']])/2-H[I['Hips']]; O['Hips'] = (f[9][0]+f[17][0])/2*S-R[0]@m
    for k in ('Spine', 'Spine1', 'Spine2', 'Neck', 'Head'):
        p = N[par[I[k]]][10:]; O[k] = O[p]+G[p]@d(p, k); G[k] = R[SRC[k]]
    G['Neck'] = mean_rot(R[2], R[3])
    for s, (ua, fa, ha, fi, th, sh, fo) in LIMB.items():
        up, lo_, ft, toe = s+'UpLeg', s+'Leg', s+'Foot', s+'ToeBase'; a = O['Hips']+G['Hips']@d('Hips', up); t = f[fo][0]*S; pole = f[sh][0]-(f[th][0]+f[fo][0])/2; pole = pole if np.linalg.norm(pole) > .02 else f[th][1]@np.array([0, 1, 0]); pole = pole+.02*(f[th][1][:, 1]); l1, l2 = np.linalg.norm(d(up, lo_)), np.linalg.norm(d(lo_, ft)); kn, an = ik(a, t, l1, l2, pole); O[up], O[lo_], O[ft] = a, kn, an
        def put(k, src, d0, d1, q0): r0 = rot(d0, q0); g = R[src]@r0; G[k] = rot(g@d0, d1)@g
        put(up, th, d(up, lo_), kn-a, Q[sh][0]-Q[th][0]); put(lo_, sh, d(lo_, ft), an-kn, Q[fo][0]-Q[sh][0]); yaw = axis([0, 0, 1], 0); G[ft] = R[fo]; G[toe] = R[fo]
        sho, ar, fo_, hn = s+'Shoulder', s+'Arm', s+'ForeArm', s+'Hand'; O[sho] = O['Spine2']+G['Spine2']@d('Spine2', sho)
        # shoulder girdle: raised with the arm, as far as the app raises its shoulder joint
        base = O[sho]+G['Spine2']@d(sho, ar); mv = f[ua][0]-(f[2][0]+R[2]@(Q[ua][0]-Q[2][0])); G[sho] = rot(base-O[sho], base-O[sho]+mv*S)@G['Spine2']; a = O[sho]+G[sho]@d(sho, ar); O[ar] = a
        # the hand goes where the app puts it, measured from the shoulder for free arms, from the floor for planted ones
        l1, l2 = np.linalg.norm(d(ar, fo_)), np.linalg.norm(d(fo_, hn)); al = np.linalg.norm(Q[ua][0]-Q[fa][0])+np.linalg.norm(Q[fa][0]-Q[ha][0]); free = a+(f[ha][0]-f[ua][0])*(l1+l2)/al; plant = np.clip((.16-f[ha][0][2])/.06, 0, 1); el_pl = np.clip((.10-f[fa][0][2])/.05, 0, 1); t = free*(1-plant)+(f[ha][0]*S+np.array([0, 0, dz.get(s, 0)]))*plant
        pole = f[fa][0]-(f[ua][0]+f[ha][0])/2; pole = pole+.02*(-f[ua][1][:, 1]) if np.linalg.norm(pole) < .03 else pole; el, wr = ik(a, t, l1, l2, pole); O[fo_], O[hn] = el, wr
        put(ar, ua, d(ar, fo_), el-a, Q[fa][0]-Q[ua][0]); put(fo_, fa, d(fo_, hn), wr-el, Q[ha][0]-Q[fa][0]); G[hn] = R[ha]@frame2(Q[fi][0]-Q[ha][0], PALM[s])@frame2(d(hn, s+'HandMiddle1'), MYPALM[s]).T
        c = curl*(1-plant)
        for n in ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky'):
            g = G[hn]; ax = np.cross(d(s+'HandIndex1', s+'HandPinky1'), d(hn, s+'HandMiddle1')); ax = d(s+'HandPinky1', s+'HandIndex1')*(1 if s == 'Left' else -1)
            for i in (1, 2, 3): k = f'{s}Hand{n}{i}'; g = g@axis(ax, c*(.35 if n == 'Thumb' else (.55, .9, .7)[i-1])*CS); G[k] = g
    return G, O['Hips']
def frame2(a, n): a = a/np.linalg.norm(a); n = n-a*(a@n); n = n/np.linalg.norm(n); return np.c_[a, n, np.cross(a, n)]
def mean_rot(a, b): U, _, Vt = np.linalg.svd(a+b); return U@Vt
def pose(G, hip, V=pv, W=pw):
    P = {}; Y = np.zeros_like(V)
    for i, n in enumerate(N):
        k = n[10:]; p = N[par[i]][10:] if par[i] >= 0 else None; P[k] = hip if p is None else P[p]+G[p]@(H[i]-H[par[i]]); w = W[:, i:i+1]
        if w.any(): Y += w*((V-H[i])@G[k].T+P[k])
    return Y
CS = 1.
hw_ = {s: z['W'][:, [i for i, n in enumerate(N) if s+'Hand' in n]].sum(1) for s in LIMB}; k_h = np.flatnonzero((hw_['Left'] > .9) | (hw_['Right'] > .9))[::3]; HV, HW = z['V'][k_h].astype(float), z['W'][k_h]; HS = np.where(hw_['Left'][k_h] > .9, 'Left', 'Right'); k_b = np.flatnonzero(hw_['Left']+hw_['Right'] < .02)[::11]; BV, BW = z['V'][k_b].astype(float), z['W'][k_b]
# palm side of the hands: in the app the one that lies on the floor in a push-up; here from the knuckles (index to little finger) and the thumb
f0 = [fr(q) for q in D['clips']['pushup']['F'][0]]; PALM = {s: (f0[LIMB[s][2]][1]@Q[LIMB[s][2]][1].T).T@np.array([0, 0, -1.]) for s in LIMB}; MYPALM = {}
for s in LIMB:
    n = np.cross(d(s+'Hand', s+'HandMiddle1'), d(s+'HandIndex1', s+'HandPinky1')); n /= np.linalg.norm(n); MYPALM[s] = n*np.sign(n@(d(s+'Hand', s+'HandThumb3')-d(s+'Hand', s+'HandIndex1')))
    print('  palm', s, PALM[s].round(2), MYPALM[s].round(2))
# the fingers must close towards the palm: the side on which the tips come nearer to the thigh side of the hand
T = {}; cols = np.array([[*q['o'], *q['s'], *q['u'], *q['v']] for q in D['Q']])
clips = dict(D['clips']); idle = [cols.copy() for _ in range(41)]
out = {}
def run(name, F, t, res=None):
    F = F or [cols]*len(res); todo = [] if res else F; res = res or []
    for q in todo:
        g = solve(q); a = np.array(q); pl = {s: 1.*(a[LIMB[s][2], 1] < .16) for s in LIMB}
        if any(pl.values()):       # hands on the floor really touch it, as the feet and knees do
            for _ in range(2):
                y = pose(*g, HV, HW); fl = pose(*g, BV, BW)[:, 2].min(); dz = {s: (dz[s] if _ else 0)-(y[HS == s][:, 2].min()-fl)*pl[s] for s in LIMB}; g = solve(q, dz=dz)
        res.append(g)
    hips = np.array([r[1] for r in res]); air = []
    for (G, h), q in zip(res, F): air.append(min(np.array(q)[[11, 19, 6, 14, 10, 18], 1])*S)
    lows = np.array([pose(G, h)[:, 2].min() for G, h in res]); fl = np.array(air); jump = name in ('jumping_jack', 'running'); base = fl.min(); up = np.maximum(fl-base, 0) if jump else 0; hips[:, 2] += -lows+up
    if len(hips) > 6: hips[:, 2] = np.convolve(np.pad(hips[:, 2], 1, 'edge'), [.25, .5, .25], 'valid')
    R = np.zeros((len(F), len(N), 3, 3))
    for i, (G, _) in enumerate(res):
        for j, n in enumerate(N): R[i, j] = G[n[10:]]
    out[name+'_R'] = R.astype(np.float32); out[name+'_H'] = hips.astype(np.float32); out[name+'_t'] = t
def finger_sign():
    global CS
    r = {}
    for CS in (1., -1.):
        G, h = solve(cols, 1.); P = {}
        for i, n in enumerate(N): k = n[10:]; p = N[par[i]][10:] if par[i] >= 0 else None; P[k] = h if p is None else P[p]+G[p]@(H[i]-H[par[i]])
        r[CS] = np.linalg.norm(P['LeftHandMiddle3']-P['LeftHandThumb3'])
    CS = min(r, key=r.get)
finger_sign()
# idle: the standing pose of the pictures with quiet breathing
def breathe(k):
    a = np.sin(2*np.pi*k/40); G = {n[10:]: np.eye(3) for n in N}; up = axis([1, 0, 0], .012*a)
    for n in ('Spine2', 'LeftShoulder', 'RightShoulder', 'Neck'): G[n] = up
    G['Neck'] = np.eye(3)
    for s, sg in (('Left', 1), ('Right', -1)):
        r = axis([0, 1, 0], -sg*.02*(1+a))
        for q in ('Arm', 'ForeArm', 'Hand'): G[s+q] = r
        for n in ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky'):
            g = r; ax = d(s+'HandPinky1', s+'HandIndex1')*(1 if s == 'Left' else -1)
            for i in (1, 2, 3): g = g@axis(ax, CS*.4*(.3 if n == 'Thumb' else (.5, .9, .7)[i-1])); G[f'{s}Hand{n}{i}'] = g
    return G, H[I['Hips']].copy()
run('idle', None, 4., [breathe(k) for k in range(41)])
for n, c in clips.items(): run(n, c['F'], c['t'])
np.savez_compressed(f'motion_{who}.npz', clips=['idle', *clips], **out); print(who, 'clips', len(clips)+1)
