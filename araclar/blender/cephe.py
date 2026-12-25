# Dükkân cephelerinin ortak kurucusu (dukkan.py ve cadde.py kullanır)
# Eksenler: x = caddeden bakınca sağ, y yukarı (0 = dükkân zemini), z = caddeye doğru
from ortak import *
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
