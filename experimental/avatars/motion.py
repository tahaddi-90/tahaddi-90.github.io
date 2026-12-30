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
SEEN = {}; SHIFT = dict(Left=np.zeros(3), Right=np.zeros(3))
HANDS = dict(walking=1.7, running=1.7, lunge=.95, squat=.8, calf_raise=.6, jumping_jack=.55, side_stretch=.5, quad_stretch=.7, idle=.6); FIX = dict(Left=0., Right=0.); CURL = [.35]        # how far free hands close
def solve(F, curl=None, dz={}):
    curl = CURL[0] if curl is None else curl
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
        base = O[sho]+G['Spine2']@d(sho, ar); mv = f[ua][0]-(f[2][0]+R[2]@(Q[ua][0]-Q[2][0])); to = base-O[sho]+mv*S; q0 = base-O[sho]; ang = np.arccos(np.clip(q0@to/np.linalg.norm(q0)/np.linalg.norm(to), -1, 1)); u_ = f[fa][0]-f[ua][0]; u_ /= np.linalg.norm(u_); down = -R[2][:, 2]; el_ = np.degrees(np.arccos(np.clip(u_@down, -1, 1)))
        # the collar bone gives about a quarter of the lifting of the arm, away from the floor only for free arms
        want = np.radians(np.clip((el_-35)*.27, 0, 30))*(1-np.clip((.16-f[ha][0][2])/.06, 0, 1)); g_ = rot(q0, to)
        if want > .02: k_ = u_-q0/np.linalg.norm(q0)*(u_@q0)/np.linalg.norm(q0); k_ = k_/(np.linalg.norm(k_)+1e-6); have = ang*max(0, (to/np.linalg.norm(to)-q0/np.linalg.norm(q0))@k_/(np.linalg.norm(to/np.linalg.norm(to)-q0/np.linalg.norm(q0))+1e-6)); g_ = rot(to, to/np.linalg.norm(to)+k_*np.tan(max(0, want-have)))@g_
        G[sho] = g_@G['Spine2']; a = O[sho]+G[sho]@d(sho, ar); O[ar] = a
        # the hand goes where the app puts it, measured from the shoulder for free arms, from the floor for planted ones
        l1, l2 = np.linalg.norm(d(ar, fo_)), np.linalg.norm(d(fo_, hn)); al = np.linalg.norm(Q[ua][0]-Q[fa][0])+np.linalg.norm(Q[fa][0]-Q[ha][0]); free = a+(f[ha][0]-f[ua][0])*(l1+l2)/al; plant = np.clip((.16-f[ha][0][2])/.06, 0, 1); el_pl = np.clip((.17-max(f[fa][0][2], f[ha][0][2]))/.05, 0, 1); SEEN[s] = a-f[ua][0]*S; t = free*(1-plant)+(f[ha][0]*S+SHIFT[s]+np.array([0, 0, dz.get(s, 0)]))*plant
        t = t*(1-FIX[s])+f[ha][0]*S*FIX[s]      # a hand that rests on a chair, a wall or a bar
        pole = f[fa][0]-(f[ua][0]+f[ha][0])/2; pole = pole+.02*(-f[ua][1][:, 1]) if np.linalg.norm(pole) < .03 else pole; dn = -G['Spine2'][:, 2]; hang = np.clip(((t-a)@dn/(np.linalg.norm(t-a)+1e-6)-.55)/.3, 0, 1)*(1-plant); pole = pole/(np.linalg.norm(pole)+1e-6)*(1-.8*hang)+G['Spine2'][:, 1]*.8*hang      # a hanging arm bends backwards at the elbow, not to the side
        el, wr = ik(a, t, l1, l2, pole)
        if el_pl > 0:       # forearm on the floor: the elbow is under the shoulder where the app puts it, the hand in front of it
            fz = min(f[i][0][2] for i in (fa, ha))*0+.048+dz.get(s, 0); h_ = a[2]-fz; w_ = (f[fa][0]-f[ua][0])*[1, 1, 0]; w_ = w_/(np.linalg.norm(w_)+1e-6); e2 = a+np.array([0, 0, -min(h_, l1)])+w_*np.sqrt(max(0, l1*l1-min(h_, l1)**2)); v_ = (f[ha][0]-f[fa][0])*[1, 1, 0]; v_ /= np.linalg.norm(v_)+1e-6; w2 = e2+v_*l2; el = el*(1-el_pl)+e2*el_pl; el = a+(el-a)/np.linalg.norm(el-a)*l1; wr = wr*(1-el_pl)+w2*el_pl; wr = el+(wr-el)/np.linalg.norm(wr-el)*l2
        O[fo_], O[hn] = el, wr
        put(ar, ua, d(ar, fo_), el-a, Q[fa][0]-Q[ua][0]); put(fo_, fa, d(fo_, hn), wr-el, Q[ha][0]-Q[fa][0]); helpers(G, s); G[hn] = R[ha]@frame2(Q[fi][0]-Q[ha][0], PALM[s])@frame2(d(hn, s+'HandMiddle1'), MYPALM[s]).T
        c = (curl[s] if isinstance(curl, dict) else curl)*(1-plant)
        for n in ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky'):
            g = G[hn]; ax = np.cross(d(s+'HandIndex1', s+'HandPinky1'), d(hn, s+'HandMiddle1')); ax = d(s+'HandPinky1', s+'HandIndex1')*(1 if s == 'Left' else -1)
            if n == 'Thumb' and c > .4:      # the thumb lies over the bent fingers
                t0 = d(s+'HandThumb1', s+'HandThumb3'); t1 = d(s+'HandThumb1', s+'HandIndex2')*.8+MYPALM[s]*.045; g = g@half(np.eye(3), rot(t0, t1)) if c < .7 else g@rot(t0, t1)
            if n == 'Thumb' and c > 1.2:      # a fist: the thumb goes forward beside the index finger, then its two joints lay it across the bent fingers
                t0 = d(s+'HandThumb1', s+'HandThumb3'); q0 = rot(t0, d(s+'HandThumb1', s+'HandIndex1')*.8+MYPALM[s]*.045); g = G[hn]@q0; side = d(s+'HandIndex1', s+'HandPinky1'); side = side/np.linalg.norm(side); a2 = q0.T@np.cross(q0@t0/np.linalg.norm(t0), side)
                for i in (1, 2, 3): g = g@axis(a2, (0, .75, .65)[i-1]); G[f'{s}Hand{n}{i}'] = g
                continue
            if c > 1.2: v = d(f'{s}Hand{n}1', f'{s}Hand{n}3'); ax = np.cross(v, MYPALM[s]); ax = ax/np.linalg.norm(ax)*CS      # in a fist each finger bends straight into the palm
            for i in (1, 2, 3): k = f'{s}Hand{n}{i}'; g = g@axis(ax, (c*(.35 if n == 'Thumb' else (.55, .9, .7)[i-1]) if c < 1.2 else (1.45, 1.6, .9)[i-1])*CS); G[k] = g
    return G, O['Hips']
