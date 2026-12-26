# Otopark cebinin arkasındaki iki apartmanın ve kavşaktaki köşe apartmanı ile komşusunun cadde yüzü; sahibinin fotoğraflarına göre: public/model/apt.glb
#   boz: kahverengi gri ve beyaz bantlı apartman (kasap, fırın, giriş, yapı dükkânı, dondurma salonu) | beyazapt: söveli beyaz apartman (inşaat bürosu, emlak, elektrik, servis, butik) | koseapt, koseyan: açık gri köşe apartmanı (lokanta, kuaför, giriş, emlak, büro) | balkonlu: antrasit bantlı balkonlu apartman | citbitki: budanmış çit
#   blender -b --factory-startup --python araclar/blender/apt.py [-- --resim <klasör> [--yalniz a1,b1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Camlar, iç eşyalar ve yazılar src/apt.ts içindedir. İşletme, apartman, marka ve kişi adı, telefon numarası yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (
    ('a1', ['dk_boza'], (5.5, 1.5, 9), (5.5, 1.4, 0)), ('a2', ['dk_bozb'], (16.5, 1.5, 9), (16.5, 1.4, 0)), ('a3', ['dk_bozust1a'], (5.5, .3, 9), (5.5, 1.4, 0)), ('a4', ['dk_bozust2b', 'dk_bozsacak'], (16.5, .3, 11), (16.5, 1.4, 0)),
    ('b1', ['dk_beyazapta'], (7.3, 1.5, 11), (7.3, 1.2, 0)), ('b2', ['dk_beyazaptb'], (22, 1.5, 11), (22, 1.2, 0)), ('b3', ['dk_beyazaptust1a'], (7.3, .3, 11), (7.3, 1.4, 0)), ('b4', ['dk_beyazaptust2b', 'dk_beyazaptsacak'], (22, .3, 11), (22, 1.4, 0)), ('c1', ['dk_boga'], (1.6, 1.2, 2.6), (0, .7, 0)),
    ('d1', ['dk_koseapta'], (6.4, 1.5, 11), (6.4, 1.2, 0)), ('d2', ['dk_koseaptb'], (19, 1.5, 12), (18.8, 1.2, 0)), ('d3', ['dk_koseaptust1a'], (6.4, .3, 11), (6.4, 1.4, 0)), ('d4', ['dk_koseaptust3b', 'dk_koseaptsacak'], (28, 2.3, 11), (20, 1.4, 0)), ('e1', ['dk_koseyan'], (4, 1.5, 8), (4, 1.3, 0)), ('e2', ['dk_koseyanust1'], (4, 1, 8), (4, 1.4, 0)), ('f1', ['dk_balkonlu'], (4, 1.5, 8), (4, 1.3, 0)), ('f2', ['dk_balkonluust2'], (6, .5, 9), (4, 1.2, 0)), ('h1', ['dk_citbitki'], (1.2, 1.4, 2.4), (0, .5, 0)),
)
yaz, bitir = dosya('apt', RESIM); BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))
BYZ, KOYU, BEJ, SYH, KRM, BPVC, GRIS = '#efeeea', '#6f6a61', '#e3cda0', '#1b1c1e', '#b3222c', '#f1f0eb', '#c9c6bd'

def prizma(s, P, y0, y1, c, m='d.85'):  # P: (x, z) dışbükey çokgen, yukarıdan bakınca saat yönünün tersine; iki kapaklı
    a = sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P))); P = P if a < 0 else P[::-1]; n = len(P); V = [(x, y0, z) for x, z in P] + [(x, y1, z) for x, z in P]
    for i in range(n): j = (i + 1) % n; s.o.ekle([V[i], V[j], V[j + n], V[i + n]], [(0, 1, 2, 3)], c, m)
    s.o.ekle(V[n:], [tuple(range(n))], c, m); s.o.ekle(V[:n], [tuple(range(n))[::-1]], renk(c) * .9, m)
def egik(s, p, q, y0, y1, k, c, m='d.45'):  # (x, z) p'den q'ya k kalınlığında düşey levha
    L = math.hypot(q[0] - p[0], q[1] - p[1]) or 1; u, v = (q[1] - p[1]) / L * k / 2, -(q[0] - p[0]) / L * k / 2; prizma(s, [(p[0] + u, p[1] + v), (q[0] + u, q[1] + v), (q[0] - u, q[1] - v), (p[0] - u, p[1] - v)], y0, y1, c, m)

