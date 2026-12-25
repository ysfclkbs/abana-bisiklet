# Şehir bisikleti. Temas noktaları (sele, pedal, gidon, tekerlek) src/bisiklet.ts ile aynıdır.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); r = random.Random(12); pi = math.pi
WR, ZR, ZF, BB, CR = .35, -.46, .62, A(0, .29, -.02), .17
KIR, KREM, CEL, SIY, DERI = '#c3202a', '#efe4cc', '#d3d7da', '#17181a', '#7b4526'
mal = {'boya': malzeme('boya', .22, .3), 'krom': malzeme('krom', .2, .95), 'mat': malzeme('mat', .78), 'cam': malzeme('cam', .1, 0, isik=(.9, .82, .6))}
X = lambda s, p: A(p[0] * s, p[1], p[2])

def camurluk(o, z, a0, a1):
    n, k = 34, 7; R = WR + .034; V, F = [], []
    for kat, d in ((0, 0), (1, -.0022)):
        for i in range(n):
            a = a0 + (a1 - a0) * i / (n - 1); uc = min(1, min(i, n - 1 - i) / 2 + .55)
            for j in range(k): u = j / (k - 1) * 2 - 1; q = R + d + .0075 * (1 - abs(u) ** 2.4) - .0075 * abs(u) ** 5; V.append((u * .029 * uc, WR + q * math.sin(a), z + q * math.cos(a)))
    I = lambda t, i, j: t * n * k + i * k + j
    for i in range(n - 1):
        for j in range(k - 1): F += [(I(0, i, j), I(0, i + 1, j), I(0, i + 1, j + 1), I(0, i, j + 1)), (I(1, i, j + 1), I(1, i + 1, j + 1), I(1, i + 1, j), I(1, i, j))]
        F += [(I(1, i, 0), I(1, i + 1, 0), I(0, i + 1, 0), I(0, i, 0)), (I(0, i, k - 1), I(0, i + 1, k - 1), I(1, i + 1, k - 1), I(1, i, k - 1))]
    for i in (0, n - 1): F += [tuple(q[::(1 if i == 0 else -1)]) for q in [(I(0, i, j), I(0, i, j + 1), I(1, i, j + 1), I(1, i, j)) for j in range(k - 1)]]
    o.ekle(V, F, KIR, 'boya'); bas = [(math.cos(a), math.sin(a)) for a in np.linspace(a0 + .04, a1 - .04, 30)]
    o.tup([(0, WR + (R + .0076) * b, z + (R + .0076) * a) for a, b in bas], .0021, KREM, 'boya', 4)
    return lambda a, s: A(s * .029, WR + (R - .004) * math.sin(a), z + (R - .004) * math.cos(a))

# ---------------- gövde
g = Orgu(); seatT, headB, headT = A(0, .84, -.2), A(0, .74, .4), A(0, .9, .35)
def boru(a, b, r0, bilezik=(1, 1), c=KIR):  # iki ucunda kaynak bileziği olan kadro borusu
    t = np.array([0, .055, .075, .5, .925, .945, 1]); e = .0034; R = [r0 + e * bilezik[0], r0 + e * bilezik[0], r0, r0, r0, r0 + e * bilezik[1], r0 + e * bilezik[1]]
    g.tup([a + (b - a) * k for k in t], R, c, 'boya', 14)
