# Dükkân cephelerinin ortak kurucusu (dukkan.py, cadde.py, merkez.py ve sokak.py kullanır)
# Eksenler: x = caddeden bakınca sağ, y yukarı (0 = dükkân zemini), z = caddeye doğru
from ortak import *
import sys, os
pi = math.pi; U, BY, KREM = 2.95, '#eceae4', '#e4d9c0'
class Cep:
    """Cephe kurucu; y: yakın (ayrıntılı) sürüm"""
    def __init__(s, y): s.o, s.y = Orgu(), y
    def kt(s, x0, x1, y0, y1, z0, z1, c, m='d.85', r=0): s.o.kutu(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), c, m, r if s.y else 0); return s
    def cb(s, a, b, r, c, m='d.5', n=8): s.o.cubuk(a, b, r, c, m, n if s.y else 4); return s
    def dogra(s, x0, x1, y0, y1, z0, z1, c, m='d.45'):  # doğrama çubuğu: gövde + öndeki ince çıta
        s.kt(x0, x1, y0, y1, z0, z1, c, m, .007)
        if s.y:
            a, b = (x1 - x0), (y1 - y0); k = min(a, b) * .28
            if min(a, b) > .035: s.kt(x0 + (k if a < b else 0), x1 - (k if a < b else 0), y0 + (k if b <= a else 0), y1 - (k if b <= a else 0), z1 - .004, z1 + .009, renk(c) * 1.06, m, .004)
    def pencere(s, x0, x1, y0, y1, n, c=BY, yat=(), z=-.07, fit=True):
        w = (x1 - x0) / n
        for i in range(n + 1): x = x0 + w * i; a = 0 if i == 0 else -.06 if i == n else -.03; s.dogra(x + a, x + a + .06, y0, y1, z - .04, z + .04, c)
        for t in (y0, y1 - .06, *yat): s.dogra(x0, x1, t, t + (.035 if t in yat else .06), z - .038, z + .038, c)
        if s.y and fit:  # cam çıtası (fitil)
            for i in range(n):
                a, b = x0 + w * i + (.06 if i == 0 else .03), x0 + w * (i + 1) - (.06 if i == n - 1 else .03)
                for p, q, u, v in ((a, a + .008, y0 + .06, y1 - .06), (b - .008, b, y0 + .06, y1 - .06), (a, b, y0 + .06, y0 + .068), (a, b, y1 - .068, y1 - .06)): s.kt(p, q, u, v, z - .01, z + .012, '#2a2c2e', 'd.7')
    def denizlik(s, x0, x1, y, c='#d9d0bd', e=.07): s.kt(x0, x1, y, y + .055, -.14, e, c, 'd.7', .012); s.y and s.kt(x0 + .02, x1 - .02, y - .015, y, e - .035, e - .015, renk(c) * .8, 'd.8')
    def kol(s, x, y0, y1, z=.0, c='#c9ccd0'):  # çekme kol
        s.cb((x, y0, z + .055), (x, y1, z + .055), .013, c, 'm.25', 10); [s.cb((x, h, z), (x, h, z + .055), .009, c, 'm.25', 6) for h in (y0 + .04, y1 - .04)] if s.y else 0
    def mandal(s, x, y, z, yon=1, c='#aeb2b5'):  # aynalı kapı kolu
        s.kt(x - .02, x + .02, y - .11, y + .11, z, z + .008, c, 'm.35', .004); s.cb((x, y + .03, z), (x, y + .03, z + .045), .009, c, 'm.3'); s.cb((x, y + .03, z + .045), (x + yon * .11, y + .03, z + .045), .009, c, 'm.3'); s.y and s.cb((x, y - .06, z), (x, y - .06, z + .012), .008, '#3a3a3a', 'd.5')
    def mentese(s, x, ys, z, c='#8f9396'): [s.cb((x, h - .05, z), (x, h + .05, z), .012, c, 'm.4', 8) for h in ys] if s.y else 0
    def boru(s, x, y0, y1, z, r=.05, c='#eeeae0'):  # yağmur borusu: ekler, kelepçeler, dirsek
        s.cb((x, y0 + .12, z), (x, y1, z), r, c, 'd.45', 14); s.o.tup([(x, y0 + .13, z), (x, y0 + .07, z + .015), (x, y0 + .02, z + .09)], r * 1.04, c, 'd.45', 12 if s.y else 4)
        for h in np.arange(y0 + .55, y1 - .1, 1.1): s.o.torna([(r, h - .025), (r + .009, h - .02), (r + .009, h + .02), (r, h + .025)], '#9aa0a3', 'm.4', 14 if s.y else 5, 'y', (x, 0, z)); s.kt(x - .012, x + .012, h - .012, h + .012, 0, z, '#9aa0a3', 'm.4')
    def tente(s, x0, x1, y, e, dus, etek, c, c2=None, kol=True, dalga=False, renkbar='#c4c7c9'):
        """Eğik kumaş tente: kasnak borusu, hafif sarkan dilimli bez, ön bar, katlanır kollar, kıvrımlı etek"""
        n = max(1, round((x1 - x0) / .3)); K = [renk(c), renk(c2 or c)]; Z = np.linspace(.02, e, 7 if s.y else 2); g = (x1 - x0) / n; ky = lambda z, x: y - dus * z / e - (.028 * math.sin(pi * z / e) * (1 + .35 * math.sin(x * 2.1)) if s.y else 0)
        for i in range(n):
            a, b = x0 + g * i, x0 + g * (i + 1); k = K[i % 2] * (1 if c2 else (.985 if i % 2 else 1.0)); s.o.ekle([(x, ky(z, x), z) for z in Z for x in (a, b)], [(j * 2, j * 2 + 2, j * 2 + 3, j * 2 + 1) for j in range(len(Z) - 1)], k, 'd.92'); m = 6 if s.y else 1; P = []
            for j in range(m + 1):
                x = a + g * j / m; d = etek - (.035 * (1 - abs(math.sin((x - x0) / .3 * pi))) if dalga and s.y else 0); zz = e + (.006 * math.sin(x * 23) if s.y and etek > .1 else 0); P += [(x, y - dus, e), (x, y - dus - d * .5, zz + .003), (x, y - dus - d, zz + .006)]
            s.o.ekle(P, [(j * 3 + q, j * 3 + q + 1, j * 3 + q + 4, j * 3 + q + 3) for j in range(m) for q in (0, 1)], k * .86, 'd.92')
        for x in (x0, x1): s.o.ekle([(x, y, .02), (x, y - dus - .02, .02), (x, y - dus - .02, e), (x, y - dus, e)], [(0, 1, 2, 3)], K[0] * .8, 'd.92') if etek > .1 else 0
        s.cb((x0, y + .012, .055), (x1, y + .012, .055), .042, renkbar, 'm.45', 12); s.cb((x0, y - dus - .008, e - .022), (x1, y - dus - .008, e - .022), .02, renkbar, 'm.4', 8)
        if kol:
            for i in range(max(2, round((x1 - x0) / 2.6) + 1)):
                x = x0 + .18 + (x1 - x0 - .36) * i / max(1, round((x1 - x0) / 2.6)) if i else x0 + .18; dx = .22 if x < (x0 + x1) / 2 else -.22; A0, B0, C0 = (x, y - .1, .05), (x + dx, y - dus * .5 - .085, e * .52), (x, y - dus - .03, e - .03); s.cb(A0, B0, .016, renkbar, 'm.4'); s.cb(B0, C0, .014, renkbar, 'm.4')
                if s.y: s.o.kure(B0, .024, renkbar, 'm.45', 8, 6); s.kt(x - .035, x + .035, y - .16, y - .04, 0, .06, renkbar, 'm.45', .008)
        return y - dus
    def tabela(s, x0, x1, y0, y1, d, c='#d8d5cd', lamba=0, alt='#b9bcbe'):  # ışıklı tabela kasası: alüminyum çerçeve; yüzü oyunda
        s.kt(x0, x1, y0, y1, 0, d - .012, c, 'd.5', .01)
        for p, q, u, v in ((x0 - .012, x1 + .012, y1 - .03, y1 + .012), (x0 - .012, x1 + .012, y0 - .012, y0 + .03), (x0 - .012, x0 + .03, y0, y1), (x1 - .03, x1 + .012, y0, y1)): s.kt(p, q, u, v, d - .05, d + .012, alt, 'm.35', .005)
        for i in range(lamba):  # öne uzanan armatürler
            x = x0 + (x1 - x0) * (i + .5) / lamba; s.o.tup(egri([(x, y1 - .02, .03), (x, y1 + .14, .1), (x, y1 + .2, d + .16), (x, y1 + .14, d + .3)], 9 if s.y else 3), .011, '#2b2d2f', 'm.5', 6 if s.y else 3); s.o.torna([(.0, .0), (.03, .0), (.045, .03), (.075, .1), (.07, .1), (.0, .05)][::-1], '#2b2d2f', 'd.5', 12 if s.y else 5, 'z', (0, 0, 0)) if False else s.o.birles(Orgu().torna([(.02, -.02), (.03, .0), (.045, .03), (.08, .11), (.068, .11), (.0, .06)], '#2f3235', 'm.5', 12 if s.y else 5, 'z'), yonelt((0, -.75, -.66), (0, 0, 1)), A(x, y1 + .15, d + .3))
    def klima(s, x, y):
        c = '#e6e4dd'; s.kt(x - .42, x + .42, y, y + .58, .06, .36, c, 'd.5', .025); s.o.torna([(.215, 0), (.215, .012), (.2, .018), (.2, .004), (0, .004)], '#5d6062', 'd.6', 20 if s.y else 8, 'z', (x - .1, y + .29, .358)); [s.kt(x + e - .03, x + e + .03, y - .06, y, .02, .34, '#8b8f91', 'm.5') for e in (-.3, .3)]
        if s.y:
            [s.o.torna([(r - .004, .012), (r, .02), (r + .004, .012)], '#d5d4ce', 'd.5', 20, 'z', (x - .1, y + .29, .36)) for r in (.05, .09, .13, .17, .2)]; [s.o.kutu((x - .1, y + .29, .376), (.4, .008, .006), '#d5d4ce', 'd.5', 0, don('z', k * pi / 4)) for k in range(4)]; [s.kt(x + .16, x + .38, y + .1 + i * .055, y + .125 + i * .055, .355, .364, '#cfcec7', 'd.6') for i in range(8)]; s.o.tup(egri([(x + .4, y + .1, .14), (x + .5, y + .04, .1), (x + .5, y - .25, .03), (x + .5, y - .5, .015)], 8), .016, '#eceae2', 'd.6', 6)
    def esik(s, x0, x1, c='#b9b4a8'): s.kt(x0, x1, -.02, .02, -.16, .02, c, 'd.6', .008)