def cikma(s, a, b, d, tur, c, R, ch=0, sol=True, sag=True, pr=BPVC, orta=None, cizgi=False, bant=None, dem=False):
    """Öne çıkan balkon. tur: cam (katlanır cam), pvc (doğramalı, tüllü), stor (inik panjurlu), acik. ch: yanların içeri eğimi; orta: (x0, x1, renk) parapetin farklı renkli bölümü; bant: parapetteki küçük cam (x0, x1); cizgi: beyaz yatay çizgiler; dem: demir korkuluk"""
    kt = s.kt; sl, sr = ch if sol else 0, ch if sag else 0; UST, PAR = U - .16, .86; f = d - .06
    prizma(s, [(a, -.02), (a + sl, d), (b - sr, d), (b, -.02)], -.18, PAR if tur != 'acik' or not dem else .62, c, 'd.88'); par = PAR if tur != 'acik' or not dem else .62  # döşeme ve parapet
    if orta: kt(orta[0], orta[1], -.185, par + .004, d - .02, d + .012, orta[2], 'd.85')
    kt(a + sl - .03, b - sr + .03, par - .01, par + .045, d - .16, d + .04, '#e6e4dd' if cizgi else '#5b564e', 'd.6', .008); [egik(s, p, q, par - .01, par + .045, .16, '#e6e4dd' if cizgi else '#5b564e', 'd.6') for p, q in (((a + .04, 0), (a + sl + .04, d - .05)), ((b - .04, 0), (b - sr - .04, d - .05)))]
    if cizgi and s.y: [(kt(a + sl, b - sr, h, h + .035, d, d + .012, '#f4f3ef', 'd.7'), sl and egik(s, (a, 0), (a + sl, d), h, h + .035, .024, '#f4f3ef', 'd.7'), sr and egik(s, (b, 0), (b - sr, d), h, h + .035, .024, '#f4f3ef', 'd.7')) for h in (.12, .46)]
    if bant: kt(bant[0], bant[1], par - .3, par - .02, d, d + .02, BPVC, 'd.45', .006); m = (bant[0] + bant[1]) / 2; [kt(p, q, par - .26, par - .06, d + .018, d + .024, '#cfd6d2', 'd.2') for p, q in ((bant[0] + .04, m - .02), (m + .02, bant[1] - .04))]
    if dem: n = max(2, round((b - a) / .45)); [s.cb((a + sl, h, d + .02), (b - sr, h, d + .02), .013, '#d9dbd9' if tur != 'acik' else '#55585a', 'm.4', 6) for h in ((par + .1, par + .22, par + .32))]; [s.cb((x, par, d + .02), (x, par + .32, d + .02), .011, '#d9dbd9' if tur != 'acik' else '#55585a', 'm.4', 5) for x in np.linspace(a + sl + .03, b - sr - .03, n + 1)]
    y0 = par + .045; A0, A1 = (a + .05, 0), (a + sl + .05, f); B0, B1 = (b - .05, 0), (b - sr - .05, f)
    if tur == 'acik':  # arkada bej duvar, pencere ve kapı
        kt(a + .02, b - .02, y0, UST, .0, .015, BEJ, 'd.9'); k = b - 1.15; p, q = a + .35, k - .25; kt(k, k + .85, y0, 2.2, .015, .05, pr, 'd.5'); kt(k + .1, k + .75, y0 + .05, 2.1, .05, .056, '#33424c', 'd.1')
        if q - p > .5: kt(p, q, 1.0, 2.2, .015, .05, pr, 'd.5'); n = max(1, round((q - p) / .7)); w = (q - p) / n; [(kt(p + w * i + .05, p + w * (i + 1) - .05, 1.06, 2.14, .05, .055, '#33424c', 'd.1'), R.random() < .6 and s.perde(p + w * i + .06, p + w * (i + 1) - .06, 1.07, 2.13, .068)) for i in range(n)]
        s.y and s.o.kure(((a + b) / 2, UST - .05, d * .5), .06, '#f1e6c8', 'd.4', 8, 5); return
    # camlı kapalı balkon: ön ve yan yüzler
    CAM = '#2c3942'; n = max(2, round((b - a - sl - sr) / (.55 if tur == 'cam' else .85))); X = np.linspace(A1[0], B1[0], n + 1); yan = ((A0, A1, sol), (B0, B1, sag))
    for i in range(n):
        dk = tur == 'stor' and 0 < i < n - 1; kt(X[i], X[i + 1], y0, UST, f - .05, f - (.0 if dk else .03), renk('#e8e6de') * (.98 + .03 * (i % 2)) if dk else renk(CAM) * (.85 + .35 * ((i * 5) % 3) / 2), 'd.6' if dk else 'd.07')
        if dk and s.y: [kt(X[i], X[i + 1], h, h + .008, f, f + .004, '#c5c2b8', 'd.7') for h in np.arange(y0 + .1, UST - .08, .09)]
        if tur == 'pvc' and R.random() < .8: s.perde(X[i] + .03, X[i + 1] - .03, y0 + .05, UST - .06, f - .018, renk('#ddd8cb') * R.uniform(.88, 1.05))
    for p, q, g in yan: egik(s, p, q, y0, UST, .03, CAM if g else '#c9c4b6', 'd.07' if g else 'd.85'); g and tur != 'cam' and s.y and egik(s, (p[0] + (q[0] - p[0]) * .5 - .0, q[1] * .47), (p[0] + (q[0] - p[0]) * .5, q[1] * .53), y0, UST, .07, pr)
    e = .012 if tur == 'cam' else .032; cc, mm = ('#a9adaf', 'm.4') if tur == 'cam' else (pr, 'd.45')
    for i, x in enumerate(X): w = e * (1.6 if i in (0, n) else 1); kt(x - w, x + w, y0, UST, f - .04, f + .02, cc, mm)
    for u, v in ((y0, y0 + .06), (UST - .07, UST), *(((UST - .5, UST - .455),) if tur == 'pvc' else ())): kt(X[0], X[-1], u, v, f - .04, f + .024, cc, mm, .004); [egik(s, p, q, u, v, .06, cc, mm) for p, q, g in yan if g]
def klimaek(s, x, y): s.klima(x, y); s.y and s.cb((x + .4, y + .5, .05), (x + .62, y + .95, .02), .016, '#2b2c2e', 'd.7', 5)
def demirkapi(s, a, b, c='#4b3a2c', y1=2.2):
    s.pencere(a, b, .04, 2.5, 1, c, (y1,)); s.kt(a + .07, b - .07, .1, 1.0, -.1, -.05, c, 'd.5', .01); s.kol(b - .16, .95, 1.35, -.02)
    if s.y:
        for i in range(3):
            for j in range(6): w = (b - a - .2) / 3; x, h = a + .1 + w * (i + .5), .2 + .32 * (j + .5); s.o.ekle([(x - w * .42, h, -.045), (x, h - .14, -.045), (x + w * .42, h, -.045), (x, h + .14, -.045)], [(0, 1, 2, 3)], renk(c) * 1.35, 'm.5'); s.cb((x - w * .5, h - .16, -.04), (x + w * .5, h + .16, -.04), .009, '#1f2023', 'm.5', 4)