def swing(g, base, ax): return base@rot(ax, base.T@(g@ax))       # g without its turning around the limb
def half(a, b): q = a.T@b; an = np.arccos(np.clip((np.trace(q)-1)/2, -1, 1)); v = np.array([q[2, 1]-q[1, 2], q[0, 2]-q[2, 0], q[1, 0]-q[0, 1]]); return a if an < 1e-4 else a@axis(v/(np.linalg.norm(v)+1e-9), an/2)
def helpers(G, s):
    if s+'ArmRoll1' not in I: return
    ax = d(s+'Arm', s+'ForeArm'); full = G[s+'Arm']; sw = swing(full, G['Spine2'], ax); G[s+'Arm'] = sw; G[s+'ArmRoll1'] = half(sw, full); G[s+'ArmRoll2'] = full; G[s+'ShoulderMid'] = half(G[s+'Shoulder'], sw); G[s+'HipMid'] = half(G['Hips'], G[s+'UpLeg'])
def frame2(a, n): a = a/np.linalg.norm(a); n = n-a*(a@n); n = n/np.linalg.norm(n); return np.c_[a, n, np.cross(a, n)]
def mean_rot(a, b): U, _, Vt = np.linalg.svd(a+b); return U@Vt
def pose(G, hip, V=pv, W=pw):
    P = {}; Y = np.zeros_like(V)
    for i, n in enumerate(N):
        k = n[10:]; p = N[par[i]][10:] if par[i] >= 0 else None; P[k] = hip if p is None else P[p]+G[p]@(H[i]-H[par[i]]); w = W[:, i:i+1]
        if w.any(): Y += w*((V-H[i])@G[k].T+P[k])
    return Y