PVC, ALU, KOYU = '#f1f0eb', '#b4b8ba', '#3b4045'
class Kat(Cep):
    def kenar(s, a, b, y0, y1, d, c):  # duvar kalınlığı: boşluğun dört iç yüzü
        for P in (((a, y0), (a, y1)), ((a, y1), (b, y1)), ((b, y1), (b, y0)), ((b, y0), (a, y0))): (p, q), (u, v) = P; s.o.ekle([(p, q, 0), (u, v, 0), (u, v, -d), (p, q, -d)], [(0, 1, 2, 3)], renk(c) * (.95 if q == v == y0 else .78), 'd.9')
    def perde(s, a, b, y0, y1, z, c='#ddd8cb'):
        X = np.linspace(a, b, max(3, int((b - a) / .05)) if s.y else 2); s.o.ekle([(x, h, z + .008 * math.sin(i * 1.9) if s.y else z) for i, x in enumerate(X) for h in (y0, y1)], [(i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1) for i in range(len(X) - 1)], c, 'd.92')
    def pvc(s, a, b, y0, y1, n, duvar, R, ustcam=.42, cerceve=None, perde=.8, prf=None):
        """Duvara gömülü PVC pencere: üstte küçük camlar, tül perde, mermer denizlik; cerceve: çevresindeki koyu söve"""
        PVC_ = prf or PVC; d = .15; s.kenar(a, b, y0, y1, d, duvar); s.kt(a, b, y0, y1, -d - .03, -d + .01, '#222c33', 'd.06'); w = (b - a) / n
        for i in range(n + 1): x = a + w * i; e = 0 if i == 0 else -.065 if i == n else -.0325; s.dogra(x + e, x + e + .065, y0, y1, -d + .01, -.07, PVC_)
        for u in (y0, y1 - .065, *((y1 - ustcam,) if ustcam else ())): s.dogra(a, b, u, u + .055, -d + .01, -.072, PVC_)
        for i in range(n):
            p, q = a + w * i + .04, a + w * (i + 1) - .04; t = y1 - (ustcam or .06)
            if s.y and i % 2: [s.kt(*k, -.09, -.06, PVC_, 'd.45', .005) for k in ((p, p + .05, y0 + .06, t - .005), (q - .05, q, y0 + .06, t - .005), (p, q, y0 + .06, y0 + .11), (p, q, t - .055, t - .005))]; s.kt(q - .035, q - .015, (y0 + t) / 2 - .06, (y0 + t) / 2 + .06, -.06, -.035, '#dcdbd5', 'd.4', .004)
            if R.random() < perde: s.perde(p + .01, q - .01, y0 + .06, y1 - .065, -d + .024, renk('#ddd8cb') * R.uniform(.85, 1.05))
        s.kt(a - .07, b + .07, y0 - .055, y0 + .003, -.08, .06, '#c9c4b8', 'd.55', .008)
        if cerceve: [s.kt(*k, -.01, .035, cerceve, 'd.7', .006) for k in ((a - .17, a, y0 - .17, y1 + .17), (b, b + .17, y0 - .17, y1 + .17), (a, b, y1, y1 + .17), (a, b, y0 - .17, y0 - .05))]
    def camli(s, a, b, y0, y1, n, duvar, cam='#141b22', pur='d.06', kork=False, stor=None):
        """Katlanır camla kapatılmış balkon: ince alüminyum çıtalar, alt ve üst ray"""
        d = .1; s.kenar(a, b, y0, y1, d, duvar); w = (b - a) / n
        for i in range(n): s.kt(a + w * i, a + w * (i + 1), y0, y1, -d - .02, -d + .02 + (.004 * (i % 2)), renk(stor) * (.96 + .06 * (i % 2)) if stor else renk(cam) * (.85 + .3 * ((i * 5) % 3) / 2), 'd.6' if stor else pur)
        for i in range(n + 1): x = min(b - .012, max(a + .012, a + w * i)); s.kt(x - .012, x + .012, y0, y1, -d, -.055, '#a9adaf' if not stor else '#d5d4cd', 'm.4' if not stor else 'd.5')
        for u in (y0, y1 - .07): s.dogra(a, b, u, u + .07, -d, -.03, '#c4c7c8', 'm.45')
        if stor and s.y: [s.kt(a, b, h, h + .008, -d + .02, -.07, '#cfcdc4', 'd.6') for h in np.arange(y0 + .12, y1 - .08, .09)]
        s.kt(a - .04, b + .04, y0 - .05, y0 + .003, -.08, .05, '#c2bdb1', 'd.6', .008); kork and s.korkuluk(a, b, y0)
    def korkuluk(s, a, b, y0, h=.2):
        for u in (.02, h): s.cb((a, y0 + u, .045), (b, y0 + u, .045), .014, '#e9e9e6', 'm.4')
        for i in range(max(2, int((b - a) / (.42 if s.y else 1.2))) + 1): x = a + (b - a) * i / max(2, int((b - a) / (.42 if s.y else 1.2))); s.cb((x, y0 - .02, .045), (x, y0 + h, .045), .011, '#e9e9e6', 'm.4', 6)
    def acik(s, a, b, y0, y1, duvar, R, kapi=True, renkk='#5b3324', d=1.15):
        """İçeri çekilmiş açık balkon: arkada pencere ve kapı"""
        c = renk(duvar) * .92; s.kt(a, b, -.02, .04, -d, -.1, '#b5afa3', 'd.8'); s.kt(a, b, y1, y1 + .04, -d, -.0, c * .85, 'd.9'); s.kt(a - .04, a, 0, y1, -d, 0, c * .85, 'd.9'); s.kt(b, b + .04, 0, y1, -d, 0, c * .8, 'd.9'); s.kt(a, b, .04, y1, -d - .05, -d, c, 'd.9')
        s.o.ekle([(a, 0, -.12), (b, 0, -.12), (b, y0, -.12), (a, y0, -.12)], [(3, 2, 1, 0)], c * .8, 'd.9'); s.kt(a - .02, b + .02, y0 - .05, y0 + .01, -.14, .04, '#c2bdb1', 'd.6', .008)
        k = b - 1.05 if kapi else b - .2; p, q = a + .2, k - .15; q - p > .5 and (s.kt(p, q, .9, y1 - .15, -d, -d + .02, '#222c33', 'd.06'), [s.dogra(x, x + .06, .9, y1 - .15, -d + .01, -d + .06, PVC) for x in np.linspace(p, q - .06, max(2, round((q - p) / .65) + 1))], [s.dogra(p, q, u, u + .06, -d + .01, -d + .058, PVC) for u in (.9, y1 - .62, y1 - .21)], s.perde(p + .06, q - .06, .96, y1 - .21, -d + .03))
        if kapi: s.kt(k, k + .85, .04, 2.15, -d, -d + .05, renkk, 'd.5', .008); s.kt(k + .15, k + .7, 1.1, 2.0, -d + .05, -d + .056, '#26313a', 'd.08'); s.mandal(k + .08, 1.05, -d + .05)
    def gaz(s, P, r=.022, c='#d9a920'): s.o.tup(P, r, c, 'd.4', 8 if s.y else 4)
    def sayac(s, x, y, z=0, c='#e0b32a'): s.kt(x - .2, x + .2, y, y + .55, z, z + .2, c, 'd.45', .015); s.y and (s.kt(x - .17, x + .17, y + .03, y + .52, z + .2, z + .207, renk(c) * .94, 'd.45', .006), s.kt(x + .1, x + .13, y + .24, y + .31, z + .2, z + .22, '#3a3a3a', 'd.5'))
    def seri(s, a, b, y0, y1, z, c, adim=.075, m='d.45'):  # düşey oluklu saç kaplama
        s.kt(a, b, y0, y1, z - .05, z, c, m); s.y and [s.kt(x, x + adim * .5, y0, y1, z, z + .016, renk(c) * 1.05, m, .005) for x in np.arange(a + .01, b - adim * .5, adim)]
    def doku(s, a, b, R, c, n=4):  # sıva üzerinde yağmur izleri yerine ince çatlak ve tamir şeritleri
        if s.y: [s.kt(x, x + R.uniform(.006, .012), h, h + R.uniform(.3, .8), -.005, .0025, renk(c) * R.uniform(.72, .82), 'd.95') for x, h in ((R.uniform(a, b), R.uniform(.0, .5)) for _ in range(n))]