# ================ kahverengi gri apartman, zemin kat
E1 = 22.07; BOL1 = (-9, 11.65, 99); PEN1 = [(1.2, 2.2), (11.85, 12.85), (15.25, 16.25)]
def boz(y):
    s = Yol(y); kt = s.kt; R = random.Random(3001); s.bolge(0, 7.35, [(.55, 1.55), (1.55, 2.75), (3.05, 7.05)], SYH, m='d.5')
    # kasap: siyah taş kaplama, kapı ve iki bölmeli büyük cam
    s.cam(.55, 1.55, 1, '#d9dbda', .3); s.kapi(1.55, 2.75, '#e6e6e2', yat=(2.0,)); s.cam(3.05, 7.05, 2, '#26282b', .35, pan='#141517')
    for a, b in ((0, .55), (2.75, 3.05), (7.05, 7.35)): s.karo(a, b, .05, 2.1, '#232123', R, .24, .005, (.75, 1.3))
    kt(.1, 7.3, 2.02, 2.76, 0, .3, '#121315', 'd.45', .012); y and [kt(.1, 7.3, h, h + .02, .3, .306, '#3a3c40', 'm.4') for h in (2.02, 2.74)]
    # fırın: ekmek rafları, kapı, dikey şerit
    s.bolge(7.35, 11.75, [(7.65, 10.3), (10.3, 11.35)], '#2a2b2d', m='d.55'); s.cam(7.65, 10.3, 1, '#c9ccce', .25, pan='#d8b765'); s.kapi(10.3, 11.35, '#2a2c2f', yat=(2.0,)); kt(7.4, 11.95, 2.02, 2.76, 0, .34, '#17181a', 'd.45', .012); kt(11.42, 11.72, .15, 1.98, 0, .06, '#8d9698', 'd.5', .008)
    for i, h in enumerate((.62, .98, 1.34, 1.7)):  # raflardaki ekmekler camın hemen ardında
        kt(7.72, 10.24, h - .03, h, -.42, -.16, '#a97f4c', 'd.7'); m = 15 if y else 5; [s.o.kure((7.8 + 2.36 * k / m, h + .07, -.24), (2.36 / m * .46, .065, .12), renk(('#c98a3e', '#d9a052', '#b8752e')[(i + k) % 3]) * R.uniform(.9, 1.1), 'd.8', 8 if y else 5, 5 if y else 4) for k in range(m)]
    # gri camlı kapı
    s.bolge(11.75, 13.6, [(11.95, 13.35)], '#8f8b83'); s.pencere(11.95, 13.35, .04, 2.5, 3, '#d5d8d8', (2.0,)); s.kol(12.8, .85, 1.4, -.02); s.kol(12.55, .85, 1.4, -.02); s.esik(11.95, 13.35); kt(13.38, 13.58, .1, 2.0, 0, .02, '#5f5b55', 'd.8')
    # kırmızı apartman girişi ve sarı gaz kutusu
    s.bolge(13.6, 15.5, [(13.85, 15.15)], BYZ); s.pencere(13.85, 15.15, .04, 2.5, 2, KRM, (2.0,)); y and [kt(p, q, .12, .75, -.1, -.05, KRM, 'd.45', .01) for p, q in ((13.93, 14.46), (14.54, 15.07))]; s.kol(14.4, .9, 1.4, -.02); s.kol(14.6, .9, 1.4, -.02); s.esik(13.85, 15.15); kt(13.95, 15.05, 2.08, 2.42, -.06, -.03, '#4a3b2c', 'd.6'); gazkutu(s, 13.62, 1.05, .02); s.gaz([(13.62, 1.67, .08), (13.62, 2.62, .06), (21.6, 2.66, .05)], .022, '#eab82a')
    # kırmızı doğramalı yapı dükkânı
    s.bolge(15.5, 17.85, [(15.65, 16.65), (16.65, 17.7)], BYZ); s.pencere(15.65, 16.65, .3, 2.5, 1, KRM, (2.0,)); kt(15.65, 16.65, .04, .3, -.14, -.02, KRM, 'd.5'); s.kapi(16.65, 17.7, KRM, yat=(2.0, .45))
    # dondurma salonu: gri taşlı ayak, boydan cam, köşede küçük yan tabela
    s.bolge(17.85, E1, [(18.35, 21.75)], '#d9d6cd'); s.pencere(18.35, 21.75, .12, 2.5, 5, '#cfd2d2', (2.0,)); kt(18.35, 21.75, .04, .12, -.14, -.02, '#9a9c9b', 'd.6'); s.karo(17.87, 18.33, .06, 2.1, '#3a3937', R, .23, .005, (.7, 1.6)); s.karo(21.77, E1 - .02, .06, 2.1, '#3a3937', R, .23, .005, (.7, 1.6))
    kt(17.85, E1, 2.5, 2.77, 0, .06, '#c9c6bd', 'd.7', .008); kt(21.7, 21.8, 1.75, 2.6, .06, .95, '#e9e8e4', 'd.45', .01); s.cb((21.75, 2.66, 0), (21.75, 2.66, .95), .018, '#4a4d50', 'm.5', 6)
    # ahşap bank ve saksılar
    for q in (.42, .5, .58): kt(11.95, 13.25, .42, .46, q - .035 - .1, q + .035 - .1, '#9a6a3c', 'd.7', .008)
    [kt(11.95, 13.25, h, h + .07, .26, .3, '#9a6a3c', 'd.7', .008) for h in (.55, .68, .81)]; [(kt(x, x + .07, .0, .9, .26, .32, '#8a5a30', 'd.7', .008), kt(x, x + .07, .0, .62, .5, .56, '#8a5a30', 'd.7', .008), kt(x, x + .07, .58, .63, .26, .58, '#8a5a30', 'd.7', .008)) for x in (11.95, 13.18)]
    for x in (.28, 7.2): kt(x - .19, x + .19, 0, .62, .1, .48, '#5b3a2a', 'd.7', .015); s.saksi(x, .29, R, '#5b3a2a', .15, .75, .5, yes=('#6f5a3a', '#7c4a35', '#556b3a', '#8a6a4a'))
    s.boru(17.76, .02, U, .06, .045, BYZ); return s