boru(BB, seatT, .0165); boru(BB, headB, .0195); boru(A(0, .785, -.176), headT - A(0, .018, -.004), .0165)
yn = birim(headT - headB); g.tup([headB - yn * .012, headB + yn * .004, headB + yn * .008, headT - yn * .008, headT - yn * .004, headT + yn * .006], [.0268, .0268, .0235, .0235, .0268, .0268], KIR, 'boya', 16)
for p, d in ((headB, -1), (headT, 1)): g.tup([p + yn * d * .006, p + yn * d * .02], [.0275, .0245], CEL, 'krom', 16)
g.torna([(0, -.042), (.021, -.042), (.0255, -.038), (.0255, .038), (.021, .042), (0, .042)], KIR, 'boya', 18, 'x', BB)
for s in (-1, 1):
    g.tup(egri([X(s, (.026, .292, -.045)), X(s, (.037, .30, -.16)), X(s, (.052, .325, -.33)), X(s, (.062, WR, ZR + .012))], 9), np.linspace(.0125, .0078, 9), KIR, 'boya', 10)
    g.tup(egri([X(s, (.014, .815, -.196)), X(s, (.03, .72, -.245)), X(s, (.054, .5, -.37)), X(s, (.062, WR, ZR + .004))], 9), np.linspace(.0092, .007, 9), KIR, 'boya', 9)
    g.kutu((s * .062, WR + .002, ZR + .004), (.0045, .034, .04), CEL, 'krom', .002)
    g.torna([(0, -.007), (.0095, -.007), (.0095, .006), (0, .007)], CEL, 'krom', 6, 'x', (s * .072, WR, ZR))
g.cubuk((-.03, .72, -.245), (.03, .72, -.245), .006, KIR, 'boya', 8); g.cubuk((-.036, .302, -.15), (.036, .302, -.15), .006, KIR, 'boya', 8)
for a, b in ((.2, .26), (.29, .31), (.7, .72)): g.cubuk(BB + (seatT - BB) * a, BB + (seatT - BB) * b, .0172, KREM, 'boya', 14)
for a, b in ((.34, .62),): g.cubuk(BB + (headB - BB) * a, BB + (headB - BB) * b, .0201, KREM, 'boya', 14)
for a, b in ((.33, .345), (.615, .63)): g.cubuk(BB + (headB - BB) * a, BB + (headB - BB) * b, .0204, '#1f2a44', 'boya', 14)
o_ = headB + yn * .09 + A(0, .3, .95) * .0238; g.kure(o_, (.013, .017, .004), '#d9b24a', 'krom', 12, 6, yonelt((0, .3, .95)))  # ön arma
uc = camurluk(g, ZR, .75, 3.3)
for s in (-1, 1):
    for a in (2.35, 2.95): g.tup([A(s * .066, WR + .01, ZR - .004), uc(a, s) + A(s * .002, 0, 0)], .0024, CEL, 'krom', 5)
g.kutu(uc(3.33, 0) + A(0, -.03, .003), (.05, .07, .003), SIY, 'mat', .001, don('x', -.12))  # paçalık
# sele borusu, kelepçe, bagaj
g.cubuk(seatT - A(0, .03, -.008), (0, .958, -.238), .0128, CEL, 'krom', 14); g.tup([seatT - A(0, .008, -.002), seatT + A(0, .012, -.003)], .0205, CEL, 'krom', 14); g.cubuk((-.026, .845, -.222), (.026, .845, -.222), .0045, CEL, 'krom', 6)
bg = [(-.03, .765, -.225), (-.066, .765, -.28), (-.072, .765, -.5), (-.066, .765, -.72), (-.04, .765, -.752), (.04, .765, -.752), (.066, .765, -.72), (.072, .765, -.5), (.066, .765, -.28), (.03, .765, -.225)]
g.tup(egri(bg, 36), .0058, CEL, 'krom', 7)
for x in (-.025, .025): g.cubuk((x, .765, -.24), (x, .765, -.75), .0045, CEL, 'krom', 6)
for z in (-.33, -.47, -.61): g.cubuk((-.072, .7645, z), (.072, .7645, z), .0042, CEL, 'krom', 6)
for s in (-1, 1): g.tup([(s * .066, WR + .012, ZR - .012), (s * .073, .56, -.55), (s * .072, .762, -.6)], .0046, CEL, 'krom', 6); g.tup([(s * .066, WR + .014, ZR), (s * .072, .762, -.42)], .004, CEL, 'krom', 6)
g.tup(egri([(-.05, .778, -.3), (-.052, .79, -.5), (-.03, .786, -.68), (.03, .786, -.68), (.052, .79, -.5), (.05, .778, -.3)], 22), .0032, '#8f9599', 'krom', 5)
# arka lamba ve reflektör
g.kutu((0, .74, -.764), (.074, .05, .022), SIY, 'mat', .008, None, 2); g.kutu((0, .74, -.776), (.064, .04, .012), '#d3121a', 'boya', .005, None, 2); g.kutu((0, .762, -.75), (.03, .006, .03), CEL, 'krom', 0); g.kure((0, uc(2.9, 0)[1] + .03, uc(2.9, 0)[2] - .012), (.022, .022, .006), '#d3121a', 'boya', 14, 6)
# deri sele
V, F, ns, nk = [], [], 15, 18
for i in range(ns):
    t = i / (ns - 1); z = -.375 + t * .285; w = np.interp(t, [0, .06, .2, .4, .62, .85, 1], [.05, .078, .088, .066, .036, .022, .012]); y = np.interp(t, [0, .15, .45, .8, 1], [.985, .992, .982, .982, .974]); et = np.interp(t, [0, .2, .5, 1], [.03, .04, .036, .018])
    for k in range(nk): a = k / (nk - 1) * 2 - 1; V.append((w * math.sin(a * 1.45) / math.sin(1.45), y - et * abs(a) ** 3.2, z))