KROM = '#d5d8da'
class Bina(Kat):
    def serit(s, x0, x1, y0, y1, z=.0):
        """Baklava desenli beyaz şerit"""
        dik = y1 - y0 > x1 - x0; w = min(x1 - x0, y1 - y0); s.kt(x0, x1, y0, y1, z, z + .03, '#eceae5', 'd.75')
        for e in (0, w - .045) if s.y else (): s.kt(*((x0 + e, x0 + e + .045, y0, y1) if dik else (x0, x1, y0 + e, y0 + e + .045)), z + .03, z + .042, '#f3f1ec', 'd.7')
        if not s.y: return
        L = max(x1 - x0, y1 - y0); n = max(1, round(L / (w * .8))); a, b = w * .3, L / n * .5
        for i in range(n):
            m = L * (i + .5) / n; cx, cy = ((x0 + x1) / 2, y0 + m) if dik else (x0 + m, (y0 + y1) / 2); p, q = (a, b) if dik else (b, a)
            for k, c, h in ((1, '#a9a49b', .032), (.62, '#eceae5', .034), (.28, '#a9a49b', .036)): s.o.ekle([(cx - p * k, cy, z + h), (cx, cy - q * k, z + h), (cx + p * k, cy, z + h), (cx, cy + q * k, z + h)], [(0, 1, 2, 3)], c, 'd.8')
    def boya(s, a, b, y0, y1, delik, c, z=.02):  # duvarın renkli bölümü; delik: açık kalan dikdörtgenler, soldan sağa
        u = a
        for p, q, v, w in delik: s.kt(u, p, y0, y1, 0, z, c, 'd.88'); v > y0 and s.kt(p, q, y0, v, 0, z, c, 'd.88'); s.kt(p, q, w, y1, 0, z, c, 'd.88'); u = q
        s.kt(u, b, y0, y1, 0, z, c, 'd.88')
    def rayli(s, a, b, z, y0, hs, n, c=KROM, yan=True):  # boru korkuluk
        for h in hs: s.cb((a, h, z), (b, h, z), .02 if h == hs[-1] else .012, c, 'm.25', 8); yan and [s.cb((x, h, 0), (x, h, z), .012, c, 'm.25', 6) for x in (a, b)]
        [s.cb((x, y0, z), (x, hs[-1], z), .015, c, 'm.25', 6) for x in np.linspace(a, b, n)]
    def sutun(s, x, w, y0, y1, c, d=.16): s.kt(x - w / 2, x + w / 2, y0, y1, 0, d, c, 'd.85', .01); s.kt(x - .035, x + .035, y0, y1, d, d + .05, '#5f5a54', 'd.6')
