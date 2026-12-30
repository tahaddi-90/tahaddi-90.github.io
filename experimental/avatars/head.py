"""Puts the close-up pictures of the heads on the place of the head in the 4 views: head.py -> head_<who>_<view>.npz (a sharper picture of the same place)"""
import numpy as np, cv2
from fit import C
I = cv2.imread('refs/heads-and-arms.jpg'); S = 5
# who, view, panel (x0, x1) of the close-up, centre x of the head on the 4-view picture, y range there
for who, view, (a, b), cx, (y0, y1) in (('male', 'front', (0, 447), 222.5, (34, 150)), ('male', 'right', (450, 895), 507., (34, 150)), ('female', 'front', (898, 1344), 168., (24, 150))):
    R = cv2.imread(f'refs/{who}.jpg'); x0 = int(cx-58); w = 116; h = y1-y0; new = I[:377, a:b]
    old = cv2.resize(R[y0:y1, x0:x0+w], None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC)
    bg = lambda q: np.abs(q.astype(int)-np.median(q[:, :12].reshape(-1, 3), 0)).sum(2) > 55
    def box(m, f): r = np.flatnonzero(m.any(1)); t = r[0]; k = m[t:t+f]; c = np.flatnonzero(k.sum(0) > 3); return t, c[0], c[-1]
    nt, n0, n1 = box(bg(new), 170); ot, o0, o1 = box(bg(old), int(56*S)); s = (n1-n0)/(o1-o0); M = np.float32([[s, 0, n0-s*o0], [0, s, nt-s*ot]])
    g = lambda q: cv2.GaussianBlur(cv2.cvtColor(q, cv2.COLOR_BGR2GRAY), (0, 0), 3.); cy, dx = int((50-y0)*S), 26*S; crop = lambda q: q[cy:int((122-y0)*S), dx:-dx]; O_ = np.float32([dx, cy])
    best = None
    for ds in (.9, .95, 1, 1.05, 1.1):
        M1 = M.copy(); M1[0, 0] *= ds; M1[1, 1] *= ds; M1[0, 2] = n0-M1[0, 0]*o0+(n1-n0)*(1-ds)/2; M1[1, 2] = nt-M1[1, 1]*ot
        M1[:, 2] += M1[:, :2]@O_
        try: cc, M1 = cv2.findTransformECC(crop(g(old)), g(new), M1, cv2.MOTION_AFFINE, (3, 400, 1e-7), None, 1); M1[:, 2] -= M1[:, :2]@O_
        except cv2.error as e: continue
        if best is None or cc > best[0]: best = cc, M1
    cc, M = best; W = cv2.warpAffine(new, M, (w*S, h*S), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    f = cv2.DISOpticalFlow_create(2); f.setFinestScale(3); q = f.calc(g(old), g(W), None); q = cv2.GaussianBlur(q, (0, 0), 22); X, Y = np.meshgrid(np.arange(w*S), np.arange(h*S)); U = np.float32(X+q[..., 0]); V = np.float32(Y+q[..., 1])
    A = np.stack([U, V, np.ones_like(U)], -1)@M.T; W = cv2.remap(new, np.float32(A[..., 0]), np.float32(A[..., 1]), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    lo = lambda q: cv2.GaussianBlur(q.astype(np.float32), (0, 0), 30); W = np.clip(W+.6*(lo(old)-lo(W)), 0, 255)      # the light of the full picture
    print(who, view, 'match %.3f' % cc, 'scale %.2f' % (np.linalg.norm(M[0, :2])*S), 'shift px %.1f' % (np.abs(q).max()/S)); np.savez_compressed(f'head_{who}_{view}.npz', img=np.uint8(W[..., ::-1]), x0=x0, y0=y0, s=S)
