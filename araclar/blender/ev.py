# Binaların yapı parçaları (public/model/ev.glb) ve uzaktan görünen cephe atlası (public/doku/cephe_*.png)
#   blender -b --factory-startup --python araclar/blender/ev.py [-- --resim <klasör>]
# Eksen: x duvar boyunca, y yukarı (0 = kat zemini), z dışarı (0 = duvar yüzü). Tür sırası src/cephe.ts'deki TIP ile aynıdır.
# Yakında duvar 'delik' dikdörtgeninde açılır, parça oraya oturur; uzakta aynı parçanın atlastaki görüntüsü çizilir.
import bpy, sys, os, math, numpy as np, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); sc = bpy.context.scene
PVC, KAHVE, BEYAZ, ALU, KOYU = '#eeeeea', '#5d3a25', '#e9e6dc', '#a9aeb1', '#33373a'
MERMER, SVA = '#d9d6cd', '#f1efe8'
mats = {'mat': malzeme('mat', .6)}
def oda(o, x0, x1, y0, y1, on=-.12, de=.75, ton=(.15, .145, .135)):  # pencerenin ardındaki karanlık oda
    k = np.array(ton); V = [(x0, y0, on), (x1, y0, on), (x1, y1, on), (x0, y1, on), (x0, y0, on - de), (x1, y0, on - de), (x1, y1, on - de), (x0, y1, on - de)]
    for f, a in (((0, 1, 5, 4), 1.), ((3, 7, 6, 2), .55), ((0, 4, 7, 3), .7), ((1, 2, 6, 5), .7), ((4, 5, 6, 7), .42)):
        c = np.array([k * a * (1 if i < 4 else .45) for i in f]); o.ekle([V[i] for i in f], [(0, 1, 2, 3)], c, 'mat')
def yan(o, x0, x1, y0, y1, d=.12, c='#e4e1d8', alt=True):  # duvar kalınlığı
    for q in ([(x0, y0), (x0, y1)], [(x0, y1), (x1, y1)], [(x1, y1), (x1, y0)]) + (([(x1, y0), (x0, y0)],) if alt else ()): a, b = q; o.ekle([(a[0], a[1], 0), (b[0], b[1], 0), (b[0], b[1], -d), (a[0], a[1], -d)], [(0, 1, 2, 3)], c, 'mat')
def cer(o, x0, x1, y0, y1, z, t, k, c, r=0):  # dikdörtgen çerçeve
    o.kutu(((x0 + x1) / 2, y0 + t / 2, z), (x1 - x0, t, k), c, 'mat', r); o.kutu(((x0 + x1) / 2, y1 - t / 2, z), (x1 - x0, t, k), c, 'mat', r)
    for x in (x0 + t / 2, x1 - t / 2): o.kutu((x, (y0 + y1) / 2, z), (t, y1 - y0 - 2 * t, k), c, 'mat', r)
def sove(o, x0, x1, y0, y1, w=.09, c=SVA, alt=True, ust=0):
    k = .024
    for x in (x0 - w / 2, x1 + w / 2): o.kutu((x, (y0 + y1) / 2, k / 2 - .004), (w, y1 - y0, k + .008), c, 'mat', 0)
    o.kutu(((x0 + x1) / 2, y1 + w / 2, k / 2 - .004), (x1 - x0 + 2 * w, w, k + .008), c, 'mat', 0)
    if ust: o.kutu(((x0 + x1) / 2, y1 + w + .02, .03), (x1 - x0 + 2 * w + .08, .045, .075), c, 'mat', .006)
    if alt: denizlik(o, x0 - w, x1 + w, y0)
def denizlik(o, x0, x1, y, c=MERMER): o.kutu(((x0 + x1) / 2, y - .018, -.02), (x1 - x0 + .06, .036, .21), c, 'mat', .006)
TIP = []
class Tip:
    def __init__(s, ad, delik, cam=None, perde=True): s.ad, s.delik, s.cam, s.perde, s.o = ad, delik, cam or [], perde, Orgu(); TIP.append(s)