def kiremit(s, K, n):  # kırma çatı: K = eteğin dört köşesi, M = mahyanın iki ucu
    R = random.Random(9); D_, M = K; n = n if s.y else 1
    for a, b, c, d in ((D_[0], D_[1], M[1], M[0]), (D_[1], D_[2], M[1], M[1]), (D_[2], D_[3], M[0], M[1]), (D_[3], D_[0], M[0], M[0])):
        a, b, c, d = (A(*p) for p in (a, b, c, d))
        for i in range(n): p, q, r, t = [u + (v - u) * k for u, v, k in ((a, d, i / n), (b, c, i / n), (b, c, (i + 1) / n), (a, d, (i + 1) / n))]; h = A(0, .035 if s.y else 0, 0); s.o.ekle([p + h, q + h, r, t, p, q], [(0, 1, 2, 3), (4, 5, 1, 0)], renk('#a5533a') * R.uniform(.86, 1.12), 'd.9')
def alaturka(s, P0, P1, E0, E1, R, w=.2, boy=.3):
    """Oluklu (alaturka) kiremit örtü: P0-P1 saçak, E0-E1 mahya. Sıralar saçağa dik iner, kırma kenarda kesilir"""
    P0, P1, E0, E1 = (A(*p) for p in (P0, P1, E0, E1)); W = np.linalg.norm(P1 - P0); ux = (P1 - P0) / W; a, b = float((E0 - P0) @ ux), float((E1 - P0) @ ux); h = E0 - P0 - ux * a; H = np.linalg.norm(h); uy = h / H; n_ = np.cross(ux, uy); n_ = n_ if n_[1] > 0 else -n_; T = ['#c48a6c', '#cf9678', '#b57a5f', '#d8a488', '#a6705a', '#bd8467']
    s.o.ekle([P0, P1, E1, E0], [(0, 1, 2, 3)], '#7d5443' if s.y else '#b98164', 'd.92')
    if not s.y: return
    m = max(1, round(W / w)); w = W / m
    for i in range(m):
        u = (i + .5) * w; L = H * min(1, u / a if a > 1e-6 else 1, (W - u) / (W - b) if W - b > 1e-6 else 1); k = max(1, math.ceil(L / boy - .15))
        for j in range(k):
            v0, v1 = j * boy - (.05 if j == 0 else .03), min(L, (j + 1) * boy); r0, r1 = w * .47, w * .4; Q = []
            for v, r, y0 in ((v0, r0, .03), (v1, r1, .008)):
                for q in range(6): t = pi * q / 5; Q.append(P0 + ux * (u + r * math.cos(t)) + uy * v + n_ * (y0 + r * .72 * math.sin(t)))
            s.o.ekle(Q, [(q, q + 6, q + 7, q + 1) for q in range(5)], renk(R.choice(T)) * R.uniform(.86, 1.12), 'd.9')