yaz('dk_boz', boz, bol=BOL1)
def boga(y):  # vitrin önündeki siyah boğa heykeli; başı solda
    s = Yol(y); o = s.o; C = '#17181b'; n = 18 if y else 9; N = 26 if y else 10
    # gövde, boyun ve baş tek yüzey: [x, orta y, yarı boy, yarı en]
    K = np.array([(.86, .93, .05, .05), (.8, .9, .24, .16), (.6, .88, .31, .25), (.3, .85, .31, .27), (0, .83, .34, .28), (-.3, .88, .4, .29), (-.55, .95, .37, .25), (-.74, .97, .27, .18), (-.88, .93, .19, .14), (-1.0, .86, .155, .13), (-1.13, .78, .11, .1), (-1.22, .74, .095, .095), (-1.26, .73, .03, .04)]); K = egri(K, N); V = [(k[0], k[1] + k[2] * np.sign(math.cos(q)) * abs(math.cos(q)) ** .9, k[3] * np.sign(math.sin(q)) * abs(math.sin(q)) ** .9) for k in K for q in np.arange(n) / n * 2 * pi]
    o.ekle(V, [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(N - 1) for j in range(n)][::1], C, 'd.35'); o.ekle(V[:n], [tuple(range(n))[::-1]], C, 'd.35'); o.ekle(V[-n:], [tuple(range(n))], '#4a3f3b', 'd.5')
    for z in (-1, 1): o.tup([(-.92, .99, .03 + z * .1), (-.96, 1.07, .03 + z * .24), (-1.02, 1.19, .03 + z * .27)], [.035, .027, .007], '#e6dcc4', 'd.5', 8 if y else 5); o.kure((-.86, 1.0, .03 + z * .18), (.06, .035, .09), C, 'd.4', 8, 5)
    for x, z, k in ((-.44, .14, -.05), (-.36, -.14, .1), (.6, .14, .06), (.68, -.14, -.08)): o.tup([(x, .98, z * .55), (x + k * .3, .66, z * .9), (x + k * .5, .4, z), (x + k, .06, z)], [.08, .13, .065, .05], C, 'd.35', 10 if y else 5); o.kutu((x + k - .02, .04, z), (.13, .08, .1), '#3a3432', 'd.5', .015 if y else 0)
    o.tup([(.84, 1.02, 0), (.94, .8, .02), (.92, .42, .03)], [.03, .02, .035], C, 'd.4', 6); return s
yaz('dk_boga', boga)
def bozust(f):
    CESIT = {1: ('cam', 'stor', 'pvc'), 2: ('acik', 'pvc', 'cam'), 3: ('acik', 'stor', 'acik'), 4: ('cam', 'acik', 'cam')}[f]
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(3010 + f); G = BOS['boz'][f - 1]
        for i, ((x0, x1), (a, b, u, v)) in enumerate(zip(((1.0, 2.4), (11.6, 13.1), (15.0, 16.5)), G)): s.boya(x0, x1, 0, U, [(a, b, u, v)], KOYU, .05); s.pvc(a, b, u, v, 2 if (i + f) % 2 else 3, KOYU, R, ustcam=.42 if (i + f) % 3 else 0, perde=.75, prf='#7a4a34' if (f, i) == (2, 2) else None)
        l, m, r = CESIT; cikma(s, 3.2, 7.35, .95, l, KOYU, R, sag=False, bant=(4.4, 6.1) if l == 'cam' else None, orta=(6.2, 7.3, BYZ)); cikma(s, 7.35, 11.0, .95, m, KOYU, R, sol=False, bant=(8.3, 10.1) if m != 'acik' else None, orta=(7.4, 8.2, BYZ)); kt(7.28, 7.42, -.19, U - .16, 0, .975, BYZ, 'd.85')
        if l == 'acik': [s.cb((3.3, h, .93), (6.2, h, .93), .014, '#e6e4de', 'm.4', 6) for h in (1.0, 1.12)]
        cikma(s, 17.3, 21.95, 1.2, r, KOYU, R, bant=(18.6, 20.4)); kt(17.12, 17.2, 0, U, 0, .05, '#d9d6cd', 'd.8')
        [s.boru(x, 0, U, .07, .045, '#e9e7e1') for x in (2.85, 11.3, 16.86)]; [s.o.torna([(.0, 0), (.05, .02), (.07, .13), (.0, .13)], '#d5d3cc', 'd.6', 8 if y else 5, 'z', (x, 1.5, 0)) for x in (13.75, 14.35)]
        s.doku(13.2, 14.9, R, BYZ, 2); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_bozust{f}', bozust(f), bol=BOL1)
def sacak(s, L, W, dis, c, c2, alt):  # L: [(x0, x1, çıkma)] basamaklı geniş saçak; dis: iki uçta taşma. y = 0 üst katın tavanı
    n = len(L)
    for i, (a, b, d) in enumerate(L): a, b = a - (dis[0] if i == 0 else 0), b + (dis[1] if i == n - 1 else 0); s.kt(a, b, -.1, .06, -.1, d - .12, alt, 'd.9'); s.kt(a, b, -.06, .34, d - .16, d, c, 'd.75', .02); s.kt(a - .02, b + .02, .34, .72, d - .3, d + .1, c2, 'd.8', .03); s.kt(a, b, .3, .62, -.1, d - .16, renk(c2) * .9, 'd.9'); [s.kt(q, p, -.06, .72, -.6 if ii else -.1, d - .02, c, 'd.75', .015) for q, p, ii in ((a - .02, a + .12, i == 0), (b - .12, b + .02, i == n - 1))]
def bozsacak(y): s = Yol(y); sacak(s, [(0, 2.9, .85), (2.9, 11.25, 1.3), (11.25, 16.9, .85), (16.9, E1, 1.5)], 0, (0, .3), '#7c766c', '#5d5850', '#cbc8bf'); return s
yaz('dk_bozsacak', bozsacak)

