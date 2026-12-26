# Özel yapıların kubbe, minare ve girişleri: public/model/yapi.glb
#   blender -b --factory-startup --python araclar/blender/yapi.py [-- --resim <klasör>]
# Sahil Yeni Cami, Hacı Ahmet Camii ve konak girişi 2005 tarihli fotoğraflardaki biçimlere göre kuruldu; hamam ve Kaymakamlık girişi oyundaki görünüme göre.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); obs = []; pi = math.pi
def yaz(ad, o, golge=.5, u=None, isin=20, **k): obs.append(parca(ad, o, golge, isin=isin, **k)); (obs.append(parca(ad + '_u', u, golge, isin=10, **k)) if u else None)
def halka(o, y, R, r, c, mat, n=24, k=6): a = np.arange(n) / n * 2 * pi; return o.tup(np.array([(math.sin(t) * R, y, math.cos(t) * R) for t in a]), r, c, mat, k, kapali=True)
def don_(o, q, a, R, y=0): return o.birles(q, don('y', a), don('y', a) @ A(0, 0, R) + A(0, y, 0))  # q'nun z+ yüzü dışa bakar
KUR, ALT, MER = '#a9b2b7', 'm.25', '#dcd6cb'

# ---------------- ortak parçalar
def serit(o, ic, dis, z0, z1, c, mat):
    n = len(ic); V = [(x, y, z) for l, z in ((ic, z1), (dis, z1), (ic, z0), (dis, z0)) for x, y in l]; F = []
    for i in range(n - 1): j = i + 1; F += [(i, n + i, n + j, j), (n + i, 3 * n + i, 3 * n + j, n + j), (2 * n + i, i, j, 2 * n + j)]
    return o.ekle(V, F + [(0, 2 * n, 3 * n, n), (n - 1, 2 * n - 1, 4 * n - 1, 3 * n - 1)], c, mat)
def kemer(w, h, m, e=0): return [(w + e, 0)] + [(math.cos(t) * (w + e), h - w + math.sin(t) * (w + e)) for t in np.linspace(0, pi, m)] + [(-w - e, 0)]
def kpen(w, h, cer, y=True, d=.09, kal=.1, cam='#26323a', demir='#2b3033'):
    """Kemerli pencere: w yarı genişlik, h toplam yükseklik; yüzü z+, arkası z=0"""
    q = Orgu(); m = 13 if y else 6; ic = kemer(w, h, m); q.ekle([(x, k, .015) for x, k in ic], [tuple(range(len(ic)))], cam, 'd.12'); serit(q, ic, kemer(w, h, m, kal), 0, d, cer, 'd.85')
    if y:
        serit(q, kemer(w - .045, h - .045, m), kemer(w, h, m), .01, .05, '#e9e6dd', 'd.5'); q.kutu((0, -.045, d * .7), (2 * w + 2 * kal + .12, .09, d * 1.4 + .04), cer, 'd.8', 0); q.kutu((0, h + kal * .4, d * .65), (.16, .24, d * 1.3), cer, 'd.8', 0)
        for x in np.linspace(-w, w, 5)[1:-1]: t = h - w + math.sqrt(w * w - x * x); q.cubuk((x, 0, .055), (x, t, .055), .012, demir, 'm.5', 5)
        for k in np.arange(.3, h - w * .3, .32): x = w if k < h - w else math.sqrt(max(0, w * w - (k - h + w) ** 2)); q.cubuk((-x, k, .06), (x, k, .06), .012, demir, 'm.5', 5)
    return q