def pvc(ad, w, h, y0, kanat, c=PVC, sv=SVA, ust=0, bolme=None, sovew=.09, demir=False):
    x0, x1, y1 = -w / 2, w / 2, y0 + h; t = Tip(ad, (x0, x1, y0, y1), [(x0 + .04, x1 - .04, y0 + .04, y1 - .04)]); o = t.o; oda(o, x0, x1, y0, y1); yan(o, x0, x1, y0, y1); sove(o, x0, x1, y0, y1, sovew, sv, True, ust); cer(o, x0, x1, y0, y1, -.105, .05, .06, c)
    X = np.linspace(x0 + .045, x1 - .045, kanat + 1)
    for i in range(kanat):
        ac = i % 2 == 0 or kanat == 1; a, b = X[i], X[i + 1]
        if ac: cer(o, a + .004, b - .004, y0 + .047, y1 - .047, -.088, .052, .05, c)
        if ac: o.kutu((b - .03 if i == 0 else a + .03, (y0 + y1) / 2, -.055), (.018, .1, .02), '#d8d8d4', 'mat', 0)
        if i: o.kutu((a, (y0 + y1) / 2, -.1), (.05, h - .09, .062), c, 'mat', 0)
        if bolme:
            for q in bolme: o.kutu(((a + b) / 2, y0 + h * q, -.088), (b - a - .1, .024, .03), c, 'mat', 0)
    if demir:
        for x in np.arange(x0 + .08, x1 - .03, .125): o.cubuk((x, y0 + .01, -.03), (x, y1 - .01, -.03), .0075, '#2c2f31', 'mat', 6)
        for q in (.04, .5, .96): o.kutu((0, y0 + h * q, -.03), (w - .01, .022, .008), '#2c2f31', 'mat', 0)
    return t
pvc('pvc2', 1.36, 1.28, .88, 2); pvc('pvc3', 1.86, 1.28, .88, 3); pvc('banyo', .62, .72, 1.42, 1)
pvc('ahsapcer', 1.2, 1.3, .86, 2, KAHVE, '#e9e2d3', 0, (.68,))
# balkon kapısı ile penceresi
t = Tip('balkon', (-.98, .98, .02, 2.2), [(-.94, -.12, .1, 2.16), (-.06, .94, .92, 2.16)]); o = t.o; oda(o, -.98, .98, .02, 2.2); yan(o, -.98, .98, .02, 2.2); sove(o, -.98, .98, .02, 2.2, .08, SVA, False); o.kutu((.44, .46, -.05), (1.06, .86, .1), '#eceae2', 'mat', 0); denizlik(o, -.09, .98, .915)
cer(o, -.98, -.09, .02, 2.2, -.1, .055, .06, PVC); cer(o, -.93, -.14, .07, 2.15, -.082, .06, .05, PVC); o.kutu((-.535, .38, -.085), (.7, .55, .03), '#e4e4df', 'mat', .004); o.kutu((-.535, .69, -.085), (.7, .06, .05), PVC, 'mat', 0); o.kutu((-.17, 1.1, -.05), (.02, .13, .03), '#c9c9c4', 'mat', 0); cer(o, -.09, .98, .9, 2.2, -.1, .055, .06, PVC); cer(o, .43, .93, .95, 2.15, -.085, .05, .05, PVC)
def eski(ad, c, sv):  # geleneksel ahşap ev: yan yana iki dar, sürme pencere
    t = Tip(ad, (-1.0, 1.0, .72, 2.36), [(-.96, -.2, .76, 2.32), (.2, .96, .76, 2.32)]); o = t.o; y0, y1 = .72, 2.36
    for s in (-1, 1):
        a, b = sorted((s * .16, s * 1.0)); oda(o, a, b, y0, y1, -.09, .7); yan(o, a, b, y0, y1, .09, c); m = (a + b) / 2
        for x in (a - .01, b + .01): o.kutu((x, (y0 + y1) / 2, .02), (.1, y1 - y0 + .04, .05), sv, 'mat', .004)
        o.kutu((m, y1 + .06, .025), (b - a + .16, .13, .06), sv, 'mat', .004); o.kutu((m, y1 + .14, .05), (b - a + .24, .035, .13), sv, 'mat', .004); o.kutu((m, y0 - .03, .035), (b - a + .2, .05, .13), sv, 'mat', .005)
        cer(o, a, b, y0, y1, -.07, .045, .05, c); ym = y0 + (y1 - y0) * .56; cer(o, a + .04, b - .04, y0 + .04, ym, -.06, .045, .035, c); cer(o, a + .04, b - .04, ym - .03, y1 - .04, -.085, .045, .035, c)
        o.kutu((m, (y0 + ym) / 2, -.06), (.026, ym - y0 - .1, .026), c, 'mat', 0); o.kutu((m, (y1 + ym) / 2, -.085), (.026, y1 - ym - .06, .026), c, 'mat', 0); o.kutu((m, (y0 + ym) / 2, -.06), (b - a - .16, .026, .026), c, 'mat', 0)
    o.kutu((0, (y0 + y1) / 2, .0), (.2, y1 - y0, .05), sv, 'mat', 0); return t
