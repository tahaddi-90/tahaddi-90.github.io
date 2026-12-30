"""Every move of the app on the athletes, small enough for the phone: moves.py female moves.json all0.npz all1.npz ... -> ../../www/athlete/<who>-mv.bin
The bone turns come from motion.py. Each move is kept as whole numbers: 12 pictures a second, turns of the bones against their parents, fingers only when they move."""
import os, sys, json, struct, time, numpy as np, multiprocessing as mp
who = sys.argv[1]; files = [a for a in sys.argv[3:] if a != 'check']; src = open('motion.py').read(); exec(compile(src[:src.index("run('idle'")], 'motion.py', 'exec'))
A_ = [np.load(f) for f in files]; same = json.loads(str(A_[0]['same'])); META = {}; FR = {}
for a in A_:
    for k, v in json.loads(str(a['meta'])).items(): META[k] = v; FR[k] = a['F:'+k].astype(float)
names = list(META); DD = json.load(open(os.path.join(os.path.dirname(sys.argv[2]), 'D.json')))      # what each move holds: capture_defs.py
# lowest place of the app's own body, so that jumps, boxes and bars keep their height
def low(q):
    f = [fr(x) for x in q]; pt = []
    for i in (11, 19): r = f[i][1]@Q[i][1].T; pt += [f[i][0]+r@np.array([0, -.13, -.065]), f[i][0]+r@np.array([0, .05, -.065])]
    m = min(p[2] for p in pt)
    for i, r in ((10, .055), (18, .055), (6, .035), (14, .035), (5, .045), (13, .045), (0, .11), (1, .11), (2, .11), (3, .10), (9, .09), (17, .09)): m = min(m, f[i][0][2]-r)
    return m
GRIPK = ('bell', 'kb', 'bar', 'band', 'cab', 'towel', 'gp', 'rods')
def one(k):
    t, fy, hop = META[k]; F = FR[k]; d = DD.get(k, {}); b = d.get('bell') or d.get('kb'); both = any(d.get(x) for x in ('bar', 'towel', 'cab')) or b in ('2', 'LR'); CUR = {}; bd = [x for v in d.get('band') or [] for x in v if isinstance(x, str)]
    for s, l in (('Right', 'L'), ('Left', 'R')):      # the letters of the app count from the other side
        still = np.ptp(F[:, LIMB[s][2], :3], axis=0).max() < .02 and F[0, LIMB[s][2], 1] > .2
        hold = both or b == l or ('hl' if l == 'L' else 'hr') in bd or d.get('hs') or d.get('gp') and not d.get('gear') and not b
        FIX[s] = 1. if still and (d.get('chair') or d.get('rods') or d.get('gear')) and not hold or d.get('hs') and d.get('rods') else 0.
        CUR[s] = 1.45 if hold and not d.get('palm') else 1.7 if d.get('cyc') else .12 if FIX[s] else HANDS.get(k, 1.45 if k[:2] in ('m_', 's_', 'b_', 'r_') or k in ('hknee', 'f_rope') else .35)
    CURL[0] = CUR
    for s in LIMB: SHIFT[s] = np.zeros(3)
    F = F[:, :20]; q_ = []
    for q in F[::4]: solve(q); q_.append({s: SEEN[s].copy() for s in LIMB})
    for s in LIMB: SHIFT[s] = np.mean([v[s] for v in q_], 0)*[1, 1, 0]
    # an even number of pictures over the time
    n = max(8, min(48, round(t*12))); ix = np.linspace(0, len(F)-1, n+1); res = []; up = []
    for x in ix:
        i = int(x); w = x-i; q = F[i]*(1-w)+F[min(i+1, len(F)-1)]*w; q = lean(q); g = solve(q); a = q; pl = {s: 1.*(a[LIMB[s][2], 1] < .16) for s in LIMB}
        if any(pl.values()):
            for _ in range(2):
                y = pose(*g, HV, HW); fl = pose(*g, BV, BW)[:, 2].min(); dz = {s: (dz[s] if _ else 0)-(y[HS == s][:, 2].min()-fl)*pl[s] for s in LIMB}; g = solve(q, dz=dz)
        u = low(q); hips = g[1].copy()
        if d.get('hs') and d.get('rods') and min(q[6, 1], q[14, 1]) > .5:      # hands on a fixed bar decide the height
            P = {}; 
            for i_, n_ in enumerate(N): kk = n_[10:]; p = N[par[i_]][10:] if par[i_] >= 0 else None; P[kk] = g[1] if p is None else P[p]+g[0][p]@(H[i_]-H[par[i_]])
            hips[2] += np.mean([q[LIMB[s][2], 1]*S-P[s+'Hand'][2] for s in LIMB])
        else: hips[2] += -pose(*g)[:, 2].min()+(max(0, u) if u > .03 else 0)*S
        res.append(g[0]); up.append(hips)
    hips = np.array(up); 
    if not hop: hips[1:-1, 2] = (hips[:-2, 2]+2*hips[1:-1, 2]+hips[2:, 2])/4
    R = np.array([[G[n_[10:]] for n_ in N] for G in res]); return k, t, R, hips