def kubbe(o, R, sq, y0, dil, y=True, c=KUR, mat='d.42', yarim=False, tohum=3):
    """Dilimli kurşun kubbe: her dilimde levha ekleri, dikişlerde kabartma, aşağı doğru akan soluk izler"""
    r = np.random.RandomState(tohum); n = dil * (3 if y else 1); M = 26 if y else 8; e = np.linspace(0, pi / 2 * .985, M); a = (np.arange(n) + (.5 if y else 0)) / n * 2 * pi; iz = np.repeat(r.uniform(.84, 1.12, dil), n // dil); V, C = [], []; renk0 = renk(c) if isinstance(c, str) else c
    for j, t in enumerate(e):
        k = 1 + (.0035 if y and j % 4 == 0 else 0); lev = r.uniform(.93, 1.06, dil) if j % 4 == 0 else lev
        for i in range(n): V.append((math.sin(a[i]) * math.cos(t) * R * k, y0 + math.sin(t) * R * sq * k, math.cos(a[i]) * math.cos(t) * R * k)); C.append(renk0 * iz[i] * np.repeat(lev, n // dil)[i] * (1 + .1 * math.sin(t)))
    F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(M - 1) for i in range(n)]; o.ekle(V, F + [tuple((M - 1) * n + i for i in range(n))], C, mat)
    if y:
        for i in range(dil):
            q = i / dil * 2 * pi; p = [(math.sin(q) * math.cos(t) * R, y0 + math.sin(t) * R * sq, math.cos(q) * math.cos(t) * R) for t in np.linspace(.0, pi / 2 * .95, 11)]; o.tup(p, .012 + R * .0028, renk0 * .93, mat, 4, uc=False)
    return y0 + R * sq
def alem(o, y0, b, y=True, z=0, x=0):
    """Altın alem: küp, armut, hilal; b toplam boy"""
    n = 14 if y else 5; o.torna([(r * b, y0 + h * b) for r, h in ((.12, -.03), (.13, .01), (.035, .07), (.04, .12), (.115, .2), (.115, .24), (.03, .32), (.03, .36), (.075, .43), (.03, .5), (.022, .56), (.045, .61), (.012, .66), (0, .67))], '#d8ad45', ALT, n, 'y', (x, 0, z))
    a = np.linspace(-pi / 2 - 2.35, -pi / 2 + 2.35, 13 if y else 7); o.tup([(x + math.cos(t) * .13 * b, y0 + .82 * b + math.sin(t) * .13 * b, z) for t in a], np.sin(np.linspace(.12, pi - .12, len(a))) * .036 * b + .002, '#d8ad45', ALT, 6 if y else 3)
def serefe(o, y0, r0, R, c, y=True, demir=False):
    """Şerefe: basamaklı çıkma, taban, şebekeli korkuluk; döner: korkuluğun üst yüksekliği"""
    n = 24 if y else 10; d = R - r0; o.torna([(r0, y0), (r0 + .06, y0 + .04), (r0 + .06, y0 + .12), (r0 + d * .3, y0 + .3), (r0 + d * .3, y0 + .42), (r0 + d * .62, y0 + .6), (r0 + d * .62, y0 + .72), (R, y0 + .88), (R + .05, y0 + .9), (R + .05, y0 + 1.02), (r0 * .5, y0 + 1.02)], c, 'd.85', n, 'y'); t = y0 + 1.02
    if not y: o.torna([(R - .05, t), (R, t), (R, t + .95), (R - .08, t + .95), (R - .08, t)], renk(c) * .9, 'd.85', n, 'y'); return t + .95
    for s, (z0, r1, r2) in enumerate(((.13, r0 + .06, r0 + d * .3), (.43, r0 + d * .3, r0 + d * .62))):
        for i in range(24): a = (i + s * .5) / 24 * 2 * pi; q = Orgu(); q.kutu((0, .08, 0), (.09, .16, (r2 - r1) * 1.2), c, 'd.85', .02); don_(o, q, a, (r1 + r2) / 2, y0 + z0)
    for i in range(16):  # korkuluk levhaları: ortası delikli
        a = i / 16 * 2 * pi; w = 2 * R * math.tan(pi / 16); q = Orgu(); q.kutu((w / 2, .5, 0), (.12, 1.0, .13), c, 'd.8', .015, don('y', pi / 16))
        q.kutu((0, .08, 0), (w, .16, .07), c, 'd.8', .01); q.kutu((0, .86, 0), (w, .1, .07), c, 'd.8', .01)
        for x in np.linspace(-w / 2, w / 2, 6)[1:-1]: q.kutu((x, .48, 0), (.045, .68, .045), c, 'd.8', 0)
        for k in (.32, .6): q.kutu((0, k, 0), (w, .035, .04), c, 'd.8', 0)
        don_(o, q, a, R - .03, t)
    halka(o, t + .95, R - .02, .055, c, 'd.75', 32, 8); return t + .95
def govde(o, y0, y1, r0, r1, c, y=True, yiv=12):
    """Minare gövdesi: hafif daralan, yivli"""
    n = yiv * 4 if y else 12; V, C, F = [], [], []; k = renk(c); rr = np.random.RandomState(int(y0 * 10)); S = max(2, int((y1 - y0) / .55)) if y else 1
    for j in range(S + 1):
        t = j / S; h = y0 + (y1 - y0) * t; R = r0 + (r1 - r0) * t; u = rr.uniform(.96, 1.03)
        for i in range(n): a = i / n * 2 * pi; e = (1 - .028 * (1 - abs(math.cos(a * yiv / 2)) ** .6)) if y else 1; V.append((math.sin(a) * R * e, h, math.cos(a) * R * e)); C.append(k * u)
    F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(S) for i in range(n)]; return o.ekle(V, F, C, 'd.85')
def kulah(o, y0, r, h, y=True, c=KUR):
    n = 16 if y else 10; k = renk(c); o.torna([(r * .8, y0 - .03), (r + .1, y0), (r + .1, y0 + .08), (r + .02, y0 + .16)] + [(r * (1 - t) ** .93 + .02, y0 + .16 + h * t) for t in np.linspace(.0, 1, 9 if y else 3)], k, 'd.42', n, 'y')
    if y: [o.cubuk((math.sin(a) * (r + .03), y0 + .16, math.cos(a) * (r + .03)), (0, y0 + .16 + h * 1.0, 0), .028, k * .93, 'd.42', 4, .006) for a in np.arange(16) / 16 * 2 * pi]
    alem(o, y0 + h, 1.7, y); return y0 + h + 1.7
def taban_(o, y1, R, r, c, y=True):
    """Kürsü (sekizgen) ve pabuç; kürsü yüzlerinde kör kemerler"""
    b = R * math.cos(pi / 8); q = Orgu(); q.torna([(R * 1.06, 0), (R * 1.06, .9), (R, 1.0), (R, y1 - 1.7), (R * 1.06, y1 - 1.6), (R * 1.06, y1 - 1.4), (R * .98, y1 - 1.35)], c, 'd.9', 8, 'y'); o.birles(q, don('y', pi / 8)); V = [(math.sin(k) * R * .98, y1 - 1.35, math.cos(k) * R * .98) for k in np.arange(16) / 16 * 2 * pi]
    q = Orgu(); W = [(math.sin(k) * r * 1.03, y1, math.cos(k) * r * 1.03) for k in np.arange(16) / 16 * 2 * pi]; V = [tuple(A(*v) * A(m, 1, m)) for v, m in zip(V, [math.cos(pi / 8) if i % 2 == 0 else 1 for i in range(16)])]; q.ekle(V + W, [(i, (i + 1) % 16, 16 + (i + 1) % 16, 16 + i) for i in range(16)], c, 'd.9'); o.birles(q); o.torna([(r, y1 - .02), (r * 1.1, y1), (r * 1.1, y1 + .16), (r, y1 + .2)], c, 'd.8', 24 if y else 10, 'y')
    if y:
        for i in range(8): q = Orgu(); serit(q, kemer(R * .24, y1 - 3.4, 9), kemer(R * .24, y1 - 3.4, 9, .07), 0, .05, renk(c) * 1.03, 'd.85'); q.ekle([(x, k, .008) for x, k in kemer(R * .24, y1 - 3.4, 9)], [tuple(range(11))], renk(c) * .86, 'd.92'); don_(o, q, i * pi / 4, b, 1.4)
        q = Orgu(); q.kutu((0, 1.0, .02), (.78, 2.0, .06), '#4c4038', 'd.6', .01); [q.kutu((x, 1.0, .055), (.3, 1.7, .02), '#5d4f45', 'd.6', .006) for x in (-.18, .18)]; q.cubuk((.05, 1.0, .06), (.05, 1.0, .12), .02, '#b9a05a', 'm.3', 8); don_(o, q, 0, R * 1.06 * math.cos(pi / 8), .5)

# ---------------- Sahil Yeni Cami: 24,6 x 15,9 m çatının üstü. y=0 çatı düzeyi, x uzun eksen
def sahilkubbe(y):
    o = Orgu(); T_, S, CR = '#dccbc0', '#cfc2b6', '#efe9df'; b = .03 if y else 0
    o.kutu((0, .14, 0), (25.4, .28, 16.7), CR, 'd.8', b); o.kutu((0, .34, 0), (25.0, .14, 16.3), renk(KUR) * .9, 'd.5', b); o.kutu((0, .5, 0), (24.2, .2, 15.5), renk(KUR), 'd.5', b)
    # sekizgen alt kat: kemerli pencereler, saçak
    q = Orgu(); R0 = 8.35; q.torna([(R0, .4), (R0, 2.0), (R0 + .18, 2.08), (R0 + .18, 2.24), (7.1, 2.62)], T_, 'd.85', 8, 'y'); o.birles(q, don('y', pi / 8)); ap = R0 * math.cos(pi / 8)
    q = Orgu(); q.torna([(R0 + .2, 2.2), (R0 + .22, 2.26), (7.0, 2.7)], KUR, 'd.45', 8, 'y'); o.birles(q, don('y', pi / 8))
    for i in range(8):
        for x in ((-1.9, 0, 1.9) if i % 2 == 0 or i % 4 else (0,)): p = kpen(.36, 1.12, CR, y, .1, .1); q = Orgu(); q.birles(p, None, A(x, 0, 0)); don_(o, q, i * pi / 4, ap, .68) if i % 4 != 2 else None
    # köşe ağırlık kuleleri
    for i in range(4):
        q = Orgu(); q.torna([(.62, .4), (.62, 3.1), (.72, 3.16), (.72, 3.3)], T_, 'd.85', 8, 'y'); kubbe(q, .68, .95, 3.3, 8, y, tohum=i); alem(q, 3.92, .7, y); a = pi / 4 + i * pi / 2; o.birles(q, None, A(math.sin(a) * 8.0, 0, math.cos(a) * 8.0) * A(1, 1, .93))
    # kasnak: 16 kemerli pencere, aralarında yarım sütunlar
    N = 48 if y else 16; o.torna([(6.95, 2.5), (6.95, 4.75), (7.12, 4.85), (7.12, 5.0), (7.24, 5.06), (7.24, 5.2), (6.9, 5.24)], T_, 'd.85', N, 'y'); o.torna([(7.26, 5.18), (7.27, 5.24), (6.98, 5.36), (6.98, 5.4)], KUR, 'd.45', N, 'y')
    for i in range(16):
        don_(o, kpen(.5, 1.62, CR, y, .13, .13), i / 16 * 2 * pi, 6.9, 2.92)
        if y: q = Orgu(); q.cubuk((0, 2.62, 0), (0, 4.7, 0), .12, CR, 'd.8', 10); q.kutu((0, 2.68, 0), (.32, .12, .3), CR, 'd.8', .02); q.kutu((0, 4.66, 0), (.34, .14, .32), CR, 'd.8', .02); don_(o, q, (i + .5) / 16 * 2 * pi, 6.95)
    t = kubbe(o, 7.02, .6, 5.36, 32, y); alem(o, t - .04, 2.4, y)
    # uzun eksende yarım kubbeler
    for s in (-1, 1):
        q = Orgu(); q.torna([(3.3, .4), (3.3, 1.72), (3.44, 1.8), (3.44, 1.96), (3.2, 2.0)], T_, 'd.85', 28 if y else 12, 'y'); q.torna([(3.46, 1.94), (3.47, 2.0), (3.28, 2.08)], KUR, 'd.45', 28 if y else 12, 'y')
        for i in range(-2, 3): don_(q, kpen(.34, 1.0, CR, y, .1, .09), i * .52, 3.28, .66)
        kubbe(q, 3.32, .62, 2.05, 20, y, tohum=8 + s); o.birles(q, don('y', s * pi / 2), A(s * 7.9, 0, 0))
    # köşelerde küçük kubbeler
    for sx in (-1, 1):
        for sz in (-1, 1):
            q = Orgu(); q.torna([(1.62, .4), (1.62, 1.1), (1.74, 1.16), (1.74, 1.28), (1.5, 1.32)], T_, 'd.85', 8, 'y'); [don_(q, kpen(.2, .5, CR, False, .05, .06), k * pi / 4 + pi / 8, 1.62 * math.cos(pi / 8), .5) for k in range(8)] if y else 0; kubbe(q, 1.6, .72, 1.28, 14, y, tohum=sx * 2 + sz + 5); alem(q, 2.4, .95, y); o.birles(q, None, A(sx * 10.2, 0, sz * 5.95))
    return o
yaz('sahilkubbe', sahilkubbe(True), .8, sahilkubbe(False), 20, keskin=32)
def sahilminare(y):
    o = Orgu(); c = '#e3d9d0'; taban_(o, 8.4, 1.62, 1.14, c, y); govde(o, 8.55, 16.4, 1.13, 1.06, c, y); t = serefe(o, 16.4, 1.06, 1.78, '#efe8df', y); govde(o, 17.4, 24.0, .98, .93, c, y); t = serefe(o, 24.0, .93, 1.58, '#efe8df', y); govde(o, 25.0, 30.6, .84, .8, c, y)
    for a, h in ((0, 17.45), (pi, 25.05)): q = Orgu(); q.kutu((0, .85, 0), (.6, 1.7, .08), '#4c4038', 'd.6', .01 if y else 0); don_(o, q, a, .95 if h < 20 else .82, h)
    o.torna([(.8, 30.4), (.95, 30.55), (.95, 30.75), (.86, 30.8)], '#efe8df', 'd.8', 24 if y else 10, 'y'); kulah(o, 30.75, .9, 6.6, y); return o
yaz('sahilminare', sahilminare(True), .5, sahilminare(False), 16, keskin=32)

# ---------------- Hacı Ahmet Camii'nin ahşap minaresi: kahverengi dikey tahtalar, demir şerefe korkuluğu, hoparlörler. y=0 saçağın 1 m altı
def ahsapminare(y):
    o = Orgu(); c = renk('#97725b'); R = random.Random(9); n = 12
    def tahta(y0, y1, r0, r1):
        q = Orgu(); q.torna([(r0, y0), (r1, y1)], c * .7, 'd.75', n, 'y'); o.birles(q)
        if not y: return
        for i in range(n):  # her yüzde üç tahta, köşede çıta
            a = (i + .5) / n * 2 * pi; w0, w1 = 2 * r0 * math.sin(pi / n), 2 * r1 * math.sin(pi / n)
            for k in range(3):
                g = c * R.uniform(.82, 1.12); e = .006; u0, u1 = k / 3 - .5, (k + 1) / 3 - .5; ap0, ap1 = r0 * math.cos(pi / n), r1 * math.cos(pi / n); M = don('y', a); P = [(u0 * w0 + e, y0, ap0), (u1 * w0 - e, y0, ap0), (u1 * w1 - e, y1, ap1), (u0 * w1 + e, y1, ap1)]; V = [M @ (A(*p) + A(0, 0, z)) for z in (.028, 0) for p in P]; o.ekle(V, [(0, 1, 2, 3), (1, 5, 6, 2), (4, 0, 3, 7)], g, 'd.7')
            a = i / n * 2 * pi; o.cubuk((math.sin(a) * (r0 + .01), y0, math.cos(a) * (r0 + .01)), (math.sin(a) * (r1 + .01), y1, math.cos(a) * (r1 + .01)), .035, c * .9, 'd.65', 6)
        for h in np.arange(y0 + 1.6, y1 - .5, 1.9): t = (h - y0) / (y1 - y0); q = Orgu(); r = r0 + (r1 - r0) * t; q.torna([(r, h - .05), (r + .055, h - .04), (r + .055, h + .04), (r, h + .05)], c * .85, 'd.65', n, 'y'); o.birles(q)
    tahta(-1.5, 5.4, 1.02, .93)
    q = Orgu(); q.torna([(.93, 5.35), (1.02, 5.42), (1.02, 5.52), (1.2, 5.7), (1.2, 5.78), (1.48, 5.98), (1.56, 6.0), (1.56, 6.14), (.5, 6.14)], c * 1.05, 'd.7', n, 'y'); o.birles(q)
    if y:
        for i in range(n): a = (i + .5) / n * 2 * pi; q = Orgu(); q.kutu((0, 0, 0), (.07, .1, .62), c * .85, 'd.7', .012, don('x', -.72)); don_(o, q, a, 1.2, 5.68)
        for i in range(24): a = i / 24 * 2 * pi; o.cubuk((math.sin(a) * 1.48, 6.12, math.cos(a) * 1.48), (math.sin(a) * 1.48, 7.08, math.cos(a) * 1.48), .022 if i % 4 == 0 else .011, '#3a3d40', 'm.5', 6)
    for h, r in ((7.08, .024), (6.62, .013), (6.24, .013)): halka(o, h, 1.48, r, '#3a3d40', 'm.5', 24 if y else 12, 6 if y else 3)
    tahta(6.14, 9.1, .74, .7); q = Orgu(); q.kutu((0, .9, .0), (.56, 1.75, .05), c * .6, 'd.6', .01 if y else 0); don_(o, q, 0, .75, 6.16)
    for i, a in enumerate((.6, 2.2, 3.8, 5.3)):  # hoparlörler
        q = Orgu(); m = 18 if y else 6; q.torna([(.05, -.3), (.075, -.28), (.075, -.12), (.05, -.1), (.06, 0), (.1, .12), (.17, .22), (.25, .28), (.262, .285), (.245, .275), (.16, .2), (.05, .08), (0, .08)], '#c9cbc6', 'd.45', m, 'z'); q.cubuk((0, -.06, -.2), (0, -.32, -.2), .018, '#55595c', 'm.5', 6); o.birles(q, don('y', a) @ don('x', .05), A(math.sin(a) * 1.55, 7.36, math.cos(a) * 1.55))
        if y: a += .55; q = Orgu(); q.torna([(0, 0), (.07, .0), (.075, .02), (.075, 1.0), (.06, 1.05), (0, 1.05)], '#e9e4c9', 'd.35', 12, 'y'); o.birles(q, None, A(math.sin(a) * 1.53, 6.62, math.cos(a) * 1.53))
    q = Orgu(); q.torna([(.7, 9.02), (1.08, 9.08), (1.1, 9.2), (.98, 9.26)], c, 'd.7', n, 'y'); o.birles(q); kulah(o, 9.2, 1.0, 3.3, y, '#8f9a9f'); return o
yaz('ahsapminare', ahsapminare(True), .4, ahsapminare(False), 18, keskin=30)
# ---------------- caminin duvarındaki yuvarlak kemerli ahşap pencere; y=0 denizlik, z=0 duvar yüzü
def camipen(y):
    o = Orgu(); W, H, K, C = .42, .92, '#8a5c43', '#222d35'; n = 14 if y else 6
    kem = lambda r, a, z: [(-r, a, z)] + [(-r * math.cos(pi * i / n), H + r * math.sin(pi * i / n), z) for i in range(n + 1)] + [(r, a, z)]
    def halka_(r0, r1, z, z0, c):  # kemerli çerçeve: ön yüz, dış yan, iç yan
        a, b, d, e = kem(r0, 0, z), kem(r1, 0, z), kem(r0, 0, z0), kem(r1, 0, z0); m = len(a); o.ekle(a + b + d + e, [f for i in range(m - 1) for f in ((i, i + m, i + m + 1, i + 1), (i, i + 1, i + 2 * m + 1, i + 2 * m), (i + m, i + 3 * m, i + 3 * m + 1, i + m + 1))], c, 'd.6')
    halka_(W + .035, W, .012, .0, '#cfcabf'); halka_(W, W - .07, .045, .0, K); q = kem(W - .06, 0, .008); o.ekle(q, [tuple(range(len(q)))[::-1]], C, 'd.12')
    b = .004 if y else 0; o.kutu((0, .035, .024), (2 * W, .07, .044), K, 'd.6', b); o.kutu((0, H, .022), (2 * W - .08, .05, .034), K, 'd.6', b); o.kutu((0, H / 2, .024), (.075, H, .04), K, 'd.6', b)
    [o.kutu((e * .19, .5, .018), (.3, .028, .024), K, 'd.6') for e in (-1, 1)]
    for a in (pi / 3, pi / 2, 2 * pi / 3) if y else (pi / 2,): o.cubuk((0, H, .018), ((W - .05) * math.cos(a), H + (W - .05) * math.sin(a), .018), .014, K, 'd.6', 6)
    o.kutu((0, -.02, .03), (2 * W + .1, .04, .07), '#d8d3c8', 'd.85', b); return o
yaz('camipen', camipen(True), .3, camipen(False), 16, keskin=35)

# ---------------- genel kubbeli camiler: kubbe yarıçapı 6 m (oyunda ölçeklenir), köşe kubbesi, tek şerefeli minare
def camikubbe(y):
    o = Orgu(); T_, CR = '#e6dfd0', '#f1ece1'; N = 40 if y else 16; o.torna([(6.5, -.6), (6.5, .12), (6.36, .2), (6.22, .22), (6.22, 1.72), (6.36, 1.8), (6.36, 1.94), (6.05, 1.98)], T_, 'd.88', N, 'y'); o.torna([(6.52, .1), (6.53, .16), (6.2, .34)], KUR, 'd.45', N, 'y'); o.torna([(6.38, 1.92), (6.39, 1.98), (6.02, 2.1)], KUR, 'd.45', N, 'y')
    for i in range(16): don_(o, kpen(.34, 1.02, CR, y, .1, .1), i / 16 * 2 * pi, 6.18, .52)
    t = kubbe(o, 6.05, .74, 2.05, 28, y); alem(o, t - .04, 2.0, y); return o
yaz('camikubbe', camikubbe(True), .6, camikubbe(False), 18, keskin=32)
def camikose(y):
    o = Orgu(); o.torna([(1.2, -.1), (1.2, .55), (1.3, .6), (1.3, .7), (1.1, .74)], '#e6dfd0', 'd.88', 8, 'y'); kubbe(o, 1.17, .78, .7, 12, y); alem(o, 1.6, .8, y); return o
yaz('camikose', camikose(True), .4, camikose(False), 16, keskin=32)
def camiminare(y):  # boy 26,5 + külah
    o = Orgu(); c = '#ece7da'; taban_(o, 7.6, 1.6, 1.08, c, y); govde(o, 7.75, 21.1, 1.07, .97, c, y); serefe(o, 21.1, .97, 1.7, '#f3efe5', y); govde(o, 22.1, 26.7, .86, .82, c, y); q = Orgu(); q.kutu((0, .85, 0), (.6, 1.7, .08), '#4c4038', 'd.6', .01 if y else 0); don_(o, q, 0, .84, 22.15); o.torna([(.82, 26.5), (.97, 26.65), (.97, 26.85), (.88, 26.9)], '#f3efe5', 'd.8', 24 if y else 10, 'y'); kulah(o, 26.85, .92, 5.2, y); return o
yaz('camiminare', camiminare(True), .5, camiminare(False), 16, keskin=32)

# ---------------- hamam kubbesi: horasan sıvalı, fil gözü camlı; yarıçap 4 m
def hamamkubbe(y):
    o = Orgu(); R, sq = 4, .7; r = np.random.RandomState(4); n, M = (56, 22) if y else (16, 7); k = renk('#b3a68f'); o.torna([(4.2, -.35), (4.2, .3), (4.32, .36), (4.32, .5), (4.0, .56)], '#a99c86', 'd.95', 8 if not y else 40, 'y'); V, C = [], []
    for j in range(M):
        t = j / (M - 1) * pi / 2 * .97
        for i in range(n): a = i / n * 2 * pi; g = 1 + (.006 * math.sin(a * 7 + j) + .005 * math.sin(a * 13 - j * 2.1)) * (1 if y else 0); V.append((math.sin(a) * math.cos(t) * R * g, .5 + math.sin(t) * R * sq * g, math.cos(a) * math.cos(t) * R * g)); C.append(k * (.9 + .1 * math.sin(a * 5 + 1.3 * j) * math.cos(a * 3 - j * .7) + r.uniform(-.05, .05) + .08 * math.sin(t)))
    o.ekle(V, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(M - 1) for i in range(n)] + [tuple((M - 1) * n + i for i in range(n))], C, 'd.95')
    for m, t, s in ((16, .42, 0), (13, .72, .5), (9, 1.0, 0), (5, 1.26, .5)):
        for i in range(m):
            a = (i + s) / m * 2 * pi; p = A(math.sin(a) * math.cos(t) * R, .5 + math.sin(t) * R * sq, math.cos(a) * math.cos(t) * R); N = birim(A(math.sin(a) * math.cos(t) / R, math.sin(t) / (R * sq), math.cos(a) * math.cos(t) / R)); q = Orgu(); q.torna([(.2, -.05), (.2, .05), (.17, .085), (.13, .085), (.13, .03)], '#978a75', 'd.9', 14 if y else 6, 'z'); q.torna([(.135, .03), (.12, .09), (.075, .135), (0, .15)], '#5f8a80', 'd.06', 12 if y else 5, 'z'); o.birles(q, yonelt(N, (0, 1, 0) if abs(N[1]) < .95 else (0, 0, 1)), p)
    q = Orgu(); q.torna([(.55, 3.1), (.55, 3.72), (.64, 3.78), (.64, 3.86), (.5, 3.9)], '#a99c86', 'd.92', 8, 'y'); [don_(q, kpen(.11, .38, '#978a75', False, .04, .05), i * pi / 4 + pi / 8, .55 * math.cos(pi / 8), 3.26) for i in range(8)] if y else 0; kubbe(q, .56, .8, 3.86, 8, y, '#9ba3a6'); o.birles(q); return o
