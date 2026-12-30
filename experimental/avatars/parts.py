"""Body, clothes and shoes of the two athletes as plain arrays: every garment is a copy of the body stretched to the outline of the photo."""
import numpy as np
from fit import *

def lap(V, F, n, k=.5, w=None, pin=None):
    """smooth V over the edges of the quads F"""
    e = np.unique(np.sort(np.r_[F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 3]], F[:, [3, 0]]], 1), axis=0); e = e[e[:, 0] != e[:, 1]]; d = np.bincount(e.ravel(), minlength=len(V))
    V = V.copy(); w = np.ones(len(V)) if w is None else w; w = w[:, None]*k*(d > 0)[:, None]
    for _ in range(n):
        s = np.zeros_like(V); np.add.at(s, e[:, 0], V[e[:, 1]]); np.add.at(s, e[:, 1], V[e[:, 0]]); V += w*(s/np.maximum(d, 1)[:, None] - V)
    return V
def normals(V, F):
    f = np.cross(V[F[:, 2]]-V[F[:, 0]], V[F[:, 3]]-V[F[:, 1]]); N = np.zeros_like(V)
    for j in range(4): np.add.at(N, F[:, j], f)
    return N/(np.linalg.norm(N, axis=1, keepdims=True)+1e-12)
def take(V, F, W, keep, name, sub=0, tex=1.):
    """the faces whose points are all kept, renumbered"""
    F = F[keep[F].all(1)]; u, j = np.unique(F, return_inverse=True); return dict(name=name, V=V[u], F=j.reshape(-1, 4), W=W[u], sub=sub, tex=tex, src=u)

def head(V, M, lm, back):
    """moves eyes, nose, mouth and chin of the model to their place on the photo. lm: y pixels of top, eyes, nose tip, mouth, chin; x of the eyes; forward pixels of the nose tip"""
    Y = M['V']; F, G = M['F'], M['G']; u = np.unique(F[G == 'body']); hw = M['W'][:, M['names'].index(B+'Head')]; hd = u[hw[u] > .5]
    ey = Y[np.unique(F[G == 'helper-l-eye'])].mean(0); mid = hd[abs(Y[hd, 0]) < .004]; nose = mid[Y[mid, 1].argmin()]; te = Y[np.unique(F[G == 'helper-upper-teeth'])].mean(0)
    fr = mid[(Y[mid, 1] < Y[nose, 1]+.05) & (Y[mid, 2] < te[2]-.02)]; chin = Y[fr[Y[fr, 2].argmin()], 2] if len(fr) else te[2]-.045; top = Y[hd, 2].max()
    print('  face before (px): top %.0f eyes %.0f nose %.0f mouth %.0f chin %.0f | eyes x %.1f nose fwd %.0f' % (*[V.y(q) for q in (top, ey[2], Y[nose, 2], te[2]-.006, chin)], ey[0]/V.k, -Y[nose, 1]/V.k))
    zs = np.array([chin-.05, chin, te[2]-.006, Y[nose, 2], ey[2], top]); zt = V.z([V.y(chin-.05)+(lm['chin']-V.y(chin))*.4, lm['chin'], lm['mouth'], lm['nose'], lm['eyes'], lm['top']])
    al = lap(np.where(M['W'].sum(1) == 0, 1., SS(.02, .9, hw))[:, None], F[G == 'body'], 14)[:, 0]; z0 = Y[:, 2].copy(); Y[:, 2] += al*(np.interp(z0, zs, zt) - z0)
    sx = lm['ex']*V.k/ey[0]; Y[:, 0] *= 1 + al*(sx-1); f = SS(zs[0], chin, z0)*al; sy = (zt[-1]-zt[1])/(zs[-1]-zs[1])
    y0 = Y[nose, 1]; y1 = -lm['fwd']*V.k; Y[:, 1] += np.maximum(f, al*.75)*((Y[:, 1]-y0)*(sy-1) + y1-y0)
    return hd