C3 = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float)      # here (z up) -> glTF (y up)
def glb(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; return json.loads(b[20:20+n]), b[20+n+8:]
def qm(q): x, y, z, w = q; return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
def mq(M):
    from scipy.spatial.transform import Rotation as Ro
    return Ro.from_matrix(M).as_quat()
def main():
    J, bin_ = glb(f'../../www/athlete/{who}.glb'); nd = J['nodes']; nid = {x.get('name'): i for i, x in enumerate(nd)}; pa = {c: i for i, x in enumerate(nd) for c in x.get('children', [])}
    wr = {}
    def world(i):
        if i not in wr:
            r = qm(nd[i].get('rotation', [0, 0, 0, 1])); t = np.array(nd[i].get('translation', [0, 0, 0]), float)
            if i in pa: R0, T0 = world(pa[i]); wr[i] = (R0@r, T0+R0@t)
            else: wr[i] = (r, t)
        return wr[i]
    node = [nid.get(n, nid.get(n.replace(':', ''))) for n in N]; assert None not in node, 'bones'
    sk = J['skins'][0]; ac = J['accessors'][sk['inverseBindMatrices']]; bv = J['bufferViews'][ac['bufferView']]; IB = np.frombuffer(bin_, np.float32, ac['count']*16, bv.get('byteOffset', 0)+ac.get('byteOffset', 0)).reshape(-1, 4, 4).transpose(0, 2, 1).astype(float); bw = {j: np.linalg.inv(m) for j, m in zip(sk['joints'], IB)}
    miss = [N[k] for k, i in enumerate(node) if i not in bw]; print('not in the skin', miss)
    rest = np.array([bw[i][:3, :3] if i in bw else world(i)[0] for i in node]); up_ = [world(pa[i]) if i in pa else (np.eye(3), np.zeros(3)) for i in node]
    def local(R, hips):
        W = np.einsum('ij,tkjl,lm->tkim', C3, R, C3.T)@rest; L = np.zeros(W.shape)
        for j in range(len(N)): L[:, j] = (W[:, par[j]] if par[j] >= 0 else up_[j][0][None]).transpose(0, 2, 1)@W[:, j] if par[j] >= 0 else up_[j][0].T@W[:, j]
        q = mq(L.reshape(-1, 3, 3)).reshape(len(R), len(N), 4)
        for t in range(1, len(q)): q[t] *= np.where((q[t]*q[t-1]).sum(1, keepdims=True) < 0, -1, 1)
        h = hips@C3.T; r0 = [i for i in range(len(N)) if par[i] < 0][0]; return q, (h-up_[r0][1])@up_[r0][0]
    # the same way on a clip that is already in the GLB must give the same turns
    z_ = np.load(f'motion_{who}.npz'); q, h = local(z_['squat_R'].astype(float), z_['squat_H'].astype(float)); an = next(a for a in J['animations'] if a['name'] == 'squat'); worst = 0
    acc = lambda i: (lambda a, v: np.frombuffer(bin_, np.float32, a['count']*{'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}[a['type']], v.get('byteOffset', 0)+a.get('byteOffset', 0)).reshape(a['count'], -1))(J['accessors'][i], J['bufferViews'][J['accessors'][i]['bufferView']])
    for c in an['channels']:
        s = an['samplers'][c['sampler']]; tt, v = acc(s['input'])[:, 0], acc(s['output']); 
        if c['target']['node'] not in node or c['target']['path'] == 'scale' or c['target']['path'] == 'translation' and par[node.index(c['target']['node'])] >= 0: continue
        j = node.index(c['target']['node']); f = np.round(tt*20*(len(q)-1)/max(1e-6, tt[-1]*20)).astype(int) if tt[-1] > 0 else np.zeros(1, int); f = np.clip(f, 0, len(q)-1)
        e = np.abs(np.abs((q[f, j]*v).sum(1))-1).max() if c['target']['path'] == 'rotation' else np.abs(h[f]-v).max() if c['target']['path'] == 'translation' else 0; worst = max(worst, e); e > .01 and print(N[j], c['target']['path'], round(float(e), 3), len(v), h[0].round(3), v[0].round(3))
    print(who, 'check against the GLB, worst', round(float(worst), 5), 'scale', round(S, 4))
    if 'check' in sys.argv: return
    with mp.Pool(2) as P: done = P.map(one, names, chunksize=4)
    idx = {}; body = bytearray()
    for k, t, R, hips in done:
        q, h = local(R, hips); q16 = np.round(q*32767).astype(np.int16); mv = [j for j in range(len(N)) if np.abs(q[:, j]-q[:1, j]).max() > .004]; o = len(body)
        body += q16[0].tobytes()+np.round(h*8192).astype(np.int16).tobytes()+q16[:, mv].tobytes(); idx[k] = [o, round(float(t), 3), len(q), mv]
    al = {k: s for k, s in same.items() if k != s}; head = json.dumps(dict(s=round(S, 4), bones=[nd[i]['name'] for i in node], m=idx, al=al), separators=(',', ':')).encode(); head += b' '*(-len(head) % 4)
    open(f'../../www/athlete/{who}-mv.bin', 'wb').write(struct.pack('<I', len(head))+head+bytes(body)); print(who, len(idx), 'moves', round((len(head)+len(body))/1e6, 2), 'MB')
if __name__ == '__main__': main()