yaz('hamamkubbe', hamamkubbe(True), .5, hamamkubbe(False), 18, keskin=35)

# ---------------- Abana Evi girişi: dört sütunlu, kemerli sundurma. y=0 kapı eşiği, duvar z=0, kapı ortada
def aevgiris(y):
    o = Orgu(); B_, b = '#f0eee7', .012 if y else 0; W, D = 1.75, 1.55; o.kutu((0, -.9, D / 2), (2 * W + .1, 1.78, D), '#dfdbd1', 'd.92', b); o.kutu((0, -.03, D / 2 + .02), (2 * W + .24, .08, D + .1), '#b9b4a8', 'd.7', .015 if y else 0)
    n = 9; [o.kutu((0, -.1 - i * .175, D + .16 + i * .29), (1.5, .14 + .0, .34), '#c2bdb1', 'd.75', b) for i in range(n)]; [o.kutu((0, -.17 - i * .175 - .9, D + .16 + i * .29), (1.4, 1.8, .3), '#dfdbd1', 'd.92', 0) for i in range(n)]
    X = [-W + .1, -.8, .8, W - .1]
    def sutun(x, z):
        o.kutu((x, .12, z), (.24, .24, .24), B_, 'd.55', b); o.kutu((x, 1.2, z), (.16, 2.0, .16), B_, 'd.55', .02 if y else 0, seg=1); o.kutu((x, 2.2, z), (.26, .1, .26), B_, 'd.55', b); o.kutu((x, 2.11, z), (.21, .07, .21), B_, 'd.55', b)
    for x in X: sutun(x, D - .12)
    for x in (X[0], X[3]): sutun(x, .1)
    def kem(a, c, M, kay, m=13):
        w = (c - a) / 2 - .06; P = [(math.cos(t) * w, 2.24 + math.sin(t) * min(.34, w * .5)) for t in np.linspace(0, pi, m if y else 5)]; q = Orgu(); serit(q, P, [(x * (1.0 + .06 / w), 2.68) for x, _ in P], -.05, .05, B_, 'd.55'); V = [(x, h, -.05) for x, h in P] + [(x * (1 + .06 / w), 2.68, -.05) for x, _ in P]; m_ = len(P); q.ekle(V, [(i + 1, m_ + i + 1, m_ + i, i) for i in range(m_ - 1)], B_, 'd.55'); o.birles(q, M, A(*kay))
    for a, c in zip(X, X[1:]): kem(a, c, np.eye(3), ((a + c) / 2, 0, D - .12))
    for x in (X[0], X[3]): kem(.1, D - .12, don('y', pi / 2), (x, 0, D / 2))
    o.kutu((0, 2.75, D / 2), (2 * W + .1, .16, D + .04), B_, 'd.6', b); o.kutu((0, 2.88, D / 2 + .05), (2 * W + .36, .1, D + .22), B_, 'd.6', b); o.kutu((0, 2.955, D / 2 + .05), (2 * W + .28, .05, D + .16), '#9aa3a7', 'd.5', 0)
    def kork(p, q_):
        p, q_ = A(*p), A(*q_); d = q_ - p; L = np.linalg.norm(d[[0, 2]]); ry = math.atan2(-d[2], d[0]); eg = math.atan2(d[1], L); M = don('y', ry) @ don('z', eg); H = np.linalg.norm(d); [o.kutu((p + q_) / 2 + A(0, h, 0), (H, .06, .07), B_, 'd.5', b, M) for h in (.86, .14)]
        for t in np.linspace(0, 1, max(2, int(L / (.13 if y else .4))) + 1)[1:-1]: r = p + d * t; o.kutu(r + A(0, .5, 0), (.035, .7, .035), B_, 'd.5', .004 if y else 0)
    kork((X[0], 0, .2), (X[0], 0, D - .2)); kork((X[3], 0, .2), (X[3], 0, D - .2)); kork((X[0] + .1, 0, D - .12), (X[1] - .1, 0, D - .12)); kork((X[2] + .1, 0, D - .12), (X[3] - .1, 0, D - .12))
    if y: o.torna([(.0, 2.67), (.05, 2.66), (.05, 2.62), (.02, 2.6), (.02, 2.5), (.09, 2.46), (.11, 2.36), (.08, 2.28), (0, 2.26)][::-1], '#e8ddb8', 'd.3', 14, 'y', (0, 0, .75))
    return o