m = len(V); V = np.array(V); V = np.vstack([V, V * A(.955, 1, 1) - A(0, .0045, 0)])
for i in range(ns - 1):
    for k in range(nk - 1): a = i * nk + k; F += [(a, a + nk, a + nk + 1, a + 1), (m + a + 1, m + a + nk + 1, m + a + nk, m + a)]
    a = i * nk; b = a + nk - 1; F += [(m + a, m + a + nk, a + nk, a), (b, b + nk, m + b + nk, m + b)]
for k in range(nk - 1): F += [(m + k, k, k + 1, m + k + 1), ((ns - 1) * nk + k, m + (ns - 1) * nk + k, m + (ns - 1) * nk + k + 1, (ns - 1) * nk + k + 1)]
g.ekle(V, F, DERI, 'mat')
g.ekle(V[(ns - 1) * nk:ns * nk], [tuple(range(nk))], DERI, 'mat')
for i, k in ((1, 3), (1, 6), (1, 11), (1, 14), (12, 7), (12, 10)): g.kure(V[i * nk + k] + A(0, .0004, 0), (.0052, .0026, .0052), '#c98d4a', 'krom', 8, 4)
for s in (-1, 1):
    g.tup([(s * .042 + .012 * math.cos(q), .93 + .04 * q / 22, -.342 + .012 * math.sin(q)) for q in np.linspace(0, 22, 40)], .0026, CEL, 'krom', 5)
    g.tup(egri([(s * .042, .927, -.342), (s * .024, .945, -.25), (s * .018, .95, -.18), (s * .006, .962, -.11)], 9), .0034, CEL, 'krom', 6)
g.cubuk((-.045, .928, -.342), (.045, .928, -.342), .0034, CEL, 'krom', 6); g.kutu((0, .95, -.236), (.05, .022, .03), CEL, 'krom', .004)
# zincir, arka dişli, koruyucu
PX, r1, r2 = -.052, .088, .0345; c1, c2 = A(BB[2], BB[1]), A(ZR, WR)
d = c1 - c2; L = np.linalg.norm(d); fi = math.atan2(d[1], d[0]); be = math.acos((r1 - r2) / L); yol = []
P = lambda c, q, a: c + q * A(math.cos(a), math.sin(a))
for a in np.linspace(fi + pi - be, fi - pi + be, 60): yol.append(P(c1, r1, a))
for a in np.linspace(fi - pi + be, fi - pi - be, 16): yol.append(P(c2, r2, a))
yol = np.array(yol + [yol[0]]); kum = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(yol, axis=0), axis=1))]); N = int(round(kum[-1] / .0127 / 2)) * 2
al = lambda u: A(np.interp(u % kum[-1], kum, yol[:, 0]), np.interp(u % kum[-1], kum, yol[:, 1]))
for i in range(N):
    a, b = al(i * kum[-1] / N), al((i + 1) * kum[-1] / N); q = (a + b) / 2; t = b - a; g.kutu((PX, q[1], q[0]), (.0052 if i % 2 else .0078, .0082, .0148), '#55595d' if i % 2 else '#7d8387', 'krom', 0, yonelt((0, t[1], t[0])))