# ================ söveli beyaz apartman, zemin kat
E2 = 29.2; BOL2 = (-9, 14.4, 99); kot = lambda x: -.02 if x < 20 else -.02 - .67 * (x - 20) / 9.2
def basamak(s, a, b):  # aşağıda kalan kaldırımdan kapıya
    h = -kot((a + b) / 2); n = max(1, math.ceil(h / .17)); [s.kt(a - .1, b + .1, -1, -h * i / n - .005, -.1, .3 + .28 * i, '#b5b0a5', 'd.85', .012) for i in range(n)]
def beyazapt(y):
    s = Yol(y); kt = s.kt; R = random.Random(3101); s.bolge(0, 4.35, [(1.75, 2.9), (3.1, 4.2)], SYH, m='d.45')
    # siyah granitli büro ile tuğla desenli vitrin
    for a, b in ((0, 1.75), (2.9, 3.1), (4.2, 4.5)): s.karo(a, b, .05, 2.1, '#1d1e21', R, .42, .005, (.8, 1.4))
    kt(1.75, 2.9, .04, 2.5, -.6, -.55, '#3a3634', 'd.8'); s.pencere(1.75, 2.9, .04, 2.5, 1, '#5b5d5f', (2.0,)); s.esik(1.75, 2.9); s.kapi(3.1, 4.2, '#e6e6e2', yat=(2.0,)); kt(2.3, 6.2, 2.02, 2.72, 0, .3, '#17181b', 'd.45', .012); y and [kt(2.36, 6.14, h, h + .022, .3, .306, '#2f7fd0', 'd.4') for h in (2.12, 2.6)]
    s.bolge(4.35, 8.45, [(4.6, 8.2)], '#c9c6bd'); s.pencere(4.6, 8.2, .3, 2.5, 1, '#aeb2b3', (2.0,)); kt(4.6, 8.2, .04, .3, -.14, .0, '#c5c2b9', 'd.8'); s.tugla(4.68, 8.12, .32, 1.12, R, '#a5664e', '#e9e6de', -.1, .12, .34, (.55, 1.7)) if y else kt(4.68, 8.12, .32, 1.12, -.12, -.1, '#a5664e', 'd.9')
    # sarı gaz kutusu, süslü demir kapı, emlakçının beyaz kapısı
    s.bolge(8.45, 12.55, [(8.85, 10.05), (10.45, 11.55), (11.65, 12.3)], '#dedbd2'); gazkutu(s, 8.6, 1.15, .02); s.gaz([(8.6, 1.15, .1), (8.6, .35, .08), (8.75, .2, .08)], .03, '#d9a920'); s.gaz([(8.6, 1.77, .08), (8.6, 2.66, .06), (12.4, 2.66, .06)], .022, '#eab82a'); demirkapi(s, 8.85, 10.05); s.esik(8.85, 10.05)
    s.kapi(10.45, 11.55, '#eceae4', yat=(2.0,)); s.cam(11.65, 12.3, 1, '#eceae4', .25); kt(10.12, 10.38, .05, 2.4, 0, .05, '#e6e4dd', 'd.7', .01); y and [kt(10.14, 10.36, h, h + .012, .05, .054, '#b9b5aa', 'd.8') for h in np.arange(.3, 2.3, .3)]
    # emlakçı ve elektrikçi
    s.bolge(12.55, 17.2, [(12.85, 13.85), (13.85, 16.75)], '#cfccc3'); kt(12.95, 13.75, .04, 2.0, -.7, -.66, '#d9d3c4', 'd.8'); s.pencere(12.85, 13.85, .04, 2.5, 1, '#d5d8d6', (2.0,)); s.esik(12.85, 13.85); s.cam(13.85, 16.75, 1, '#d5d8d6', .9, pan='#e9e7e0')
    s.bolge(17.2, 22.05, [(17.5, 20.5), (20.5, 21.65)], '#c5c2b9'); s.cam(17.5, 20.5, 1, '#2b2d30', .3); s.kapi(20.5, 21.65, '#2b2d30', yat=(2.0,)); kt(17.25, 21.75, 2.02, 2.76, 0, .3, '#1d1e20', 'd.45', .012); kt(17.25, 17.75, 2.6, 2.76, .3, .306, '#e8792c', 'd.5'); kt(21.25, 21.75, 2.6, 2.76, .3, .306, '#e8792c', 'd.5')
    # yetkili servis, demir kapı
    s.bolge(22.05, 25.75, [(22.3, 24.1), (24.45, 25.5)], '#dedbd2'); s.cam(22.3, 24.1, 1, '#c5c8c8', .3); demirkapi(s, 24.45, 25.5, '#3b3430'); kt(21.85, 25.4, 2.04, 2.7, 0, .24, '#f4f5f5', 'd.4', .012); s.sayac(24.27, 1.0, 0)
    # butik
    s.bolge(25.75, E2, [(25.95, 27.35), (27.35, 28.45), (28.45, 29.0)], '#8f8d88', m='d.6'); s.cam(25.95, 27.35, 1, '#d9dad8', .25, pan='#5d5f61'); s.kapi(27.35, 28.45, '#e9e9e6', yat=(2.0,)); s.cam(28.45, 29.0, 1, '#d9dad8', .25, pan='#5d5f61'); kt(25.6, E2 - .05, 2.02, 2.76, 0, .26, '#55585b', 'd.45', .012)
    # kaldırım alçaldıkça görünen kaide ve basamaklar
    kt(19.6, E2, -1, .02, -.12, .05, '#b3aea3', 'd.88', .01); [basamak(s, a, b) for a, b in ((20.5, 21.65), (24.45, 25.5), (27.35, 28.45))]
    [s.boru(x, .05 if x < 20 else -.4, U, .07, .05, '#d8d6d0') for x in (10.25, 24.28)]; s.doku(8.5, 12.4, R, '#dedbd2', 3); return s