def shoe(V, x, yh, L=.292, top=.12, turn=.16):
    """a running shoe: sections from heel to toe, flat sole. x: middle, yh: heel (y back); turned out a little"""
    n, m = 30, 24; t = np.linspace(0, 1, n); P = []; ha = np.interp(t, [0, .03, .08, .2, .34, .42, .55, .72, .88, .96, 1], [.05, .092, top, top+.004, top, .104, .084, .066, .056, .044, .024])
    w = np.interp(t, [0, .02, .06, .15, .3, .45, .62, .76, .88, .95, 1], [.008, .022, .034, .041, .042, .042, .049, .052, .046, .034, .010]); lift = np.interp(t, [0, .08, .72, 1], [.007, 0, 0, .014]); s = np.sign(x)
    for i in range(n):
        for j in range(m):
            a = 2*np.pi*j/m; c, d = np.cos(a), np.sin(a); X = np.sign(c)*abs(c)**.6*w[i]; Z = (d*.5+.5) if d > 0 else (.5+.5*np.sign(d)*abs(d)**.4)
            sh = 1-(.22+.22*SS(.4, .7, t[i]))*SS(.3, 1, Z); sole = 1+.05*SS(.32, .2, Z*ha[i]/.10); P.append([s*(X*sh*sole + .008*np.sin(np.pi*t[i])), -t[i]*L, lift[i] + Z*ha[i]])
    F = [[i*m+j, i*m+(j+1) % m, (i+1)*m+(j+1) % m, (i+1)*m+j] for i in range(n-1) for j in range(m)]; P = np.array(P); c0, c1 = len(P), len(P)+1; P = np.r_[P, [P[:m].mean(0)], [P[-m:].mean(0)]]
    F += [[c0, (j+1) % m, j, j] for j in range(m)] + [[c1, (n-1)*m+j, (n-1)*m+(j+1) % m, (n-1)*m+(j+1) % m] for j in range(m)]; F = np.array(F)
    if s < 0: F = F[:, [0, 3, 2, 1]].copy(); q = F[:, 0] == F[:, 3]
    v = np.einsum('ij,ij->', P[F[:, 0]], np.cross(P[F[:, 1]], P[F[:, 2]])+np.cross(P[F[:, 2]], P[F[:, 3]]))
    if v < 0: F = F[:, ::-1]
    r = s*turn; q = P.copy(); q[:, 1] += L*.3; P[:, 0] = q[:, 0]*np.cos(r)-q[:, 1]*np.sin(r)+x; P[:, 1] = q[:, 0]*np.sin(r)+q[:, 1]*np.cos(r)+yh-L*.3; return P, F

def tube(G, P, R):
    """distance to a tube along the points P with radii R (n x 2: across, front-back)"""
    P = np.asarray(P, float); R = np.asarray(R, float); f = np.full(G.shape[:-1], 9., np.float32)
    for a, b, ra, rb in zip(P[:-1], P[1:], R[:-1], R[1:]):
        d = b-a; t = np.clip(((G-a)@d)/(d@d), 0, 1); q = G-(a+t[..., None]*d); r = ra+(rb-ra)*t[..., None]; s = np.sqrt((q[..., 0]/r[..., 0])**2 + (q[..., 1]/r[..., 1])**2 + (q[..., 2]/r.mean(-1))**2); f = np.minimum(f, (s-1)*r.mean(-1))
    return f
def stack(G, zs, xl, xr, yf, yb, p=2.4, sg=3.5):
    """closed sections one above the other: left, right, front and back limit at each level"""
    from scipy.ndimage import gaussian_filter1d
    z = G[0, 0, :, 2]; o = np.argsort(zs); I = lambda q: gaussian_filter1d(np.interp(z, np.array(zs)[o], np.array(q, float)[o]), sg, mode='nearest'); l, r, f, b = I(xl), I(xr), I(yf), I(yb); a, c = (r-l)/2, (b-f)/2
    q = (abs((G[..., 0]-(l+r)/2)/a)**p + abs((G[..., 1]-(f+b)/2)/c)**p)**(1/p); return (q-1)*np.minimum(a, c)