def disli(o, c, R, n, x, kal, cc, ek=0):
    V, F, m = [], [], n * 4  # dişli halka: dışı dişli, içi boş
    for i in range(m):
        a = i / m * 2 * pi; q = R + (.0045 if i % 4 in (1, 2) else -.0035)
        for y, t in ((q, -1), (q, 1), (R * .83, 1), (R * .83, -1)): V.append((x + t * kal / 2, c[1] + y * math.sin(a), c[0] + y * math.cos(a)))
    for i in range(m):
        j = (i + 1) % m
        for e in range(4): f = (e + 1) % 4; F.append((i * 4 + e, i * 4 + f, j * 4 + f, j * 4 + e))
    o.ekle(V, F, cc, 'krom')
disli(g, c2, r2, 17, PX, .0024, CEL)
kp = [P(c1, r1 + .016, a) for a in np.linspace(fi + pi / 2 + .12, fi - .55, 18)] + [P(c1, r1 - .012, a) for a in np.linspace(fi - .55, fi + pi / 2 + .12, 14)]
ust = [P(c2, r2 + .013, fi + pi / 2 + .1), P(c2, r2 + .02, fi + pi / 2 + .9), P(c2, r2 - .008, fi + pi / 2 + .8)]
dis, ic = [P(c2, r2 + .02, fi + pi / 2 + .9), P(c2, r2 + .016, fi + pi / 2)] + kp[:18], [P(c2, r2 - .01, fi + pi / 2 + .8), P(c2, r2 - .012, fi + pi / 2)] + kp[18:][::-1]
ic = [ic[0], ic[1]] + [P(c1, r1 - .012, a) for a in np.linspace(fi + pi / 2 + .12, fi - .55, 18)]
for x0, x1 in ((-.0675, -.0655),):
    n = len(dis); V = [(x, p[1], p[0]) for x in (x0, x1) for p in dis + ic]; I = lambda t, y, i: t * 2 * n + y * n + i; F = []
    for i in range(n - 1): F += [(I(0, 0, i), I(0, 1, i), I(0, 1, i + 1), I(0, 0, i + 1)), (I(1, 0, i + 1), I(1, 1, i + 1), I(1, 1, i), I(1, 0, i)), (I(0, 0, i + 1), I(1, 0, i + 1), I(1, 0, i), I(0, 0, i)), (I(0, 1, i), I(1, 1, i), I(1, 1, i + 1), I(0, 1, i + 1))]
    F += [(I(0, 0, 0), I(1, 0, 0), I(1, 1, 0), I(0, 1, 0)), (I(0, 1, n - 1), I(1, 1, n - 1), I(1, 0, n - 1), I(0, 0, n - 1))]; g.ekle(V, F, KIR, 'boya')
g.cubuk((-.03, .362, -.075), (-.066, .372, -.075), .004, CEL, 'krom', 6)
# park ayağı (kapalı) ve arka fren
g.tup([(.04, .276, -.085), (.056, .272, -.12), (.078, .30, -.33), (.082, .304, -.36)], [.009, .0075, .0065, .0085], '#3a3d40', 'mat', 8); g.kutu((.034, .284, -.085), (.03, .024, .034), CEL, 'krom', .003)
def fren(o, p, u, on):  # yan çekmeli fren
    p, u = A(*p), birim(A(*u))
    for s in (-1, 1): o.tup(egri([p + A(s * -.008, 0, 0) + u * .012, p + A(s * .03, 0, 0) + u * .002, p + A(s * .033, 0, 0) - u * .028, p + A(s * .02, 0, 0) - u * .052], 8), np.linspace(.006, .0045, 8), CEL, 'krom', 6); o.kutu(p + A(s * .0165, 0, 0) - u * .054, (.009, .011, .034), SIY, 'mat', .002, yonelt(on))
    o.kure(p, (.008, .008, .01), CEL, 'krom', 8, 6)