def alaturkacati(s, D_, M, R, c='#bb7f63', arka=True):  # kırma çatı: D_ eteğin dört köşesi (ön sol, ön sağ, arka sağ, arka sol), M mahyanın sol ve sağ ucu
    for q, (a, b, e, f) in enumerate(((D_[0], D_[1], M[0], M[1]), (D_[1], D_[2], M[1], M[1]), (D_[2], D_[3], M[1], M[0]), (D_[3], D_[0], M[0], M[0]))):
        if q != 2 or arka: alaturka(s, a, b, e, f, R)
    for a, b in ((M[0], M[1]), (D_[0], M[0]), (D_[1], M[1]), *(((D_[2], M[1]), (D_[3], M[0])) if arka else ())):  # mahya kiremitleri
        a, b = A(*a), A(*b); n = max(1, round(np.linalg.norm(b - a) / .32)) if s.y else 1
        for i in range(n): p, q = a + (b - a) * i / n, a + (b - a) * (i + 1.08) / n if i < n - 1 else b; s.o.cubuk(tuple(p + A(0, .045, 0)), tuple(q + A(0, .03, 0)), .085, renk(c) * R.uniform(.88, 1.12), 'd.9', 8 if s.y else 4)
def bolum(o, x0, x1):  # yüzlerin ortasına göre duvarın bir parçası
    V, C, M = np.vstack(o.v), np.vstack(o.c), []; X = [V[list(f), 0].mean() for f in o.f]; k = [i for i, x in enumerate(X) if x0 <= x < x1]; no = sorted({j for i in k for j in o.f[i]}); y = {j: i for i, j in enumerate(no)}; q = Orgu(); q.v, q.c, q.n, q.f, q.m = [V[no]], [C[no]], len(no), [tuple(y[j] for j in o.f[i]) for i in k], [o.m[i] for i in k]; return q
def dosya(ad, RESIM):
    """public/model/<ad>.glb kurucusu. Dönen yaz(ad, f): parçayı ayrıntılı ve sade (_u) kurar; bitir(): dosyayı ve --resim önizlemelerini yazar"""
    temiz(); obs = []; AZ = sys.argv[-1].split(',') if '--yalniz' in sys.argv else None
    def yaz(ad, f, golge=.35, bol=None):
        ist = lambda k: k == ad or bol and k[:-1] == ad
        if AZ and not any(e in AZ and any(ist(k) for k in l) for e, l, *_ in RESIM): return
        if bol and not (AZ and any(ad in l for _, l, *_ in RESIM)):
            for y in (True, False): o = f(y).o; [obs.append(parca(ad + 'abc'[i] + ('' if y else '_u'), bolum(o, a, b), golge, .65, 18 if y else 9, keskin=35)) for i, (a, b) in enumerate(zip(bol, bol[1:]))]
            return
        for y in (True, False): obs.append(parca(ad + ('' if y else '_u'), f(y).o, golge, .65, 18 if y else 9, keskin=35))
    def bitir():
        print({o.name: ucgen([o]) for o in obs}); AZ or disa(ad, obs, True)
        if '--resim' not in sys.argv: return
        d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}
        for k, l, goz, bak in RESIM: (not AZ or k in AZ) and goruntu(os.path.join(d, k + '.png'), [g[q] for q in l], goz, bak, en=1200, boy=640, mercek=30)
    return yaz, bitir