eski('eski', '#d9cdb8', '#6b4a35'); eski('eskimavi', '#f3f1ea', '#f3f1ea')
pvc('resmi', 2.2, 1.62, .82, 4, '#e6eaec', '#e6e3da', 1, (.72,), .11)
pvc('demirli', 1.26, 1.18, .95, 2, PVC, SVA, 0, None, .09, True)
# ev kapısı: çelik kapı, üstünde ışıklık
t = Tip('kapi', (-.56, .56, .0, 2.42), [(-.5, .5, 2.12, 2.36)], False); o = t.o; oda(o, -.56, .56, 2.05, 2.42, -.12, .4); yan(o, -.56, .56, 0, 2.42, .14, '#dedad0', False); sove(o, -.56, .56, 0, 2.42, .12, '#e4dfd2', False, 1); K = '#5a3320'
cer(o, -.56, .56, -.02, 2.42, -.1, .06, .08, K); o.kutu((0, 2.08, -.1), (1.04, .06, .08), K, 'mat', 0); o.kutu((0, 1.04, -.115), (1.0, 2.04, .05), '#6b4029', 'mat', .004)
for y, h in ((.36, .5), (1.0, .5), (1.62, .56)):
    for s in (-1, 1): o.kutu((s * .235, y, -.088), (.36, h, .016), '#74482f', 'mat', .007); o.kutu((s * .235, y, -.081), (.26, h - .1, .012), '#643b26', 'mat', .005)