fren(g, (0, .74, -.262), (0, .95, .3), (0, .3, -.95))
# suluk kafesi yerine pompa: üst borunun altında
g.cubuk((.0, .757, -.12), (0, .846, .24), .0095, '#d9dcde', 'krom', 10); g.cubuk((0, .75, -.15), (0, .757, -.12), .0112, SIY, 'mat', 10); g.cubuk((0, .846, .24), (0, .852, .265), .0112, SIY, 'mat', 10)

# ---------------- gidon grubu (direksiyon 0 iken bisiklet eksenlerinde)
h = Orgu()
for s in (-1, 1):
    h.tup(egri([X(s, (.032, .728, .405)), X(s, (.044, .62, .442)), X(s, (.05, .47, .502)), X(s, (.052, .385, .565)), X(s, (.052, WR, ZF - .004))], 14), np.linspace(.0148, .0082, 14), KIR, 'boya', 12, yassi=(1.12, .9))
    h.kutu((s * .052, WR, ZF), (.0045, .03, .03), CEL, 'krom', .002); h.torna([(0, -.007), (.0095, -.007), (.0095, .006), (0, .007)], CEL, 'krom', 6, 'x', (s * .062, WR, ZF))
h.tup([(-.046, .722, .407), (-.03, .738, .404), (.03, .738, .404), (.046, .722, .407)], [.015, .0175, .0175, .015], KIR, 'boya', 12)
uf = camurluk(h, ZF, .5, 2.55)
for s in (-1, 1):
    for a in (.62, 2.35): h.tup([A(s * .056, WR + .01, ZF), uf(a, s) + A(s * .002, 0, 0)], .0024, CEL, 'krom', 5)
h.tup([headT + yn * .018, headT + yn * .026, headT + yn * .0265], [.024, .024, .012], CEL, 'krom', 16); h.tup([headT + yn * .02, (0, 1.045, .3055), (0, 1.062, .3)], [.0125, .0125, .0135], CEL, 'krom', 14)
h.tup(egri([(0, 1.045, .304), (0, 1.06, .318), (0, 1.064, .338)], 6), [.014, .0135, .013, .013, .0145, .015], CEL, 'krom', 12); h.cubuk((-.021, 1.064, .338), (.021, 1.064, .338), .0168, CEL, 'krom', 14); h.kure((0, 1.0665, .2985), (.0135, .006, .0135), SIY, 'mat', 10, 6)
gd = [(-.31, 1.09, .15), (-.283, 1.09, .206), (-.25, 1.09, .27), (-.205, 1.0885, .335), (-.15, 1.083, .366), (-.07, 1.068, .35), (0, 1.064, .338)]; h.tup(egri(gd + [(-x, y, z) for x, y, z in gd[:-1][::-1]], 48), .0112, CEL, 'krom', 10)
for s in (-1, 1):
    a, b = X(s, (.258, 1.09, .256)), X(s, (.309, 1.09, .152)); n = 15; h.tup([a + (b - a) * i / n for i in range(n + 1)], [.0172 if i in (0, 1, n - 1, n) else (.0166 if i % 2 else .0154) for i in range(n + 1)], DERI, 'mat', 12)
    h.tup(egri([X(s, (.232, 1.078, .31)), X(s, (.262, 1.068, .285)), X(s, (.296, 1.058, .225)), X(s, (.32, 1.06, .165))], 10), [.0075, .0068, .006, .0056, .0054, .0054, .0054, .0054, .0058, .0066], CEL, 'krom', 7, yassi=(.7, 1.2)); h.kutu(X(s, (.232, 1.086, .305)), (.026, .03, .026), '#3a3d40', 'mat', .006, don('y', s * .62))
    h.tup(egri([X(s, (.224, 1.08, .318)), X(s, (.16, 1.105, .43)), X(s, (.06, 1.06, .468)), X(s, (.012, .94, .43)), X(s, (.012, .82, .425)) if s > 0 else (-.03, .86, .385)], 20), .0026, SIY, 'mat', 5)