yaz('aevgiris', aevgiris(True), .4, aevgiris(False), 20, keskin=35)

# ---------------- Kaymakamlık girişi: ahşap hatıllı cepheye uygun saçaklı kapı. y=0 kapı eşiği, duvar z=0
def kaymgiris(y):
    o = Orgu(); K, AK, b = '#3a261b', '#eae6da', .012 if y else 0; W, D = 2.5, 2.2; o.kutu((0, 1.5, .03), (2 * W, 3.0, .1), AK, 'd.85', 0)
    for i in range(3): o.kutu((0, -.09 - i * .16 - .6, (D + i * .32) / 2), (2 * W + .3 + i * .64, 1.2 + .02, D + i * .32), ['#c9c4b8', '#c0bbaf', '#b7b2a6'][i], 'd.7', b)
    # çift kanat camlı kapı, yan camlar, üst cam
    for x0, x1 in ((-1.95, -1.05), (-1.0, -.02), (.02, 1.0), (1.05, 1.95)):
        w = x1 - x0; m = (x0 + x1) / 2; kapi = abs(m) < 1; o.kutu((m, 1.12, .1), (w - .1, 2.1, .02), '#2a3a42', 'd.08', 0)
        for x in (x0 + .045, x1 - .045): o.kutu((x, 1.12, .12), (.09, 2.24, .08), K, 'd.5', b)
        for h, e in ((.12, .24), (2.19, .09), (1.0, .07)): o.kutu((m, h, .12), (w - .1, e, .075), K, 'd.5', b)
        if kapi and y: s = 1 if m < 0 else -1; o.cubuk((m + s * .33, .8, .22), (m + s * .33, 1.35, .22), .017, '#cfd2d4', 'm.25', 10); [o.cubuk((m + s * .33, h, .15), (m + s * .33, h, .225), .012, '#cfd2d4', 'm.25', 8) for h in (.84, 1.31)]
    for i in range(4): x = -1.47 + i * .98; o.kutu((x, 2.52, .1), (.9, .46, .02), '#2a3a42', 'd.08', 0); [o.kutu((x + e, 2.52, .12), (.05, .56, .07), K, 'd.5', b) for e in (-.46, .46)]
    o.kutu((0, 2.27, .12), (3.98, .08, .1), K, 'd.55', b); o.kutu((0, 2.8, .12), (4.1, .12, .12), K, 'd.55', b); [o.kutu((s * 2.03, 1.4, .12), (.14, 2.9, .13), K, 'd.55', b) for s in (-1, 1)]
    # direkler, payandalar, kiremitli saçak
    for s in (-1, 1):
        o.kutu((s * (W - .1), .16, D - .3), (.34, .34, .34), '#b9b4a8', 'd.8', .02 if y else 0); o.kutu((s * (W - .1), 1.55, D - .3), (.18, 2.5, .18), K, 'd.6', .015 if y else 0); o.cubuk((s * (W - .1), 2.2, D - .3), (s * (W - .75), 2.78, D - .3), .06, K, 'd.6', 6); o.cubuk((s * (W - .1), 2.2, D - .3), (s * (W - .1), 2.78, D - 1.0), .06, K, 'd.6', 6); o.kutu((s * (W - .1), 2.86, D / 2), (.16, .18, D), K, 'd.6', b)
    o.kutu((0, 2.86, D - .3), (2 * W + .1, .18, .18), K, 'd.6', b); eg = .2; L = math.hypot(D + .3, (D + .3) * eg); M = don('x', math.atan(eg)); H = 3.12 + (D + .3) * eg / 2; o.kutu((0, H, (D + .3) / 2), (2 * W + .7, .06, L), '#7a5237', 'd.8', 0, M); n = 26 if y else 9; g = (2 * W + .7) / n; R = random.Random(3)
    for i in range(n):  # oluklu kiremit sıraları
        x = -W - .35 + g * (i + .5)
        for j in range(7 if y else 1): m = 7 if y else 1; a, c = j / m, (j + 1.12) / m if y else 1; P = lambda t: A(x, H + .06 + (.5 - t) * (D + .3) * eg + (.02 if y else 0), (D + .3) * t); o.tup([P(a), P(min(c, 1.02)) + A(0, .025, 0)], g * .5, renk('#a8492f') * R.uniform(.8, 1.15), 'd.88', 7 if y else 4, uc=True, yassi=(.62, 1))
    [o.kutu((x, 2.96 + (.5 - .5) * eg + .12, D - .02), (.07, .1, .75), K, 'd.6', b, M) for x in np.linspace(-W, W, 9)] if y else 0
    return o