yaz('dk_beyazapt', beyazapt, bol=BOL2)
def sove(s, a, b, u, v, c='#e9e7e0'):  # dişli söve: iki yanda ince pilaster, üstte silme ve dişler
    k = .13; [s.kt(p, p + k * .55, u - .16, v + .1, 0, .05, c, 'd.7', .008) for p in (a - k, b + k * .45)]; s.kt(a - k - .06, b + k + .06, v + .1, v + .17, 0, .085, c, 'd.7', .01); s.kt(a - k - .06, b + k + .06, u - .2, u - .13, 0, .1, c, 'd.7', .01)
    if s.y: [s.kt(x, x + .045, v + .17, v + .25, 0, .05, c, 'd.7') for x in np.linspace(a - k, b + k - .045, max(3, round((b - a) / .24)))]; [s.kt(p, p + .12, u - .3, u - .2, 0, .06, c, 'd.7', .008) for p in (a - k - .03, b + k - .09)]
def beyazust(f):
    T5 = {1: ('pvc', 'cam', 'cam', 'pvc', 'acik'), 2: ('cam', 'cam', 'cam', 'acik', 'cam'), 3: ('cam', 'cam', 'cam', 'pvc', 'pvc'), 4: ('cam', 'pvc', 'pvc', 'pvc', 'cam')}[f]; AHS = '#8a5030'
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(3110 + f); G = BOS['beyazapt'][f - 1]
        for i, (a, b, u, v) in enumerate(G): s.pvc(a, b, u, v, 3 if b - a > 1.5 else 2, BYZ, R, ustcam=.4, perde=.7, prf=AHS if (f, i) == (4, 2) else None); sove(s, a, b, u, v)
        for (a, b, so, sa), t, pr in zip(((.02, 3.2, False, True), (7.0, 10.5, True, True), (10.6, 14.1, True, True), (22.5, 24.85, True, True), (24.95, 27.2, True, True)), T5, (AHS if f == 1 else BPVC, BPVC, AHS if f == 4 else BPVC, AHS if f > 2 else BPVC, BPVC)): cikma(s, a, b, .95, t, GRIS, R, ch=.28, sol=so, sag=sa, pr=pr, cizgi=True, dem=t in ('cam', 'acik'))
        # ortadaki gri düşey bant
        kt(17.35, 19.05, 0, U, 0, .05, '#cdcac2', 'd.9'); [kt(x, x + .05, 0, U, .05, .07, '#dedbd3', 'd.85') for x in (17.35, 19.0)]; y and f % 2 and kt(17.4, 19.0, 1.4, 1.43, .05, .058, '#a9a59b', 'd.9')
        {1: lambda: [klimaek(s, x, .3) for x in (14.5, 21.95)], 2: lambda: klimaek(s, 14.5, .55), 3: lambda: klimaek(s, 3.75, .3), 4: lambda: s.canak(17.1, 1.2, .5, .36)}[f]()
        [s.boru(x, 0, U, .07 if x < 27 else .05, .045, '#d8d6d0') for x in (10.55, 24.9, 17.25)]; s.doku(14.3, 17.2, R, BYZ, 3); s.doku(3.4, 6.8, R, BYZ, 2); s.doku(17.5, 18.9, R, '#cdcac2', 3); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_beyazaptust{f}', beyazust(f), bol=BOL2)
def beyazsacak(y):
    s = Yol(y); R = random.Random(3130); sacak(s, [(0, 3.4, 1.3), (3.4, 6.8, .85), (6.8, 14.3, 1.3), (14.3, 22.3, .85), (22.3, 27.4, 1.3), (27.4, E2, .85)], 0, (.3, 0), '#d5d2c9', '#bdb9ae', '#d9d6cd')
    return s
yaz('dk_beyazaptsacak', beyazsacak)

# ================ kavşaktaki açık gri köşe apartmanı: cadde yüzü (köşe balkonu yan yüze döner) ve otoparka bakan yüzü
GRI, KGR, SARI, E3, E4 = '#d3d4d4', '#77797c', '#d39a35', 24.4, 8.0; BOL3 = (-9, 12.8, 99)
def baklava(s, x, y, r=.27):  # duvarda koyu baklava kabartma, içi açık çizgili
    for k, z, c in ((r, .03, KGR), (r * .62, .042, '#96989b'), (r * .5, .05, KGR)):
        P = [(x - k, y), (x, y - k), (x + k, y), (x, y + k)]; s.o.ekle([(a, b, z) for a, b in P], [(0, 1, 2, 3)], c, 'd.75'); s.o.ekle([(a, b, q) for q in (0, z) for a, b in P], [(i, (i + 1) % 4, (i + 1) % 4 + 4, i + 4) for i in range(4)], c, 'd.8')
def bank(s, a, b, z=.28, y=0):  # ahşap oturaklı demir ayaklı bank
    for q in (.06, .16, .26, .36): s.kt(a, b, y + .42, y + .455, z + q - .04, z + q + .04, '#9a6a3c', 'd.7', .008)
    for h in (.56, .68, .8): s.kt(a, b, y + h, y + h + .08, z - .03, z, '#9a6a3c', 'd.7', .008)
    for x in (a + .12, b - .17): s.kt(x, x + .05, y, y + .88, z - .06, z - .03, '#2b2d30', 'd.5', .006); s.kt(x, x + .05, y, y + .42, z + .32, z + .36, '#2b2d30', 'd.5', .006); s.kt(x, x + .05, y + .38, y + .42, z - .05, z + .38, '#2b2d30', 'd.5')
def merdiven(s, a, b, h, e=.28):  # kapı önünde h kadar aşağıdaki kaldırıma inen basamaklar
    n = max(1, round(h / .17)); [s.kt(a - .1, b + .1, -1, -h * i / n - .004, -.1, .24 + e * i, '#b5b0a5', 'd.85', .012) for i in range(n)]