fren(h, (0, .752, .432), (0, .95, -.3), (0, .3, .95))
# zil
h.torna([(0, .022), (.012, .0205), (.021, .015), (.026, .006), (.0275, -.001), (.024, -.003), (0, -.003)][::-1], CEL, 'krom', 20, 'y', (.12, 1.103, .36)); h.kure((.12, 1.126, .36), .0045, CEL, 'krom', 8, 6); h.cubuk((.12, 1.08, .36), (.12, 1.1, .36), .006, SIY, 'mat', 8); h.kutu((.15, 1.1, .352), (.022, .005, .009), SIY, 'mat', .002)
# far: ön çamurluğun üstünde
FZ = A(0, .806, .742); h.torna([(0, -.05), (.014, -.048), (.026, -.036), (.034, -.014), (.0375, .01), (.0395, .014), (.0395, .02), (.035, .021)], CEL, 'krom', 22, 'z', FZ); h.torna([(.035, .019), (.026, .0235), (.012, .026), (0, .0265)], '#fff6d8', 'cam', 22, 'z', FZ); h.tup([FZ + A(0, -.03, -.012), FZ + A(0, -.09, -.02)], .0052, CEL, 'krom', 6)
# hasır sepet
def kose(a, w, d, us=3.2): c, q = math.cos(a), math.sin(a); return A(math.copysign(abs(c) ** (2 / us), c) * w, 0, math.copysign(abs(q) ** (2 / us), q) * d)
SO, SN, SR = A(0, .842, .625), 30, 9; w_ = lambda k: (.148 + .03 * k, .098 + .024 * k); HAS = ['#c0914f', '#ad7c3f', '#b98848', '#a06f36', '#c79a5a']
for i in range(SN): a = i / SN * 2 * pi; h.tup([SO + kose(a, *w_(k)) + A(0, .205 * k, 0) for k in (0, .5, 1)], .0036, HAS[i % 5], 'mat', 4)
for j in range(SR):
    k = (j + .5) / SR; n = SN * 2; h.tup([SO + kose(i / n * 2 * pi, *w_(k)) * (1 + (.026 if (i // 2 + j) % 2 else -.026) * (1 if i % 2 == 0 else 0)) + A(0, .205 * k, 0) for i in range(n)], .0083, np.array(renk(HAS[j % 5])) * (.9 + r.random() * .2), 'mat', 5, True, yassi=(1.25, .62), yukari=(0, 1, 0))
for f in (0, pi): h.tup([SO + kose(i / 72 * 2 * pi, *w_(1.02)) * (1 + .03 * math.cos(i / 72 * 2 * pi * 18 + f)) + A(0, .211 + .0055 * math.sin(i / 72 * 2 * pi * 18 + f), 0) for i in range(72)], .0066, HAS[0 if f else 3], 'mat', 5, True)
for i in range(9): z = -.085 + i * .02125; e = .148 * (1 - (abs(z) / .1) ** 4) ** .25; h.kutu(SO + A(0, .004 + .0025 * (i % 2), z), (e * 2, .005, .02), HAS[i % 5], 'mat', 0)
for x in (-.1, 0, .1): h.kutu(SO + A(x, -.002, 0), (.016, .005, .186), HAS[1], 'mat', 0)
for s in (-1, 1): h.tup([(s * .056, WR + .012, ZF + .004), (s * .085, .62, .66), (s * .1, .838, .665)], .0036, CEL, 'krom', 6); h.tup([(s * .05, 1.068, .349), (s * .055, 1.03, .49), (s * .055, 1.0, .512)], .005, DERI, 'mat', 5, yassi=(.35, 1.4))
# simitler
def simit(o, M):
    q = Orgu(); n = 34
    for f in (0, pi): q.tup([A((.05 + .0095 * math.cos(3.5 * a * 2 + f)) * math.cos(a), .0095 * math.sin(3.5 * a * 2 + f), (.05 + .0095 * math.cos(3.5 * a * 2 + f)) * math.sin(a)) for a in np.linspace(0, 2 * pi, n, False)], .0125, '#a75f1f' if f else '#b56c27', 'mat', 6, True)
    for _ in range(30): a, b = r.random() * 6.283, r.uniform(-.2, 3.3); R = .05 + .0225 * math.cos(b); p = A(R * math.cos(a), .0212 * math.sin(b), R * math.sin(a)); q.kutu(p, (.0046, .0022, .0032), '#ecd6a0', 'mat', 0, don('y', r.random() * 6))
    h.birles(q, M, o)
simit(SO + A(-.062, .03, .01), don('z', .16)); simit(SO + A(.055, .032, -.012), don('z', -.2)); simit(SO + A(-.004, .064, .012), don('x', .25)); simit(SO + A(.012, .098, -.02), don('x', -.42) @ don('z', .3))
# bez peçete
V, F, n = [], [], 13
for i in range(n):
    for j in range(n): x, z = i / (n - 1) * 2 - 1, j / (n - 1) * 2 - 1; e = max(abs(x), abs(z)); V.append(SO + A(x * .15 * (1 - .06 * e), .012 + .19 * max(0, e - .72) ** 1.35 * 2.6 + .006 * math.sin(x * 9 + z * 5), z * .1 * (1 - .06 * e)))
for i in range(n - 1):
    for j in range(n - 1): a = i * n + j; F += [(a, a + 1, a + n + 1, a + n)]
k = n * n; V = V + [p - A(0, .002, 0) for p in V]; F += [tuple(q + k for q in f[::-1]) for f in F]; h.ekle(V, F, '#f1ece0', 'mat')
C = h.c[-1]
for i in range(n):
    for j in range(n):
        if i in (2, 3, 9, 10) or j in (2, 3, 9, 10): C[i * n + j] = renk('#c4474b')

# ---------------- tekerlek (göbek merkezli, eksen x)
t = Orgu(); R0, q = WR - .0205, .0205
pr = [(R0 + q * math.cos(a), q * math.sin(a)) for a in np.linspace(-2.5, 2.5, 15)]; pr = [(a + (-.0018 if i in (5, 9) else 0), b) for i, (a, b) in enumerate(pr)]
t.torna(pr, '#1b1b1d', 'mat', 72); C = t.c[-1]
for k in range(72):
    for i in range(15): C[k * 15 + i] = renk('#b98f5e') if i in (2, 12) else renk('#c49a68') if i in (1, 13) else renk('#242427') if i in (6, 7, 8) and k % 2 else renk('#151517')
t.torna([(.3165, -.0135), (.3185, -.0125), (.3165, -.0112), (.309, -.0108), (.309, .0108), (.3165, .0112), (.3185, .0125), (.3165, .0135), (.306, .0125), (.299, .007), (.299, -.007), (.306, -.0125)], CEL, 'krom', 72, kapali=True)
t.torna([(0, -.052), (.0055, -.052), (.0055, -.044), (.0125, -.043), (.0135, -.033), (.026, -.031), (.026, -.028), (.0135, -.025), (.0105, -.012), (.0105, .012), (.0135, .025), (.026, .028), (.026, .031), (.0135, .033), (.0125, .043), (.0055, .044), (.0055, .052), (0, .052)], CEL, 'krom', 18)
for i in range(32):
    s = 1 if i % 2 else -1; a = i / 32 * 2 * pi; b = a + (.95 if (i // 2) % 2 else -.95); p0, p1 = A(s * .0295, math.sin(b) * .0235, math.cos(b) * .0235), A(s * .003, math.sin(a) * .301, math.cos(a) * .301); y = p1 - p0
    t.cubuk(p0, p1, .00105, CEL, 'krom', 4); t.cubuk(p0 + y * .955, p1, .0023, '#c9a24a', 'krom', 5)
t.tup([(0, .299 * math.sin(.1), .299 * math.cos(.1)), (0, .265 * math.sin(.1), .265 * math.cos(.1)), (0, .262 * math.sin(.1), .262 * math.cos(.1))], [.0032, .0032, .0018], '#c9a24a', 'krom', 6)
for a in (pi / 2 + .05, -pi / 2 + .05): t.kutu((0, .2 * math.sin(a), .2 * math.cos(a)), (.012, .036, .062), '#ff8a00', 'boya', .004, don('x', -a + pi / 2))

# ---------------- aynakol
k = Orgu(); disli(k, (0, 0), r1, 42, PX, .003, CEL)
k.torna([(.0, -.0565), (.026, -.0565), (.028, -.0535), (.028, -.05), (0, -.05)], '#b9bdc0', 'krom', 20)
for i in range(5): a = i * 2 * pi / 5 + .3; k.kutu((PX - .0042, .05 * math.cos(a), .05 * math.sin(a)), (.0045, .062, .013), '#eceef0', 'krom', .002, don('x', -a)); k.torna([(0, -.004), (.0052, -.004), (.0052, 0)], '#8f9599', 'krom', 6, 'x', (PX - .006, .078 * math.cos(a), .078 * math.sin(a)))
k.cubuk((-.094, 0, 0), (.094, 0, 0), .0085, CEL, 'krom', 12)
for s in (-1, 1):
    y = -s; k.tup([(s * .083, y * -.014, 0), (s * .083, y * -.006, 0), (s * .085, y * .05, 0), (s * .088, y * (CR - .02), 0), (s * .088, y * (CR + .006), 0), (s * .088, y * (CR + .013), 0)], [.0105, .0155, .0115, .0098, .0118, .007], CEL, 'krom', 10, yassi=(1, .62), yukari=(0, 0, 1))
    k.torna([(0, -.004), (.0095, -.004), (.0095, .004), (0, .004)], '#55595d', 'krom', 12, 'x', (s * .092, 0, 0))

# ---------------- pedal (sağ +x tarafı; öbürü oyunda aynalanır)
p = Orgu(); p.cubuk((-.05, 0, 0), (.044, 0, 0), .0062, CEL, 'krom', 8); p.torna([(.011, -.03), (.0135, -.028), (.0135, .038), (.011, .041), (0, .041)], '#33363a', 'mat', 12)
for z in (-.034, .034):
    p.kutu((.004, 0, z), (.088, .0225, .019), SIY, 'mat', .005, None, 2)
    for x in np.linspace(-.032, .04, 8): p.kutu((x, 0, z), (.0045, .026, .0195), '#26282b', 'mat', 0)
    p.kutu((.004, 0, z * 1.31), (.05, .013, .004), '#ff8a00', 'boya', .0015)
for x in (-.041, .049): p.kutu((x, 0, 0), (.0035, .02, .09), CEL, 'krom', .0015)

obs = [nesne('govde', g, mal), nesne('gidon', h, mal), nesne('teker', t, mal, (0, WR, ZR)), nesne('aynakol', k, mal, BB), nesne('pedal', p, mal, (.135, BB[1] - CR, BB[2]))]
for o in obs: print(o.name, ucgen([o]))
on = obs[2].copy(); on.location = (0, -ZF, WR); bpy.context.scene.collection.objects.link(on); golgele(obs, .16, .7, 20)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; pd = obs[4].copy(); pd.scale = (-1, 1, 1); pd.location = (-.135, -BB[2], BB[1] + CR); bpy.context.scene.collection.objects.link(pd)
    resim(d + '/b1.png', (-3.3, 1.2, 1.1), (0, .56, .08), 1300, 850, 60); resim(d + '/b2.png', (1.15, 1.45, 1.75), (0, .8, .42), 1100, 850, 62); resim(d + '/b3.png', (-1.0, .95, -1.35), (0, .6, -.3), 1100, 850, 58)
    bpy.data.objects.remove(pd)
bpy.data.objects.remove(on)
for o in obs[2:]: o.location = (0, 0, 0)
obs += [uzak(o, .2) for o in obs]
disa('bisiklet', obs)