yaz('kaymgiris', kaymgiris(True), .5, kaymgiris(False), 20, keskin=35)

print({o.name: ucgen([o]) for o in obs}); disa('yapi', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}; sec = [a[2:] for a in sys.argv if a.startswith('m:')]
    for ad, l, goz, bak, k in (('p1', 'sahilkubbe', (22, 14, 30), (0, 3, 0), dict(mercek=42)), ('p2', 'sahilminare', (14, 30, 24), (0, 24, 0), dict(en=700, boy=1000, mercek=62)), ('p2b', 'sahilminare', (8, 4, 14), (0, 5, 0), dict(en=700, boy=1000, mercek=45)), ('p3', 'ahsapminare', (6, 9, 13), (0, 6, 0), dict(en=700, boy=1000, mercek=42)), ('p8', 'camipen', (.6, 1, 3), (0, .6, 0), dict(mercek=50)), ('p4', 'camikubbe', (12, 8, 17), (0, 2.4, 0), dict(mercek=45)), ('p5', 'hamamkubbe', (7, 6.5, 10), (0, 1.6, 0), dict(mercek=45)), ('p6', 'aevgiris', (4.5, 2.2, 7), (0, 1, 1), dict(mercek=45)), ('p7', 'kaymgiris', (5, 2.6, 9), (0, 1.5, 1), dict(mercek=45)), ('p1u', 'sahilkubbe_u', (22, 14, 30), (0, 3, 0), dict(mercek=42))):
        if sec and ad not in sec: continue
        goruntu(os.path.join(d, ad + '.png'), [g[l]], goz, bak, **{'en': 900, 'boy': 700, **k})