o.kutu((.43, 1.02, -.08), (.05, .24, .02), '#b9a26a', 'mat', .005); o.cubuk((.43, 1.05, -.07), (.43, 1.05, -.03), .01, '#c8b176', 'mat', 8); o.cubuk((.44, 1.05, -.035), (.33, 1.05, -.035), .009, '#c8b176', 'mat', 8); o.kure((0, 1.5, -.075), .013, '#222', 'mat', 8, 5) if False else None
o.kutu((0, .0, .1), (1.3, .05, .34), '#cfcbc0', 'mat', .008); o.kutu((-.74, 1.45, .012), (.09, .15, .03), '#d8d8d4', 'mat', .005)
# apartman girişi: iki kanatlı alüminyum kapı, saçaklı
t = Tip('giris', (-.92, .92, .0, 2.5), [(-.86, .86, .08, 2.44)], False); o = t.o; oda(o, -.92, .92, 0, 2.5, -.14, 1.3, (.34, .33, .3)); yan(o, -.92, .92, 0, 2.5, .14, '#cfc9bc', False); c = '#5b4a3c'
for x in (-1.06, 1.06): o.kutu((x, 1.27, .02), (.28, 2.54, .06), '#a9a196', 'mat', .006)
o.kutu((0, 2.64, .02), (2.4, .28, .06), '#a9a196', 'mat', .006); cer(o, -.92, .92, 0, 2.5, -.11, .06, .07, c); o.kutu((0, 2.08, -.11), (1.74, .06, .07), c, 'mat', 0)
for s in (-1, 1): cer(o, *sorted((s * .01, s * .86)), .03, 2.05, -.1, .075, .05, c); o.kutu((s * .435, .33, -.1), (.72, .5, .03), '#6a584a', 'mat', .005); o.cubuk((s * .09, .85, -.03), (s * .09, 1.35, -.03), .014, '#c9ccce', 'mat', 10); [o.cubuk((s * .09, y, -.08), (s * .09, y, -.03), .008, '#c9ccce', 'mat', 6) for y in (.9, 1.3)]
o.kutu((0, 2.86, .42), (2.5, .1, .92), '#d6d2c8', 'mat', .015); o.kutu((0, 0, .16), (2.3, .06, .5), '#bdb9ae', 'mat', .008); o.kutu((1.06, 1.45, .06), (.13, .3, .03), '#b8bcbe', 'mat', .005); [o.kutu((1.03 + .045 * (i % 2), 1.36 + .04 * (i // 2), .078), (.022, .016, .008), '#4a4d50', 'mat', 0) for i in range(8)]
for k in range(3): o.kutu((-.62, .55 + k * .0, -1.1 + k * .0), (.5, .7, .1), '#8a7d6a', 'mat', 0) if k == 0 else None
# dükkânlar (x'te 0.75-1.6 arası gerilir): raflar ve mallar
R = random.Random(7); MAL_ = ['#a4483a', '#c9a35a', '#5c7a5e', '#4a6580', '#e8e2d2', '#ddd6c6', '#b8794e', '#565a5e', '#c8bfae', '#d5cdbd', '#8a9a72', '#d8c68e', '#efece4', '#8b6a4e']
def raf(o, x0, x1, z, y0, kat, ar, ton):
    n = max(1, round((x1 - x0) / .9)); o.kutu(((x0 + x1) / 2, y0 + kat * ar / 2, z - .16), (x1 - x0, kat * ar, .02), ton, 'mat', 0)
    for k in range(kat + 1): o.kutu(((x0 + x1) / 2, y0 + k * ar, z), (x1 - x0, .025, .32), ton, 'mat', 0)
    for k in range(kat):
        x = x0 + .04
        while x < x1 - .1: w = R.uniform(.07, .2); h = R.uniform(.1, ar - .06); g = R.random(); o.kutu((x + w / 2, y0 + k * ar + .012 + h / 2, z + .02), (w - .012, h, .2), R.choice(MAL_), 'mat', 0) if g > .1 else None; x += w
def dukkan(ad, kapili, c, alt):
    x0, x1, y1 = -1.45, 1.45, 2.36; t = Tip(ad, (x0, x1, 0, y1), [], False); o = t.o; oda(o, x0, x1, 0, y1, -.12, 1.5, (.78, .75, .68)); yan(o, x0, x1, 0, y1, .12, '#cfcac0', False); raf(o, x0 + .06, x1 - .06, -1.4, .1, 5, .42, '#9a8262')
    k0 = .42 if not alt else .3; vit = [(x0, x1)] if not kapili else [(x0, .42)]; cer(o, x0, x1, 0, y1, -.08, .06, .09, c); o.kutu((0, .0, .03), (2.96, .05, .2), '#b9b5aa', 'mat', 0)
    for a, b in vit:
        o.kutu(((a + b) / 2, k0 / 2, -.06), (b - a - .1, k0, .1), alt or c, 'mat', .004); o.kutu(((a + b) / 2, k0 + .02, -.08), (b - a - .08, .05, .1), c, 'mat', 0); n = 2 if b - a > 2 else 1
        for i in range(1, n + 1): o.kutu((a + (b - a) * i / (n if kapili else n), (k0 + y1) / 2, -.08), (.055, y1 - k0 - .06, .08), c, 'mat', 0) if i < n or kapili else None
        o.kutu(((a + b) / 2, k0 - .02, -.36), (b - a - .1, .05, .44), '#cdbf9f', 'mat', 0); x = a + .16
        while x < b - .2: w = R.uniform(.12, .3); h = R.uniform(.12, .5); o.kutu((x + w / 2, k0 + h / 2, -.36 + R.uniform(-.06, .06)), (w, h, .2), R.choice(MAL_), 'mat', .006); x += w + R.uniform(.03, .16)
        t.cam.append((a + .05, b - .03, k0 + .04, y1 - .05))
    if kapili:
        a, b = .45, 1.39; cer(o, a, b, .04, 2.08, -.09, .075, .055, c); o.kutu(((a + b) / 2, .3, -.09), (b - a - .14, .42, .03), alt or c, 'mat', .004); o.kutu(((a + b) / 2, 2.11, -.08), (b - a, .055, .08), c, 'mat', 0); o.cubuk((a + .09, .85, -.03), (a + .09, 1.3, -.03), .013, '#c9ccce', 'mat', 8); t.cam.append((a + .07, b - .07, .5, 2.02)); t.cam.append((a + .02, b, 2.14, 2.31)); o.kutu((1.08, 1.45, -.055), (.3, .18, .008), '#f0ede4', 'mat', 0); o.kutu((1.08, 1.45, -.05), (.22, .06, .006), '#a82a22', 'mat', 0)
    o.kutu((0, 2.0, -.5), (2.6, .04, .1), '#fff7e0', 'mat', 0); return t
dukkan('vitrin', False, KOYU, None); dukkan('dukkankapi', True, KOYU, '#55595c')
t = Tip('kepenk', (-1.45, 1.45, 0, 2.36), [], False); o = t.o; yan(o, -1.45, 1.45, 0, 2.36, .12, '#cfcac0', False); o.kutu((0, 1.18, -.092), (2.9, 2.36, .02), '#8d9193', 'mat', 0)
for i in range(29): y = i * .078; o.kutu((0, y + .037, -.075), (2.84, .078, .022), '#b4b8b9' if i else '#7d8183', 'mat', .011)
o.kutu((0, 2.31, -.05), (2.9, .14, .14), '#9ea2a4', 'mat', .008); o.kutu((0, .0, .02), (2.96, .05, .2), '#b9b5aa', 'mat', 0); [o.kutu((s * 1.425, 1.15, -.06), (.055, 2.3, .07), '#8b8f91', 'mat', 0) for s in (-1, 1)]; o.kutu((0, .12, -.05), (.16, .05, .03), '#4a4d50', 'mat', 0)
# cami: kemerli, taş söveli, demirli pencere
t = Tip('kemer', (-.58, .58, .72, 2.62), [(-.5, .5, .78, 2.56)], False); o = t.o; oda(o, -.58, .58, .72, 2.62, -.14, .6, (.3, .31, .32)); TS = '#ddd5c2'; al = np.linspace(0, math.pi, 15); dis = [(-.72, .66)] + [(-.72 * math.cos(a), 2.06 + .72 * math.sin(a) * .95) for a in al] + [(.72, .66)]; ic = [(-.5, .78)] + [(-.5 * math.cos(a), 2.06 + .5 * math.sin(a)) for a in al] + [(.5, .78)]
V = [(x, y, z) for z, q in ((.03, dis), (.03, ic), (-.14, ic), (-.004, dis)) for x, y in q]; n = len(dis); F = [(j * n + i, (j + 1) * n + i, (j + 1) * n + i + 1, j * n + i + 1) for j in (0, 1) for i in range(n - 1)] + [(3 * n + i, i, i + 1, 3 * n + i + 1) for i in range(n - 1)]; o.ekle(V, [f[::-1] for f in F] if False else F, TS, 'mat'); o.kutu((0, .72, .0), (1.44, .12, .3), TS, 'mat', .01)
for s in (-1, 1): o.ekle([(s * .5, 2.06, -.02), (s * .58, 2.06, -.02), (s * .58, 2.62, -.02), (s * .0, 2.62, -.02), (s * .0, 2.56, -.02), (s * .25, 2.5, -.02), (s * .43, 2.32, -.02)], [tuple(range(7)) if s > 0 else tuple(range(7))[::-1]], TS, 'mat')
cer(o, -.5, .5, .78, 2.56, -.12, .05, .05, '#e9e4d8'); [o.cubuk((x, .78, -.05), (x, 2.5 if abs(x) < .3 else 2.3, -.05), .011, '#3a3d3f', 'mat', 6) for x in np.linspace(-.38, .38, 5)]; [o.cubuk((-.5, y, -.05), (.5, y, -.05), .011, '#3a3d3f', 'mat', 6) for y in np.linspace(1.0, 2.15, 5)]
assert len(TIP) == 15, len(TIP)

# ---------------- perdeler: birim açıklığa (1x1, ortası x=0, altı y=0) göre, z açıklıktan içeri
def kumas(o, x0, x1, y0, y1, kat, gen, c, n):
    x = np.linspace(x0, x1, n); V, C_ = [], []; k = renk(c)
    for y, q in ((y1, .6), ((y0 + y1) / 2, 1.), (y0, 1.15)):
        for a in x: f = math.sin((a - x0) / (x1 - x0) * kat * 2 * math.pi); V.append((a, y, -.2 + f * gen * q)); C_.append(k * (.8 + .2 * f))
    o.ekle(V, [(j * n + i, (j + 1) * n + i, (j + 1) * n + i + 1, j * n + i + 1) for j in range(2) for i in range(n - 1)], np.array(C_), 'mat')
PER = [Orgu() for _ in range(3)]
for s in (-1, 1): kumas(PER[0], *sorted((s * .5, s * .27)), 0, 1, 3, .022, '#e6dfcf', 13)
kumas(PER[1], -.5, .5, 0, 1, 9, .012, '#efeee9', 37)
kumas(PER[2], -.5, -.2, 0, 1, 3, .022, '#d9cfbb', 13); PER[2].kutu((.0, .74, -.17), (1.0, .52, .006), '#ece6d8', 'mat', 0); PER[2].kutu((0, .485, -.168), (1.0, .02, .012), '#d6cdb9', 'mat', 0)

# ---------------- balkonlar: döşeme üstü y=0, duvar z=0, derinlik 1,2
EK = {}
def balkon(ad, W, tur):
    o = EK[ad] = Orgu(); D_ = 1.2; h = W / 2; o.kutu((0, -.075, D_ / 2), (W, .15, D_), '#e9e6de', 'mat', .008); o.kutu((0, -.165, D_ - .02), (W + .01, .03, .06), '#d5d2c9', 'mat', 0); o.kutu((0, .006, D_ / 2 - .02), (W - .06, .012, D_ - .1), '#a8887a', 'mat', 0)
    if tur == 'demir':
        c = '#e3e4e2'; yo = [(-h + .03, .04), (-h + .03, D_ - .04), (h - .03, D_ - .04), (h - .03, .04)]
        for a, b in zip(yo[:-1], yo[1:]):
            L = math.hypot(b[0] - a[0], b[1] - a[1]); yn = abs(b[0] - a[0]) > .1; m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
            for y, k in ((1.0, .045), (.1, .025)): o.kutu((m[0], y, m[1]), (L if yn else k, .03 if y > .5 else .02, k if yn else L), c, 'mat', 0)
            n = round(L / .115)
            for i in range(n + 1): t = i / n; r = .016 if i % 8 else .034; o.kutu((a[0] + (b[0] - a[0]) * t, .5, a[1] + (b[1] - a[1]) * t), (r, 1.0, r), c, 'mat', 0)
    elif tur == 'parapet':
        c = '#ffffff'; o.kutu((0, .42, D_ - .06), (W, .9, .12), c, 'mat', .008); [o.kutu((s * (h - .06), .42, D_ / 2 - .06), (.12, .9, D_ - .12), c, 'mat', .008) for s in (-1, 1)]; o.kutu((0, .89, D_ - .06), (W + .05, .045, .18), '#efece4', 'mat', .006); [o.kutu((s * (h - .06), .89, D_ / 2 - .06), (.18, .045, D_ - .1), '#efece4', 'mat', .006) for s in (-1, 1)]
        r = '#b9bdc0'; o.cubuk((-h + .06, 1.06, D_ - .06), (h - .06, 1.06, D_ - .06), .022, r, 'mat', 8); [o.cubuk((x, .9, D_ - .06), (x, 1.06, D_ - .06), .012, r, 'mat', 6) for x in np.linspace(-h + .06, h - .06, 5)]; [o.cubuk((s * (h - .06), 1.06, .02), (s * (h - .06), 1.06, D_ - .06), .022, r, 'mat', 8) for s in (-1, 1)]
    else:
        c = '#c3c7c9'
        for a, b in (((-h + .04, .03), (-h + .04, D_ - .05)), ((-h + .04, D_ - .05), (h - .04, D_ - .05)), ((h - .04, D_ - .05), (h - .04, .03))):
            o.cubuk((a[0], 1.02, a[1]), (b[0], 1.02, b[1]), .025, c, 'mat', 8); L = math.hypot(b[0] - a[0], b[1] - a[1]); n = max(1, round(L / .95))
            for i in range(n + 1): t = i / n; o.kutu((a[0] + (b[0] - a[0]) * t, .5, a[1] + (b[1] - a[1]) * t), (.045, 1.0, .045), c, 'mat', 0)
            for y in (.12, .3, .48, .66, .84): o.kutu(((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2), (max(abs(b[0] - a[0]), .02), .055, max(abs(b[1] - a[1]), .02)), '#aab1b5', 'mat', 0)
for tur in ('demir', 'parapet', 'boru'): balkon(f'bal_{tur}_3', 3.4, tur); balkon(f'bal_{tur}_5', 5.2, tur)
o = EK['klima'] = Orgu(); o.kutu((0, 0, .27), (.8, .55, .28), '#e6e6e2', 'mat', .015); o.torna([(0, 0), (.2, 0), (.215, .012), (.23, 0)][::1], '#3b3f42', 'mat', 24, 'z', (-.12, 0, .412)); [o.torna([(q, 0), (q + .008, .006), (q + .016, 0)], '#c9cac6', 'mat', 20, 'z', (-.12, 0, .418)) for q in (.05, .1, .15, .2)]; [o.kutu((.27, y, .412), (.2, .012, .006), '#c4c5c0', 'mat', 0) for y in np.linspace(-.18, .18, 8)]
for s in (-1, 1): o.kutu((s * .27, -.3, .2), (.035, .035, .42), '#9a9d9e', 'mat', 0); o.kutu((s * .27, -.42, .02), (.035, .26, .03), '#9a9d9e', 'mat', 0)
o.tup([(.41, -.1, .2), (.47, -.16, .12), (.48, -.4, .03), (.48, -.95, .025)], .018, '#ddddd8', 'mat', 6)
o = EK['canak'] = Orgu(); V, n = [], 20
for j in range(5): r = .4 * j / 4; V += [(r * math.cos(a), r * math.sin(a), .5 * r * r * 1.4) for a in np.linspace(0, 2 * math.pi, n, endpoint=False)]
F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(4) for i in range(n)]; M = don('x', -.55); V = np.array(V) @ M.T + A(0, .32, .32); o.ekle(V, F, '#d6d6d2', 'mat'); o.ekle(V - (M @ A(0, 0, .012)), [f[::-1] for f in F], '#b9b9b5', 'mat'); e = M @ A(0, -.05, .42) + A(0, .32, .32); o.cubuk(tuple(M @ A(0, -.38, .1) + A(0, .32, .32)), tuple(e), .01, '#8d9092', 'mat', 6); o.kutu(tuple(e), (.06, .06, .11), '#e8e6df', 'mat', .01, M); o.cubuk((0, .3, .3), (0, .1, .1), .02, '#8d9092', 'mat', 8); o.cubuk((0, .1, .1), (0, .1, 0), .02, '#8d9092', 'mat', 8)
o = EK['gunes'] = Orgu(); M = don('x', -math.radians(48))
for s in (-.53, .53):
    c = lambda x, y, z: tuple(M @ A(x, y, z) + A(0, .1, .75)); o.kutu(c(s, .85, 0), (1.0, 1.75, .07), '#8f9496', 'mat', .008, M); o.kutu(c(s, .85, .031), (.93, 1.68, .014), '#151b2b', 'mat', 0, M); [o.kutu(c(s + q, .85, .04), (.006, 1.66, .003), '#33405c', 'mat', 0, M) for q in np.linspace(-.38, .38, 8)]
o.torna([(0, -1.08), (.22, -1.06), (.27, -1.0), (.27, 1.0), (.22, 1.06), (0, 1.08)], '#d5d7d6', 'mat', 20, 'x', (0, 1.62, -.62)); [o.torna([(.274, x - .02), (.279, x), (.274, x + .02)], '#9da1a3', 'mat', 20, 'x', (0, 1.62, -.62)) for x in (-.7, 0, .7)]
for s in (-1, 1): o.cubuk((s * .95, 0, .72), (s * .95, 0, -.62), .018, '#8f9496', 'mat', 6); o.cubuk((s * .95, 0, -.62), (s * .95, 1.38, -.62), .018, '#8f9496', 'mat', 6); o.cubuk((s * .95, 1.36, -.62), (s * .95, .1, .7), .018, '#8f9496', 'mat', 6)
o.tup([(1.02, .12, .7), (1.15, .3, .5), (1.15, 1.2, -.4), (1.1, 1.5, -.62)], .02, '#3a3d3f', 'mat', 6)
o = EK['saksi'] = Orgu(); o.kutu((0, .1, 0), (.62, .18, .2), '#9c5236', 'mat', .012); R = random.Random(3)
for i in range(46): x, z = R.uniform(-.28, .28), R.uniform(-.08, .08); a = R.uniform(0, 6.28); h = R.uniform(.08, .26); u = A(math.cos(a), 0, math.sin(a)) * .05; p = A(x, .19, z); o.ekle([p - u * .4, p + u * .4, p + A(0, h, 0) + u, p + A(0, h * .8, 0) - u], [(0, 1, 2, 3), (3, 2, 1, 0)], R.choice(['#3f6b2c', '#55823a', '#6f9a48']), 'mat')
for i in range(16): o.kure((R.uniform(-.28, .28), R.uniform(.3, .46), R.uniform(-.1, .1)), .032, R.choice(['#c22a35', '#d64a5c', '#e8e2e4']), 'mat', 6, 4)
o = EK['camasir'] = Orgu(); [o.cubuk((-.8, 1.25, z), (.8, 1.25, z), .004, '#dcdcd8', 'mat', 4) for z in (0, .14)]; x = -.7; R = random.Random(5)
for i in range(6): w = R.uniform(.2, .3); h = R.uniform(.35, .62); z = .14 * (i % 2); o.kutu((x + w / 2, 1.25 - h / 2, z), (w, h, .012), ['#e9e9e6', '#7d99b8', '#c96a5a', '#e3d7a8', '#5b6470', '#dfe6ea'][i], 'mat', .004); x += w + .03
o = EK['baca'] = Orgu(); o.kutu((0, .5, 0), (.56, 1.0, .68), '#b9765c', 'mat', .006); o.kutu((0, 1.04, 0), (.72, .09, .84), '#cfcac0', 'mat', .01); [o.kutu((x, 1.17, z), (.07, .18, .07), '#b9765c', 'mat', 0) for x in (-.24, .24) for z in (-.3, .3)]; o.kutu((0, 1.29, 0), (.78, .06, .9), '#cfcac0', 'mat', .01); o.kutu((0, .03, 0), (.64, .14, .76), '#8b8f91', 'mat', .006)

# ---------------- nesneler
obs = []
def koy(ad, o, **oz):
    ob = nesne(ad, o, mats, keskin=35); [ob.__setitem__(k, v) for k, v in oz.items()]; obs.append(ob); return ob
for i, t in enumerate(TIP): koy(f't{i + 1}_{t.ad}', t.o, delik=[float(x) for x in t.delik], cam=[float(x) for c in t.cam for x in c], perde=int(t.perde))
for i, o in enumerate(PER): koy(f'perde{i + 1}', o)
for ad, o in EK.items(): koy(ad, o)
for ob in obs: golgele([ob], .3, .42, 24) if not ob.name.startswith('perde') else None
print({o.name: ucgen([o]) for o in obs}); disa('ev', obs, export_extras=True)

# ---------------- atlas: 8x8 göz, göz 3 m; göz = (tür-1)*4 + perde
KARE, N = 3.0, 8
def goster(ad, v, f, c, oz):  # oz: köşe başına (maske, pürüz, metal)
    me = bpy.data.meshes.new(ad); me.from_pydata([(p[0], -p[2], p[1]) for p in v], [], f)
    for k, d in (('Renk', c), ('Oz', oz)): a = me.color_attributes.new(k, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.hstack([np.array(d, float), np.ones((len(v), 1))]).astype(np.float32).ravel())
    ob = bpy.data.objects.new(ad, me); sc.collection.objects.link(ob); return ob
def kopya(ob): return np.array([(x.co[0], x.co[2], -x.co[1]) for x in ob.data.vertices]), [tuple(p.vertices) for p in ob.data.polygons], np.array([c.color[:3] for c in ob.data.color_attributes['Renk'].data])
ham = {o.name: kopya(o) for o in obs}; V, F, Ck, Oz, cv, cf, cc, co = [], [], [], [], [], [], [], []; say = 0
for i, t in enumerate(TIP):
    for v in range(4):
        g = i * 4 + v; ox, oy = (g % N + .5) * KARE, (g // N) * KARE + .1; K = A(ox, oy, 0); parca = [ham[f't{i + 1}_{t.ad}']]; x0, x1, y0, y1 = t.delik
        if v and t.perde:
            for a in ([t.delik] if not t.ad.startswith('eski') else [(-1, -.16, y0, y1), (.16, 1, y0, y1)]): q = ham[f'perde{v}']; parca.append((q[0] * A(a[1] - a[0], a[3] - a[2], 1) + A((a[0] + a[1]) / 2, a[2], 0), q[1], q[2]))
        for p, f, c in parca: V.append(p + K); F += [tuple(int(k) + say for k in q) for q in f]; Ck.append(c); Oz.append(np.tile([1, .6, 0], (len(p), 1))); say += len(p)
        for a, b, c, d in ((-1.5, x0, -.1, 2.9), (x1, 1.5, -.1, 2.9), (x0, x1, -.1, y0), (x0, x1, y1, 2.9)): V.append(np.array([(a, c, 0), (b, c, 0), (b, d, 0), (a, d, 0)]) + K); F.append((say, say + 1, say + 2, say + 3)); Ck.append(np.ones((4, 3))); Oz.append(np.tile([0, .9, 0], (4, 1))); say += 4
        for a, b, c, d in t.cam: n = len(cv) * 4; cv.append(np.array([(a, c, -.1), (b, c, -.1), (b, d, -.1), (a, d, -.1)]) + K); cf.append((n, n + 1, n + 2, n + 3)); co.append(np.tile([1, .06, 1], (4, 1))); cc.append(np.tile(renk('#5d7078'), (4, 1)))
bos = len(TIP) * 4
for g in range(bos, N * N): ox, oy = (g % N) * KARE, (g // N) * KARE; V.append(np.array([(ox, oy, 0), (ox + 3, oy, 0), (ox + 3, oy + 3, 0), (ox, oy + 3, 0)])); F.append((say, say + 1, say + 2, say + 3)); Ck.append(np.ones((4, 3))); Oz.append(np.tile([0, .9, 0], (4, 1))); say += 4
for o in list(sc.objects): o.hide_render = True
O1 = goster('A', np.vstack(V), F, np.vstack(Ck), np.vstack(Oz)); O2 = goster('C', np.vstack(cv), cf, np.vstack(cc), np.vstack(co))
def isikli(ne, saydam=0):
    m = bpy.data.materials.new(ne); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); ou = nt.nodes.new('ShaderNodeOutputMaterial')
    if ne == 'normal': g = nt.nodes.new('ShaderNodeNewGeometry'); a = nt.nodes.new('ShaderNodeVectorMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = (.5, .5, .5); a.inputs[2].default_value = (.5, .5, .5); nt.links.new(g.outputs['Normal'], a.inputs[0]); nt.links.new(a.outputs[0], e.inputs[0])
    else: v = nt.nodes.new('ShaderNodeVertexColor'); v.layer_name = ne; nt.links.new(v.outputs[0], e.inputs[0])
    s = e.outputs[0]
    if saydam: t = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = 1 - saydam; nt.links.new(t.outputs[0], mx.inputs[1]); nt.links.new(s, mx.inputs[2]); s = mx.outputs[0]; m.surface_render_method = 'BLENDED'
    nt.links.new(s, ou.inputs[0]); return m
k = bpy.data.objects.new('AK', bpy.data.cameras.new('AK')); sc.collection.objects.link(k); k.data.type = 'ORTHO'; k.data.ortho_scale = KARE * N; k.location = (KARE * N / 2, -10, KARE * N / 2); k.rotation_euler = (math.pi / 2, 0, 0); eski_k = sc.camera; sc.camera = k
for e in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try: sc.render.engine = e; break
    except TypeError: pass
sc.eevee.taa_render_samples = 16; sc.render.resolution_x = sc.render.resolution_y = 2048; sc.render.image_settings.color_mode = 'RGB'; ge = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak', 'ara'); os.makedirs(ge, exist_ok=True)
for ad, ne, vt, sy in (('renk', 'Renk', 'Standard', .5), ('normal', 'normal', 'Raw', 0), ('oz', 'Oz', 'Raw', 0)):
    for o, s in ((O1, 0), (O2, sy)): o.data.materials.clear(); o.data.materials.append(isikli(ne, s))
    sc.view_settings.view_transform = vt; sc.render.filepath = os.path.join(ge, f'cephe_{ad}.png'); bpy.ops.render.render(write_still=True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; O1.hide_render = O2.hide_render = True; sc.view_settings.view_transform = 'AgX'
    for i, o in enumerate(obs): o.hide_render = False; o.location = ((i % 9) * 3.2 - 13, 0, (2 - i // 9) * 3.4) if i < 18 else ((i - 18) * 3.9 - 24, 0, -4.2)
    sc.camera = None; resim(d + '/m1.png', (3, 5.5, 26), (0, 5, 0), 1700, 760, 38); resim(d + '/m2.png', (4, 0, 26), (0, -3.6, 0), 1700, 500, 34)