def koseapt(y):
    s = Yol(y); kt = s.kt; R = random.Random(3201)
    # lokanta ve kuaför: sarı doğramalar
    s.bolge(0, 6.6, [(.35, 3.0), (3.0, 4.05), (4.05, 6.3)], GRI); s.cam(.35, 3.0, 2, SARI, .5); s.kapi(3.0, 4.05, SARI, yat=(2.0,)); s.cam(4.05, 6.3, 2, SARI, .5); kt(.15, 6.45, 2.06, 2.78, 0, .24, '#c9252c', 'd.45', .012)
    s.bolge(6.6, 12.8, [(6.95, 9.55), (9.55, 10.6), (10.6, 12.5)], GRI); s.cam(6.95, 9.55, 2, SARI, .5); s.kapi(9.55, 10.6, SARI, yat=(2.0,)); s.cam(10.6, 12.5, 2, SARI, .5); kt(6.7, 12.7, 2.06, 2.78, 0, .26, '#141416', 'd.4', .012); y and [kt(6.76, 12.64, h, h + .022, .26, .266, '#c9a24a', 'm.35') for h in (2.12, 2.69)]
    # apartman girişi
    s.bolge(12.8, 14.65, [(13.1, 14.35)], '#c6c8c8'); s.pencere(13.1, 14.35, .04, 2.5, 2, '#54575b', (2.0,)); s.kol(13.63, .9, 1.4, -.02); s.kol(13.82, .9, 1.4, -.02); s.esik(13.1, 14.35); kt(12.72, 12.9, .05, 2.6, 0, .06, KGR, 'd.75', .01); kt(14.55, 14.73, .05, 2.6, 0, .06, KGR, 'd.75', .01); kt(12.72, 14.73, 2.56, 2.72, 0, .32, KGR, 'd.75', .012); kt(14.4, 14.52, 1.25, 1.6, 0, .03, '#c9ccce', 'm.4', .006)
    # emlakçı ve köşedeki büro
    s.bolge(14.65, 19.6, [(14.95, 17.25), (17.25, 18.3), (18.3, 19.35)], GRI); s.cam(14.95, 17.25, 2, SARI, .5); s.kapi(17.25, 18.3, SARI, yat=(2.0,)); s.cam(18.3, 19.35, 1, SARI, .5); kt(14.85, 19.4, 2.08, 2.74, 0, .2, '#f4f5f5', 'd.4', .012)
    s.bolge(19.6, E3, [(19.9, 22.0), (22.0, 23.05), (23.05, 24.1)], GRI); s.cam(19.9, 22.0, 2, SARI, .5); s.kapi(22.0, 23.05, SARI, yat=(2.0,)); s.cam(23.05, 24.1, 1, SARI, .5); kt(20.6, 23.3, 2.12, 2.62, 0, .14, '#f4f5f5', 'd.4', .012)
    kt(-.02, E3, -1, .03, -.12, .05, '#8f9194', 'd.88', .01); [merdiven(s, a, b, h) for a, b, h in ((9.55, 10.6, .12), (13.1, 14.35, .15), (17.25, 18.3, .2), (22.0, 23.05, .32))]
    [bank(s, a, a + 1.5, .22, -h) for a, h in ((15.2, .16), (20.0, .25))]
    for x, h in ((.2, 0), (6.6, .06), (14.0 + .85, .15), (19.55, .22)): kt(x - .17, x + .17, -h, .36 - h, .1, .42, '#6d6f72', 'd.75', .012); s.saksi(x, .26, R, '#6d6f72', .14, .62, .3 - h)
    [s.boru(x, .05, U, .06, .045, '#c6c8c8') for x in (6.6, 19.52)]; return s
yaz('dk_koseapt', koseapt, bol=BOL3)
def koseust(f):
    def yap(y):
        s = Yol(y); R = random.Random(3210 + f); G = BOS['koseapt'][f - 1]
        for i, (a, b, u, v) in enumerate(G): s.pvc(a, b, u, v, 3 if b - a > 1.5 else 2, GRI, R, ustcam=0, perde=.75, cerceve=KGR)
        [baklava(s, x, .28) for x in (4.6, 7.85, 14.5)]; cikma(s, 19.6, E3 + 1, 1.0, 'stor' if f == 2 else 'pvc', KGR, R, orta=None)
        if f in (1, 3): s.klima(11.15, .95 if f == 1 else .8)
        s.boru(19.3, 0, U, .06, .045, '#c6c8c8'); s.doku(10.4, 12, R, GRI, 2); s.doku(17.8, 19.2, R, GRI, 2); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_koseaptust{f}', koseust(f), bol=BOL3)
SAC3 = ('#5a5d60', '#45484b', '#d6d7d7')
def kosesac(y): s = Yol(y); sacak(s, [(0, 19.5, .6), (19.5, E3, 1.2)], 0, (.55, 1.2), *SAC3); return s
yaz('dk_koseaptsacak', kosesac)
def koseyan(y):
    s = Yol(y); kt = s.kt; R = random.Random(3230); s.bolge(0, 3.6, [(.3, 2.5)], GRI); s.cam(.3, 2.5, 2, SARI, .5); s.bolge(3.6, E4, [(4.7, 5.9)], GRI)
    kt(4.7, 5.9, .04, 2.5, -.14, -.08, '#5d6063', 'd.6'); y and [kt(4.74, 5.86, h, h + .012, -.08, -.074, '#494c4f', 'd.6') for h in np.arange(.2, 2.45, .16)]; kt(4.55, 6.05, 2.5, 2.6, 0, .3, KGR, 'd.75', .01)
    kt(0, E4 + .02, -1.2, .03, -.12, .05, '#8f9194', 'd.88', .01); merdiven(s, 4.7, 5.9, .3); s.sayac(6.6, .8); s.gaz([(6.6, 1.35, .08), (6.6, 2.9, .06)], .022, '#eab82a'); s.boru(7.8, -.3, U, .06, .045, '#c6c8c8'); s.doku(2.7, 4.5, R, GRI, 2); return s