smin = lambda a, b, k: (lambda h: b*(1-h)+a*h-k*h*(1-h))(np.clip(.5+.5*(b-a)/k, 0, 1))
def clip(v, t, f):
    """keeps the side f > 0 and cuts the triangles exactly on the line"""
    f = np.where(abs(f) < 1e-6, 1e-6, f); s = f[t] > 0; n = s.sum(1); out = [t[n == 3]]; add = {}; new = []; base = len(v)
    def mid(a, b):
        k = (min(a, b), max(a, b))
        if k not in add: q = f[a]/(f[a]-f[b]); add[k] = base+len(new); new.append(v[a]+(v[b]-v[a])*q)
        return add[k]
    for a, m in zip(t[(n == 1) | (n == 2)], s[(n == 1) | (n == 2)]):
        i = int(np.argmax(m)) if m.sum() == 1 else int(np.argmin(m)); p, q, r = a[i], a[(i+1) % 3], a[(i+2) % 3]; x, y = mid(p, q), mid(p, r)
        out.append(np.array([[p, x, y]] if m.sum() == 1 else [[x, q, r], [x, r, y]]))
    return (np.r_[v, new] if new else v), np.concatenate(out)
def outside(o, V0, F0, gap):
    """cloth never lies inside what it covers"""
    from scipy.spatial import cKDTree
    u = np.unique(F0); N = normals(V0, F0); T = cKDTree(V0[u])
    for _ in range(3):
        d, j = T.query(o['V'], 4); j = u[j]; h = ((o['V'][:, None]-V0[j])*N[j]).sum(-1).mean(1); near_ = d[:, 0] < .05; p = np.where(near_ & (h < gap) & (h > -.05), gap-h, 0); p = lap(p[:, None], o['F'], 2)[:, 0]; o['V'] = o['V'] + p[:, None]*N[j[:, 0]]
def solid(f, G, name, lo, H, cut=None, W=None):
    from skimage.measure import marching_cubes
    from scipy.ndimage import gaussian_filter
    v, t, _, _ = marching_cubes(gaussian_filter(f.astype(np.float32), 1.), 0.); v = v*H+lo; vol = np.einsum('ij,ij->', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])); t = t[:, ::-1] if vol < 0 else t
    for c in cut or []: v, t = clip(v, t, c(v))
    u, j = np.unique(t, return_inverse=True); t = j.reshape(-1, 3); return dict(name=name, V=v[u], F=np.c_[t, t[:, 2]])
def near(V0, W0, P, k=6):
    from scipy.spatial import cKDTree
    d, j = cKDTree(V0).query(P, k); w = 1/(d+.006)**2; w /= w.sum(1, keepdims=True); return (W0[j]*w[..., None]).sum(1)
def smooth_w(o, n=12):
    o['W'] = lap(o['W'], o['F'], n); o['W'] /= o['W'].sum(1, keepdims=True)