class Yol(Bina):
    """Uzun sıraların ortak parçaları: bölüm duvarı, vitrin, asılı giysi, saksı, çanak anten, kepenk, köşe taşı"""
    def boya(s, a, b, y0, y1, delik, c, z=.02, kenar=True):  # gölgesi yumuşak dağılsın diye küçük karelere bölünmüş renkli yüz
        k = .34 if s.y else 1.4; ara = lambda p, q, l: sorted({p, q, *l, *(p + (q - p) * i / max(1, round((q - p) / k)) for i in range(max(1, round((q - p) / k))))}); sad = lambda X, l: [x for x in X if x in l or min((abs(x - q) for q in l), default=9) > k * .3]
        kx, ky = {a, b, *(q for g in delik for q in g[:2])}, {y0, y1, *(q for g in delik for q in g[2:])}; X, Y = sad(ara(a, b, kx), kx), sad(ara(y0, y1, ky), ky); nx = len(X)
        F = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(len(Y) - 1) for i in range(nx - 1) if not any(p < (X[i] + X[i + 1]) / 2 < q and u < (Y[j] + Y[j + 1]) / 2 < v for p, q, u, v in delik)]; s.o.ekle([(x, h, z) for h in Y for x in X], F, c, 'd.88')
        for x in (a, b) if kenar else (): s.o.ekle([(x, y0, 0), (x, y0, z), (x, y1, z), (x, y1, 0)], [(0, 1, 2, 3)], renk(c) * .92, 'd.88')
    def bolge(s, x0, x1, ac, c, ust=2.5, m='d.85', alt=.05, ta='#a9a49a'):  # dükkân duvarı; ac: açıklıklar
        s.kt(x0, x1, ust, U, -.14, 0, c, m); s.kt(x0, x1, -.9, alt, -.14, .03, ta, 'd.88'); u = x0
        for a, b in ac: a - u > .02 and s.kt(u, a, alt, ust, -.14, 0, c, m); u = b
        x1 - u > .02 and s.kt(u, x1, alt, ust, -.14, 0, c, m)
    def cam(s, a, b, n, c, y0=.35, y1=2.5, yat=(), pan=None): s.pencere(a, b, y0, y1, n, c, yat); y0 > .08 and (s.kt(a, b, .04, y0, -.14, -.02, pan or c, 'd.6'), s.denizlik(a, b, y0 - .03, renk(c) * 1.02, .03))
    def kapi(s, a, b, c, y1=2.5, yat=(2.08,), sag=True): s.pencere(a, b, .04, y1, 1, c, yat); s.dogra(a + .08, b - .08, .1, .24, -.1, -.02, c); s.kol(b - .14 if sag else a + .14, .85, 1.4, -.02); s.esik(a, b)
    def kepenk(s, a, b, y0, y1, c='#c9cbca', z=-.05, kutu=True):  # inik panjur kepenk
        s.kt(a, b, y0, y1, -.14, z, c, 'd.5'); kutu and s.kt(a - .03, b + .03, y1 - .17, y1 + .02, z - .06, .09, renk(c) * 1.03, 'd.5', .012)
        if s.y: [s.kt(a, b, h, h + .008, z, z + .004, renk(c) * .72, 'd.7') for h in np.arange(y0 + .07, y1 - .17, .075)]; [s.kt(x, x + .035, y0, y1, z, z + .03, renk(c) * 1.04, 'd.45', .005) for x in (a, b - .035)]
    def panjur(s, l, c='#e6e5df', **k): [s.kepenk(a, b, u, v, c, **k) for a, b, u, v in l]
    def kosetas(s, x0, x1, y0, y1, c='#eae7e0', n=None, e=.05):  # dişli köşe taşları
        n = n or round((y1 - y0) / .3); h = (y1 - y0) / n; m = (x0 + x1) / 2; w = (x1 - x0) / 2
        for i in range(n): k = w * (1 if i % 2 else .72); s.kt(m - k, m + k, y0 + h * i + .012, y0 + h * (i + 1) - .012, 0, e, renk(c) * (1 - .03 * (i % 2)), 'd.8', .012)
    def canak(s, x, y, z, r=.42, c='#e6e4de', yon=(-.35, .45, .8), ayak=(0, -.5, -.3)):  # çanak anten; ayak: bağlandığı yere uzaklık
        o = Orgu(); n = 18 if s.y else 8; o.torna([(.0, 0), (r * .55, .035), (r * .85, .1), (r, .15)], c, 'd.6', n, 'z'); s.y and o.tup([(0, -r * .8, .1), (0, -r * .35, r * .75), (0, 0, r * .95)], .012, '#9a9c9c', 'm.5', 5); o.cubuk((0, 0, r * .85), (0, 0, r * 1.05), .035, '#d5d2c8', 'd.6', 8 if s.y else 4); s.o.birles(o, yonelt(yon, (0, 1, 0)), A(x, y, z))
        s.cb((x, y, z), (x + ayak[0], y + ayak[1], z + ayak[2]), .022, '#77716a', 'm.6', 6)
    def demir(s, a, b, y0, y1, z=.12, c='#1f2023', adim=.12):  # siyah ferforje korkuluk
        for h in (y0, y1): s.kt(a, b, h - .012, h + .012, z - .012, z + .012, c, 'm.6'); [s.kt(x - .012, x + .012, h - .012, h + .012, 0, z, c, 'm.6') for x in (a, b)]
        n = max(2, round((b - a) / (adim if s.y else .4)))
        for i in range(n + 1): x = a + (b - a) * i / n; s.kt(x - .006, x + .006, y0, y1, z - .006, z + .006, c, 'm.6'); s.y and i % 2 and s.o.torna([(.03, 0), (.042, 0)], c, 'm.6', 7, 'z', (x, (y0 + y1) / 2, z + .004))
    KALIP = {'gomlek': ((0, .42), (.06, .62), (.1, 1.0), (.3, 1.06), (.33, .66), (1, .7)), 'elbise': ((0, .4), (.08, .5), (.35, .46), (1, 1.0)), 'paca': ((0, .98), (.42, 1.04), (.45, .92), (1, .98)), 'bez': ((0, 1), (1, 1)), 'etek': ((0, .5), (1, 1.0)), 'atki': ((0, 1), (1, .96))}
    def giysi(s, x, y, z, tur, c, w=.45, h=.7, c2=None, R=None, ry=0):
        """Askıda duran giysi. c2: desen rengi"""
        c = renk(c); c2 = renk(c2) if c2 is not None else None; R = R or random.Random(int(x * 100)); cs, sn = math.cos(ry), math.sin(ry)
        if tur == 'sort': [s.giysi(x + k * w * .25 * cs, y, z - k * w * .25 * sn, 'paca', c, w * .5, h, c2, R, ry) for k in (-1, 1)]; return
        if tur == 'pant': [s.giysi(x + k * w * .24 * cs, y, z - k * w * .24 * sn, 'atki', c, w * .46, h, c2, R, ry) for k in (-1, 1)]; return
        K = s.KALIP[tur]; T_ = sorted({t for t, _ in K} | set(np.linspace(0, 1, 9 if c2 is not None else 5))) if s.y else [t for t, _ in K]; n = 8 if s.y else 2; f = R.uniform(0, 6); V, C = [], []
        for t in T_:
            g = np.interp(t, [q[0] for q in K], [q[1] for q in K]) * w / 2
            for i in range(n + 1): u = -1 + 2 * i / n; d = (.012 + .028 * t) * math.sin(f + u * 6.5) if s.y else 0; V.append((x + u * g * cs + d * sn, y - h * t, z + d * cs - u * g * sn)); C.append((c2 if c2 is not None and R.random() < .42 else c) * (1 - .16 * max(0, math.sin(f + u * 6.5 + 1.2))) * (1 - .05 * t))
        m = n + 1; s.o.ekle(V, [(j * m + i, (j + 1) * m + i, (j + 1) * m + i + 1, j * m + i + 1) for j in range(len(T_) - 1) for i in range(n)], np.array(C), 'd.92')
        if s.y and tur in ('gomlek', 'elbise'): s.cb((x, y - .02, z), (x, y + .09, z), .005, '#8d9092', 'm.4', 4)
    def aski(s, a, b, y, z, l, tel=True):  # l: (tür, renk, en, boy[, desen]) soldan sağa eşit aralıkla
        tel and s.cb((a, y + .08, z), (b, y + .08, z), .008, '#6d7072', 'm.5', 4); R = random.Random(int(a * 37))
        for i, q in enumerate(l): s.giysi(a + (b - a) * (i + .5) / len(l), y - R.uniform(0, .05), z + R.uniform(-.03, .03), q[0], q[1], q[2], q[3], q[4] if len(q) > 4 else None, R, R.uniform(-.25, .25))
    def saksi(s, x, z, R, c='#a5583a', r=.13, h=.42, y=0, yes=('#3f6b34', '#567f3c', '#6f9247', '#2f5530'), cicek=None):
        s.o.torna([(.0, 0), (r * .7, 0), (r, r * 1.5), (r * 1.08, r * 1.5), (r * 1.08, r * 1.75), (r * .9, r * 1.7), (.0, r * 1.6)], c, 'd.8', 12 if s.y else 6, 'y', (x, y, z)); y0 = y + r * 1.6
        for i in range(16 if s.y else 5):  # dışa açılan yapraklar
            q = R.uniform(0, 6.28); e, b = R.uniform(.5, 1.5) * r, R.uniform(.45, 1) * h; g = R.uniform(.03, .06) * (1 if s.y else 2.2); P = A(x + math.cos(q) * r * .3, y0, z + math.sin(q) * r * .3); O = A(x + math.cos(q) * (r * .4 + e * .6), y0 + b * .8, z + math.sin(q) * (r * .4 + e * .6)); D_ = A(x + math.cos(q) * (r * .4 + e), y0 + b * R.uniform(.7, 1), z + math.sin(q) * (r * .4 + e)); n = A(-math.sin(q), 0, math.cos(q)) * g
            s.o.ekle([P, O - n, D_, O + n], [(0, 1, 2, 3)], renk(R.choice(yes)) * R.uniform(.8, 1.2), 'd.8'); cicek and s.y and i % 3 == 0 and s.o.kure(tuple(D_), .03, cicek, 'd.7', 6, 4)
    def duvarbayrak(s, x, y, w=.95, z=.03):  # duvara asılı dalgalı kabartma ay yıldız
        h = w * .62; n = 10 if s.y else 2; dy = lambda t: .05 * w * math.sin(t * 6.283); V = [(x + w * i / n, y + e * h + dy(i / n), zz) for zz in (z, z + .03) for i in range(n + 1) for e in (0, 1)]; k = 2 * (n + 1)
        s.o.ekle(V, [(k + i * 2, k + i * 2 + 2, k + i * 2 + 3, k + i * 2 + 1) for i in range(n)] + [f for i in range(n) for f in ((i * 2, i * 2 + 2, k + i * 2 + 2, k + i * 2), (i * 2 + 1, k + i * 2 + 1, k + i * 2 + 3, i * 2 + 3))], '#c81f2c', 'd.7'); m = 20 if s.y else 8
        cx, cy, r = x + w * .4, y + h * .5 + dy(.4), h * .27; ek = lambda P: s.o.ekle([(p, q, z + .038) for p, q in P[0]], P[1], '#f6f4f0', 'd.6'); d = r * .28; ac = 1.0  # hilal: dış ve iç yay
        dis = [(cx + r * math.cos(ac + (6.283 - 2 * ac) * i / m), cy + r * math.sin(ac + (6.283 - 2 * ac) * i / m)) for i in range(m + 1)]; r2 = math.hypot(dis[0][0] - cx - d, dis[0][1] - cy); a2 = math.atan2(dis[0][1] - cy, dis[0][0] - cx - d); ic = [(cx + d + r2 * math.cos(a2 + (6.283 - 2 * a2) * i / m), cy + r2 * math.sin(a2 + (6.283 - 2 * a2) * i / m)) for i in range(m + 1)]
        ek((dis + ic, [(i, i + 1, m + 2 + i, m + 1 + i) for i in range(m)])); sx = cx + r * 1.12; ek(([(sx, cy)] + [(sx - (r * .42 if i % 2 == 0 else r * .165) * math.cos(i * pi / 5), cy + (r * .42 if i % 2 == 0 else r * .165) * math.sin(i * pi / 5)) for i in range(10)], [(0, 1 + i, 1 + (i + 1) % 10) for i in range(10)]))
    def tugla(s, a, b, y0, y1, R, c='#96452c', derz='#a08a78', z=.03, h=.075, w=.23, oyn=(.8, 1.18), uzak=None):
        s.kt(a, b, y0, y1, -.14, z, derz if s.y else (uzak or c), 'd.92'); nr = int(round((y1 - y0) / h)); h = (y1 - y0) / max(1, nr)
        for i in range(nr if s.y else 0):
            x = a - (w / 2 if i % 2 else 0)
            while x < b: p, q = max(a, x + .006), min(b, x + w - .006); q - p > .03 and s.o.ekle([(p, y0 + i * h + .006, z + .009), (q, y0 + i * h + .006, z + .009), (q, y0 + (i + 1) * h - .006, z + .009), (p, y0 + (i + 1) * h - .006, z + .009)], [(0, 1, 2, 3)], renk(c) * R.uniform(*oyn), 'd.9'); x += w
    def karo(s, a, b, y0, y1, c, R, k=.3, z=.0, oyn=(.94, 1.05)):  # parlak karo kaplama
        nx, ny = max(1, round((b - a) / k)), max(1, round((y1 - y0) / k)); dx, dy = (b - a) / nx, (y1 - y0) / ny
        if not s.y: s.kt(a, b, y0, y1, -.14, z + .012, c, 'd.4'); return
        s.kt(a, b, y0, y1, -.14, z + .006, renk(c) * .7, 'd.8'); [s.o.ekle([(a + i * dx + .004, y0 + j * dy + .004, z + .012), (a + (i + 1) * dx - .004, y0 + j * dy + .004, z + .012), (a + (i + 1) * dx - .004, y0 + (j + 1) * dy - .004, z + .012), (a + i * dx + .004, y0 + (j + 1) * dy - .004, z + .012)], [(0, 1, 2, 3)], renk(c) * R.uniform(*oyn), 'd.35') for i in range(nx) for j in range(ny)]
    def gecit(s, a, b, der, sol, zem='#c9c4b8', serit=None, kapi='#3a2f2a'):  # içeri giren apartman girişi
        for p, q in ((a - .02, a + .02), (b - .02, b + .02)): s.kt(p, q, 0, 2.5, -der, 0, sol, 'd.5'); serit and s.kt(p - .004, q + .004, .95, 1.12, -der, .004, serit, 'd.4')
        s.kt(a, b, -.3, .04, -der, .02, zem, 'd.5'); s.kt(a, b, 2.44, 2.5, -der, 0, renk(sol) * .9, 'd.9'); s.kt(a, b, 0, 2.5, -der - .05, -der, kapi, 'd.6'); s.kt(a + .15, b - .15, .1, 2.1, -der, -der + .04, renk(kapi) * 1.25, 'd.5', .01); s.kt((a + b) / 2 - .01, (a + b) / 2 + .01, .1, 2.1, -der + .04, -der + .05, '#1b1715', 'd.6'); [s.kt(p, q, 1.0, 1.95, -der + .04, -der + .046, '#28343c', 'd.1') for p, q in ((a + .25, (a + b) / 2 - .08), ((a + b) / 2 + .08, b - .25))]
    def sundurma(s, a, b, y, e, dus, c, R, kol='#1c1d20'):  # demir payandalı şıngıl örtülü ince saçak
        n, m = (max(1, round((b - a) / .33)), 4) if s.y else (1, 1)
        for i in range(n):
            for j in range(m): p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n; z0, z1 = e * j / m, e * (j + 1) / m; h = lambda z: y - dus * z / e; k = .012 * (1 if s.y else 0); s.o.ekle([(p, h(z0) , z0), (p, h(z1) + k, z1), (q, h(z1) + k, z1), (q, h(z0), z0)], [(0, 1, 2, 3)], renk(c) * R.uniform(.86, 1.14), 'd.92')
        s.kt(a, b, y - dus - .11, y - dus + .012, e - .03, e, renk(c) * .8, 'd.8'); s.o.ekle([(a, y - .04, 0), (b, y - .04, 0), (b, y - dus - .05, e - .03), (a, y - dus - .05, e - .03)], [(0, 1, 2, 3)], '#cfc8ba', 'd.8')
        for i in range(max(2, round((b - a) / 2.6)) if kol else 0): x = a + .2 + (b - a - .4) * i / (max(2, round((b - a) / 2.6)) - 1); s.o.tup(egri([(x, y - .75, .02), (x, y - .55, e * .35), (x, y - dus - .06, e * .85)], 7 if s.y else 2), .014, kol, 'm.6', 5); s.y and s.o.torna([(.07, 0), (.085, 0)], kol, 'm.6', 10, 'x', (x, y - .3, .16))