yaz('dk_koseyan', koseyan)
def yanust(f):
    def yap(y):
        s = Yol(y); R = random.Random(3240 + f); a, b, u, v = BOS['koseyan'][f - 1][0]; s.pvc(a, b, u, v, 3, GRI, R, ustcam=0, perde=.75, cerceve=KGR); cikma(s, 0, 3.2, 1.0, 'stor' if f == 2 else 'pvc', KGR, R, sol=False); baklava(s, 3.95, .28); s.boru(7.8, 0, U, .06, .045, '#c6c8c8')
        if f == 3: s.canak(7.2, 1.3, .5, .36)
        s.doku(6.8, 7.7, R, GRI, 2); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_koseyanust{f}', yanust(f))
def yansac(y): s = Yol(y); sacak(s, [(0, 3.3, 1.2), (3.3, E4, .6)], 0, (-.02, .55), *SAC3); return s
yaz('dk_koseyansacak', yansac)

# ================ otoparkın öbür yanındaki balkonlu apartmanın cadde yüzü
ANT, BEY = '#4d5156', '#eeedea'
def balkonlu(y):
    s = Yol(y); kt = s.kt; R = random.Random(3301); s.bolge(0, E4, [(.75, 1.75), (1.75, 3.95), (4.55, 7.65)], BEY); s.kapi(.75, 1.75, '#1f2124', yat=(2.0,)); s.cam(1.75, 3.95, 2, '#1f2124', .2); s.cam(4.55, 7.65, 3, '#1f2124', .2)
    kt(0, .55, .03, 2.95, 0, .05, ANT, 'd.8', .01); kt(4.05, 4.45, .03, 2.7, 0, .12, BEY, 'd.85', .01); kt(-.02, E4 + .02, -1.6, .03, -.12, .06, '#8f9194', 'd.88', .01); merdiven(s, .75, 1.75, .3); return s
yaz('dk_balkonlu', balkonlu)
def balust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(3310 + f); G = BOS['balkonlu'][f - 1]; kt(0, .55, 0, U, 0, .05, ANT, 'd.8', .0)
        for i, (a, b, u, v) in enumerate(G): s.pvc(a, b, u, v, 2 if i == 0 else 3, BEY, R, ustcam=0, perde=.6, prf='#2b2d30')
        a, b, u, v = G[0]; kt(a - .12, b + .12, -.1, .04, 0, .16, ANT, 'd.8', .01); [s.cb((a - .08, h, .13), (b + .08, h, .13), .016, '#26282b', 'm.4', 6) for h in (.12, 1.0)]; [s.cb((x, .04, .13), (x, 1.0, .13), .009, '#26282b', 'm.4', 5) for x in np.linspace(a - .08, b + .08, 15 if y else 5)]
        # balkon: beyaz döşeme, koyu parapet, üstünde dumanlı cam korkuluk
        A0, B0, d = 3.75, E4 - .02, 1.3; kt(A0, B0, -.2, .16, 0, d, BEY, 'd.85', .01); kt(A0, B0, .16, .56, d - .1, d - .02, ANT, 'd.8', .008); [kt(x, x + .08, .16, .56, 0, d - .1, ANT, 'd.8', .008) for x in (A0, B0 - .08)]
        kt(A0 + .02, B0 - .02, .56, .94, d - .075, d - .055, '#3c4a55', 'd.12'); [kt(x, x + .02, .56, .94, .02, d - .08, '#3c4a55', 'd.12') for x in (A0 + .02, B0 - .04)]; s.cb((A0 + .03, .95, d - .065), (B0 - .03, .95, d - .065), .022, '#c9ccce', 'm.35', 6); [s.cb((x, .95, 0), (x, .95, d - .065), .022, '#c9ccce', 'm.35', 6) for x in (A0 + .03, B0 - .03)]
        if f == 2: s.saksi(4.2, .9, R, y=.16)
        if f == 3: s.klima(3.2, .5)
        return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_balkonluust{f}', balust(f))
def balsac(y): s = Yol(y); s.kt(3.7, E4 + .03, -.2, .02, -.05, 1.42, BEY, 'd.85', .012); s.kt(3.66, E4 + .06, .02, .1, -.05, 1.47, ANT, 'd.8', .01); return s
yaz('dk_balkonlusacak', balsac)

def cithedge(y):  # otoparkın arkasındaki budanmış çit bitkisi: 1 m'lik sarımsı yeşil parça
    s = Yol(y); R = random.Random(3401); G = ('#8c9a34', '#a3ab3c', '#6f8a2f', '#b4b548', '#5d7a2c', '#7f9334'); s.kt(-.5, .5, 0, 1.12, -.3, .3, '#3c4f22', 'd.95')
    for i in range(1000 if y else 230):
        k = R.random(); x = R.uniform(-.52, .52); g = (.05 if y else .1) * R.uniform(.7, 1.3)
        if k < .3: P, d = A(x, 1.13 + R.uniform(-.02, .07), R.uniform(-.32, .32)), A(R.uniform(-.5, .5), 1, R.uniform(-.5, .5))
        else: q = 1 if k < .68 else -1; P, d = A(x, R.uniform(.02, 1.14), q * (.31 + R.uniform(-.01, .06))), A(R.uniform(-.5, .5), R.uniform(.0, .8), q)
        d = birim(d); u = birim(np.cross(d, A(math.cos(i * 2.4), math.sin(i * 1.7), .3))); w = np.cross(d, u); s.o.ekle([P - u * g, P - w * g * .6, P + u * g, P + w * g * .6], [(0, 1, 2, 3)], renk(R.choice(G)) * R.uniform(.75, 1.25), 'd.85')
    return s
yaz('dk_citbitki', cithedge)
def cakil(y):  # toprağa dağılmış çakıllar, yarıçapı 1 m
    s = Yol(y); R = random.Random(3402); [s.o.kure((R.uniform(-1, 1), 0, R.uniform(-1, 1)), (e := R.uniform(.02, .055), e * .6, e * R.uniform(.7, 1.2)), renk(R.choice(('#a9a294', '#8d877b', '#c2bbac', '#77736a'))), 'd.9', 7 if y else 4, 4 if y else 3) for _ in range(26 if y else 12)]; return s
yaz('dk_cakil', cakil)
bitir()