def build(who, folder='refs'):
    V, M = fit(who, folder); F = M['F'][M['G'] == 'body']; Y = M['V']; used = np.zeros(len(Y), bool); used[np.unique(F)] = 1; W = M['W']; O = []; k_ = V.k; cx = V.c['cx']; J = V.c['J']; ix = lambda n: M['names'].index(B+n)
    arm = {s: group(M, *[s+k for k in ('Arm', 'ForeArm', 'Hand')]) for s in ('Left', 'Right')}; leg = {s: group(M, *[s+k for k in ('UpLeg', 'Leg', 'Foot', 'Toe')]) for s in ('Left', 'Right')}; hand = group(M, 'Hand'); foot = group(M, 'Foot', 'Toe'); allarm = arm['Left']+arm['Right']; hw = W[:, ix('Head')]; LS_ = (('Left', 1), ('Right', -1))
    H = dict(male=dict(top=38, eyes=80.5, nose=97, mouth=107, chin=130, ex=13.4, fwd=52), female=dict(top=33, eyes=70, nose=88, mouth=98, chin=117, ex=13.4, fwd=53))[who]; head(V, M, H, 0); Y = M['V']; hd = np.flatnonzero(used & (hw > .6)); q = hd[abs(V.y(Y[hd, 2])-H['eyes']-6) < 6]; M['ear'] = Y[q[abs(Y[q, 0]).argmax()], 1]; M['eye'] = Y[np.unique(M['F'][M['G'] == 'helper-l-eye']), 1].min(); print('  ear, eye forward px', -M['ear']/k_, -M['eye']/k_)
    def side(y):
        """forward and backward limit in pixels, from both side views"""
        (c, _), (d, _) = V.c['right'], V.c['left']; r, q = V.run(y, c, 30), V.run(y, d, 30)
        if who == 'male':           # his left view is a little turned; between 384 and 452 the hand covers the shorts
            if 384 < y < 452: a, b = V.run(384, c, 30), V.run(452, c, 30); return (a[1]-c)+(b[1]-a[1])*(y-384)/68, c-r[0]
            return (r[1]-c, c-r[0])
        return (r[1]-c+d-q[0])/2, (c-r[0]+q[1]-d)/2
    bs = lambda z, l, h: (-side(V.y(z))[0]*k_, side(V.y(z))[1]*k_); mid = lambda z, l, h: tuple((q-cx)*k_ for q in V.run(V.y(z), cx))
    def legs(y, s): a, b = V.run(y, cx+s*np.interp(y, [440, 683], [40, J['Foot'][0]]), 16); return tuple(sorted(((a-cx)*s*k_, (b-cx)*s*k_)))
    def arms(z, s, l, h):
        y = V.y(z); r = V.run(y, cx+s*np.interp(y, [166, 268, 366, 400], [70, 95, 117, 119]), 12)
        if not r: return l, h
        a, b = (r[0]-cx)*k_, (r[1]-cx)*k_; return ((l, b) if s > 0 else (a, h)) if b-a > .16 else (a, b)
    H_ = .005; lo = np.array([-.42, -.22, -.03]); hi = np.array([.42, .22, 1.75]) if who == 'female' else np.array([.42, .24, 1.2]); n = np.ceil((hi-lo)/H_).astype(int); G = np.stack(np.meshgrid(*[lo[i]+H_*np.arange(n[i]) for i in range(3)], indexing='ij'), -1).astype(np.float32); X, Yg, Z = G[..., 0], G[..., 1], G[..., 2]
    def lower(y0, y1, crotch, end, p):
        """hips and two legs of trousers or shorts"""
        ys = np.arange(y0-14, crotch+30, 6.); hp = np.array([[*(np.array(V.run(max(y, y0), cx))-cx), *side(max(y, y0))] for y in np.minimum(ys, crotch-3)])*k_; f = np.maximum(stack(G, V.z(ys), hp[:, 0], hp[:, 1], -hp[:, 2], hp[:, 3], 2.5), V.z(crotch-6)-Z)
        for _, s in LS_:
            q = np.arange(crotch+4, end, 6.); L = np.array([[*legs(y, 1), *[t*k_ for t in side(min(y, 664))]] for y in q]); R_ = np.array([legs(y, -1) for y in q]); a = (L[:, 0]+R_[:, 0])/2; b = (L[:, 1]+R_[:, 1])/2; a, b = np.minimum(a, b), np.maximum(a, b); q = np.r_[crotch-60, crotch-30, q]; a = np.r_[.004, .003, a]; b = np.r_[b[0]*.84, b[0]*.93, b]; L = np.r_[[L[0], L[0]], L]
            g = np.maximum(stack(G, V.z(q), *((a, b) if s > 0 else (-b, -a)), -L[:, 2], L[:, 3], p), Z-V.z(crotch-45)); f = smin(f, g, .02)
        return f
    if who == 'male':
        tw = used*(1-SS(.2, .7, hw))*(1-SS(.3, .9, hand))*np.where(allarm > .8, .35, 1.); Y = M['V'] = lap(Y, F, 9, .5, w=tw)
        free = (hand > .3) | (foot > .5) | ((Y[:, 2] < V.z(312)) & (Y[:, 2] > V.z(484)) & (allarm < .5)) | ((hw > .5) & (Y[:, 1] < -.06) & (Y[:, 2] < V.z(62)))
        M['V'] = Y = outline(V, Y, F, free, ('front', 'back', 'right'))
        o = solid(lower(322, 454, 434, 458, 2.5), G, 'shorts', lo, H_, [lambda v: V.z(323)-v[:, 2], lambda v: v[:, 2]-V.z(448)]); o['V'] += 0; k = used; o['W'] = near(Y[k], W[k], o['V']); smooth_w(o); outside(o, Y, F, .005); o['tris'] = 5000; O.append(o)
        O.append(take(Y, F, W, used & ((foot < .5) | (Y[:, 2] > .075)) & ~((Y[:, 2] < V.z(340)) & (Y[:, 2] > V.z(433)) & (allarm < .3)), 'body', 0, 1.25))
    else:
        o = solid(lower(404, 676, 437, 690, 2.2), G, 'trousers', lo, H_, [lambda v: V.z(372)-v[:, 2], lambda v: v[:, 2]-V.z(684)]); k = used & (allarm < .3); o['W'] = near(Y[k], W[k], o['V']); smooth_w(o); q = 1-.14*SS(V.z(414), V.z(394), o['V'][:, 2]); o['V'][:, 0] *= q; o['V'][:, 1] = (o['V'][:, 1]-.01)*q+.01; o['tris'] = 9000; O.append(o)
        ys = np.r_[126, 132, 138, 144, 150, 158, 184, 204, 228, np.arange(252, 412, 8.)]; xw = np.array([30, 32, 37, 52, 67, 72, 71, 67, 62, *[(V.run(min(y, 396), cx)[1]-V.run(min(y, 396), cx)[0])/2 for y in ys[9:]]])*k_; sd = np.array([side(min(y, 396)) if y > 138 else (21, 36) for y in ys])*k_; f = stack(G, V.z(ys), -xw, xw, -sd[:, 0], sd[:, 1], 2.35, 2.)
        A = np.array([[*J[q][:1], J[q][1], J[q][2]] for q in ('Arm', 'ForeArm', 'Hand')], float); yy = np.array([176, 200, 240, 268, 300, 330, 350, 357, 372]); r = np.array([22, 24.5, 24.5, 24, 23.5, 20.5, 16, 18, 15.5]); xx = np.array([(lambda a: (a[1]-a[0])/2)([(lambda w: w)(q) for q in (0, 0)]) for _ in yy]); ax = np.interp(yy, A[:, 1], A[:, 0])
        for i, y in enumerate(yy):
            q = V.run(y, cx+ax[i], 10)
            if y > 252 and q: ax[i] = (q[0]+q[1])/2-cx; r[i] = (q[1]-q[0])/2
        for _, s in LS_: P = np.c_[s*ax*k_, -np.interp(yy, A[:, 1], A[:, 2])*k_, V.z(yy)]; f = smin(f, tube(G, P, np.c_[r, r*1.08]*k_), .035)
        o = solid(f, G, 'tunic', lo, H_, [lambda v: V.z(132)-v[:, 2], lambda v: v[:, 2]-np.where(abs(v[:, 0]) < 95*k_, V.z(399), V.z(368))]); k = used & (hw < .4)
        o['W'] = near(Y[k], W[k], o['V']); low = SS(V.z(300), V.z(345), o['V'][:, 2])*(abs(o['V'][:, 0]) < 95*k_)      # below the waist the tunic takes the weights of the trousers
        t = O[0]; o['W'] = o['W']*(1-low[:, None]) + near(t['V'], t['W'], o['V'])*low[:, None]; 
        # below the armpit a point belongs either to the sleeve or to the body of the tunic, never to both
        yv = V.y(o['V'][:, 2]); xv = abs(o['V'][:, 0])/k_; gap = (np.interp(yv, ys, xw/k_)+np.interp(yv, yy, ax-r))/2; sl = SS(-3, 3, xv-gap); fr = SS(205, 246, yv); ia = np.array([any(q in n for q in ('Arm', 'Hand')) for n in M['names']]); wa = o['W']*ia; wb = o['W']*~ia
        for s_, sg in LS_:      # points without any weight of the wanted kind take the bone itself
            m_ = (np.sign(o['V'][:, 0]) == sg) & (wa.sum(1) < .02); wa[m_, ix(s_+'Arm')] = np.where(yv[m_] < 268, 1, 0); wa[m_, ix(s_+'ForeArm')] = np.where(yv[m_] < 268, 0, 1)
        m_ = wb.sum(1) < .02; wb[m_, ix('Spine1')] = 1; wa /= wa.sum(1, keepdims=True); wb /= wb.sum(1, keepdims=True); pure = wa*sl[:, None]+wb*(1-sl[:, None]); o['W'] = o['W']*(1-fr[:, None])+pure*fr[:, None]
        outside(o, t['V'], t['F'], .012); smooth_w(o, 16); o['tris'] = 14000; O.append(o)
        i = np.flatnonzero(used & (hw > .5)); lim = 29.5*k_; q = abs(Y[i, 0]); Y[i, 0] = np.sign(Y[i, 0])*np.where(q > lim, lim+(q-lim)*.1, q)      # no ears under the hijab
        ys = np.r_[25, 26, 27, 28, 29.5, 31, 33, 35, 38, 42, 47, 56, 64, 72, 81, 90, 98, 108, 117, 126, 134, 146]; sd = np.array([(4, -1) if y == 25 else (14, 4) if y == 26 else side(y) if y < 112 else {117: (0, 46), 126: (0, 37), 134: (0, 33), 146: (0, 31)}[int(y)] for y in ys]); w = np.array([3 if y == 25 else 9 if y == 26 else (lambda q: (q[1]-q[0])/2)(V.run(y, cx, 12)) if y < 122 else [30, 31, 31][min(2, int(y-122)//10)] for y in ys])*k_; bk = sd[:, 1]*k_; fw = np.where(ys < 42, np.minimum(sd[:, 0], 41), np.interp(ys, [42, 56, 64, 72, 81, 90, 98, 108, 117, 126, 134, 146], [41, 41, 39, 37, 35, 32, 30, 28, 25, 20, 18, 17]))*k_
        f = stack(G, V.z(ys), -w, w, -fw, bk, 2.1, .9); f = np.maximum(f, Z-V.z(25.4))
        hole = lambda v: (v[:, 0]/k_/25.5)**2 + ((V.y(v[:, 2])-82)/np.where(V.y(v[:, 2]) < 82, 42, 35.5))**2 - 1
        hh_ = used & (hw > .3); Vh = lap(Y, F, 45, .5, w=hh_*1.); Nh = normals(Vh, F); ih = np.flatnonzero(hh_); q = (Z > V.z(140)) & (abs(X) < .13) & (abs(Yg) < .17); from scipy.spatial import cKDTree
        dd, j = cKDTree(Vh[ih]).query(G[q], 12, workers=-1); j = ih[j]; h = ((G[q][:, None]-Vh[j])*Nh[j]).sum(-1); w_ = 1/(dd+.004)**2; h = (h*w_).sum(1)/w_.sum(1); e = np.full(f.shape, 9., np.float32); e[q] = h-.011; f = np.where(q, smin(f, np.minimum(e, 1), .02), f)      # the cloth follows the smoothed head, a finger's breadth outside
        o = solid(f, G, 'hijab', lo, H_)
        v, t_ = o['V'], o['F'][:, :3]
        for c in (lambda v: np.maximum(hole(v), v[:, 1]), lambda v: v[:, 2]-V.z(143)): v, t_ = clip(v, t_, c(v))
        u, q = np.unique(t_, return_inverse=True); o['V'], o['F'] = v[u], np.c_[q.reshape(-1, 3), q.reshape(-1, 3)[:, 2]]; k = used & (hw+W[:, ix('Neck')]+W[:, ix('Spine2')] > .3); o['W'] = near(Y[k], W[k], o['V']); smooth_w(o); o['tris'] = 11000; o['thick'] = .003; O.append(o)
        q = Y.copy(); r_ = np.hypot(q[:, 0]/k_/25.5, (V.y(q[:, 2])-82)/np.where(V.y(q[:, 2]) < 82, 42, 35.5)); e_ = SS(.93, 1.12, r_); c_ = np.array([0, .01, V.z(82)]); q = c_+(q-c_)*(1-.075*e_[:, None])      # the edge of the face goes under the cloth
        O.append(take(q, F, W, used & (hw > .5) & (Y[:, 1] < .03) & ((Y[:, 0]/k_/32)**2+((V.y(Y[:, 2])-82)/50)**2 < 1) & (Y[:, 2] > V.z(124)) & (Y[:, 2] < V.z(35)), 'face', 0, 2.0)); O.append(take(Y, F, W, used & (hand > .15), 'hands', 0, 1.6)); O.append(take(Y, F, W, used & (Y[:, 2] > .07) & (Y[:, 2] < V.z(668)) & (allarm < .1), 'socks', 0, .5))
    for q in ('l', 'r'):
        e = M['F'][M['G'] == f'helper-{q}-eye']; o = take(Y, e, W, np.ones(len(Y), bool), 'eye_'+q, 0, 2.); o['W'][:] = 0; o['W'][:, ix('Head')] = 1; O.append(o)
    for s, sg in LS_:
        x = sg*(J['Foot'][0]+3)*k_; heel = -J['Foot'][2]*k_ + (.066 if who == 'male' else .060); P, f = shoe(V, x, heel, .30 if who == 'male' else .262, .124 if who == 'male' else .116); w = np.zeros((len(P), len(M['names']))); t = SS(heel-.175, heel-.215, P[:, 1]); w[:, ix(s+'ToeBase')] = t; w[:, ix(s+'Foot')] = 1-t; O.append(dict(name='shoe_'+s[0], V=P, F=f, W=w, sub=1, tex=1.2))
    for o in O: o.setdefault('sub', 0); o.setdefault('tex', 1.)
    return V, M, O

if __name__ == '__main__':
    import sys
    for who in sys.argv[1:] or ('female', 'male'):
        V, M, O = build(who); d = dict(names=M['names'], parts=[o['name'] for o in O], heads=np.array([M['bones'][k]['head'] for k in M['names']]), tails=np.array([M['bones'][k]['tail'] for k in M['names']]), parents=[M['bones'][k]['parent'] or '' for k in M['names']])
        for o in O:
            for q in ('V', 'F', 'W'): d[o['name']+'_'+q] = o[q].astype(np.int32 if q == 'F' else np.float32)
            d[o['name']+'_opt'] = np.array([o['sub'], o['tex'], o.get('tris', 0), o.get('thick', 0)])
        np.savez_compressed(f'shapes_{who}.npz', **d); print(who, {o['name']: len(o['V']) for o in O})