def gazkutu(s, x, y=1.0, z=.0): s.kt(x - .21, x + .21, y, y + .62, z, z + .22, '#eab82a', 'd.45', .015); s.y and (s.kt(x - .18, x + .18, y + .03, y + .59, z + .22, z + .227, '#e0ad22', 'd.45', .006), s.kt(x - .1, x + .02, y + .38, y + .5, z + .227, z + .23, '#f4ecd4', 'd.5')); s.gaz([(x, y + .6, z + .06), (x, 2.62, z + .06)], .02, '#eab82a')
def one(f, e, ek=None):  # cepheyi e kadar öne taşır; ek: yerinde kalan parçalar
    def yap(y): s, d = f(y), Yol(y); d.o.birles(s.o, np.eye(3), A(0, 0, e)); ek and ek(d); return d
    return yap
def dolu(s, EN, G, e, c, y1=U, x0=0):  # öne taşan dolu duvar: boşlukların çevresi
    u = x0
    for a, b, v, w in G: s.kt(u, a, 0, y1, -e, 0, c); v > 0 and s.kt(a, b, 0, v, -e, 0, c); s.kt(a, b, w, y1, -e, 0, c); u = b
    s.kt(u, EN, 0, y1, -e, 0, c); s.boya(x0, EN, 0, y1, G, c, .004, False)