CS = 1.
hw_ = {s: z['W'][:, [i for i, n in enumerate(N) if s+'Hand' in n]].sum(1) for s in LIMB}; k_h = np.flatnonzero((hw_['Left'] > .9) | (hw_['Right'] > .9))[::3]; HV, HW = z['V'][k_h].astype(float), z['W'][k_h]; fw_ = z['W'][:, [i for i, n in enumerate(N) if 'ForeArm' in n]].sum(1); k_f = np.flatnonzero(fw_ > .7)[::3]; HV2, HW2 = z['V'][k_f].astype(float), z['W'][k_f]; HS = np.where(hw_['Left'][k_h] > .9, 'Left', 'Right'); k_b = np.flatnonzero(hw_['Left']+hw_['Right'] < .02)[::11]; BV, BW = z['V'][k_b].astype(float), z['W'][k_b]
# palm side of the hands: in the app the one that lies on the floor in a push-up; here from the knuckles (index to little finger) and the thumb
f0 = [fr(q) for q in D['clips']['pushup']['F'][0]]; PALM = {s: (f0[LIMB[s][2]][1]@Q[LIMB[s][2]][1].T).T@np.array([0, 0, -1.]) for s in LIMB}; MYPALM = {}
for s in LIMB:
    n = np.cross(d(s+'Hand', s+'HandMiddle1'), d(s+'HandIndex1', s+'HandPinky1')); n /= np.linalg.norm(n); MYPALM[s] = n*np.sign(n@(d(s+'Hand', s+'HandThumb3')-d(s+'Hand', s+'HandIndex1')))
    print('  palm', s, PALM[s].round(2), MYPALM[s].round(2))
# the fingers must close towards the palm: the side on which the tips come nearer to the thigh side of the hand
T = {}; cols = np.array([[*q['o'], *q['s'], *q['u'], *q['v']] for q in D['Q']])
clips = dict(D['clips']); idle = [cols.copy() for _ in range(41)]
out = {}
def lean(q):
    # forearms on the floor: the athlete's upper arm is a little shorter than the app's, so the whole body turns about the toes until the elbows touch
    a = np.array(q, float); el = [LIMB[s][1] for s in LIMB if max(a[LIMB[s][1], 1], a[LIMB[s][2], 1]) < .14 and a[LIMB[s][0], 1] > .2]
    if not el: return q
    dz = 0.
    for _ in range(12):
        G, h = solve(a, dz=dict(Left=dz, Right=dz)); y = pose(G, h, HV2, HW2); b = pose(G, h, BV, BW); gap = y[:, 2].min()-b[b[:, 1] > b[:, 1].max()-.35][:, 2].min()
        if abs(gap) < .004: break
        dz -= gap       # first the arm alone; what the arm cannot reach is done by the body
        G, h = solve(a, dz=dict(Left=dz, Right=dz)); y = pose(G, h, HV2, HW2); gap = y[:, 2].min()-b[b[:, 1] > b[:, 1].max()-.35][:, 2].min()
        if gap < .004: break
        dz += gap; gap *= .8
        ti = min((11, 19), key=lambda i: a[i, 0]); pv = np.array([a[ti, 0], 0, 0]); an = -np.arctan2(gap/S, abs(a[el[0], 0]-pv[0]))*(1 if a[el[0], 0] > pv[0] else -1); rr = axis([0, 0, 1], an); b_ = a.reshape(-1, 4, 3).copy(); b_[:, 0] = (b_[:, 0]-pv)@rr.T+pv; b_[:, 1:] = b_[:, 1:]@rr.T
        a = b_.reshape(-1, 12)
    return a
def run(name, F, t, res=None):
    CURL[0] = HANDS.get(name, .35)
    F = F or [cols]*len(res); todo = [] if res else F; res = res or []
    # hands that stay on the floor: moved with the shoulders of the athlete, whose back is shorter or longer than the app's (one place for the whole clip)
    for s in LIMB: SHIFT[s] = np.zeros(3)
    if todo:
        q_ = []
        for q in todo[::3]: solve(q); q_.append({s: SEEN[s].copy() for s in LIMB})
        for s in LIMB: SHIFT[s] = np.mean([v[s] for v in q_], 0)*[1, 1, 0]
    for q in todo:
        q = lean(q)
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
        helpers(G, s)
    return G, H[I['Hips']].copy()
run('idle', None, 4., [breathe(k) for k in range(41)])
for n, c in clips.items(): run(n, c['F'], c['t'])
np.savez_compressed(f'motion_{who}.npz', clips=['idle', *clips], **out); print(who, 'clips', len(clips)+1)