def koseler(P, pay):  # dışbükey dörtgeni her kenarından pay[i] kadar büyütür; P saat yönünün tersine [(x, z)], kenar i: P[i] → P[i + 1]
    n = len(P); L = []
    for i in range(n): (a, b), (c, d) = P[i], P[(i + 1) % n]; l = math.hypot(c - a, d - b); u, v = (c - a) / l, (d - b) / l; L.append((a - v * pay[i], b + u * pay[i], u, v))
    R = []
    for i in range(n): (a, b, u, v), (c, d, p, q) = L[i - 1], L[i]; t = ((c - a) * q - (d - b) * p) / (u * q - v * p); R.append((a + u * t, b + v * t))
    return R
def duzcati(s, P, pay, kat, alt='#d5d3ce', ust='#7d7a75', yu=.5):  # binanın gerçek köşelerine oturan geniş saçaklı düz çatı; kat: alından dışarı [(y0, y1, taşma, renk)]
    Q = koseler(P, pay); n = len(P); duz = lambda K, y, c, ters: s.o.ekle([(x, y, z) for x, z in K], [tuple(range(n))[::-1] if ters else tuple(range(n))], c, 'd.92'); yon = sum(P[i][0] * P[(i + 1) % n][1] - P[(i + 1) % n][0] * P[i][1] for i in range(n)) > 0
    duz(Q, 0, alt, not yon); duz(Q, yu, ust, yon)
    for y0, y1, e, c in kat:
        K, I = koseler(Q, [e] * n), koseler(Q, [-.12] * n)
        for i in range(n): j = (i + 1) % n; (a, b), (p, q), (g, h), (k, m) = K[i], K[j], I[i], I[j]; s.o.ekle([(a, y0, b), (p, y0, q), (p, y1, q), (a, y1, b), (g, y0, h), (k, y0, m), (k, y1, m), (g, y1, h)], [(0, 1, 2, 3), (3, 2, 6, 7), (1, 0, 4, 5), (5, 4, 7, 6)], c, 'd.7')
