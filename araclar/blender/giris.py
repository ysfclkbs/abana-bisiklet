# İlçe girişindeki taksi alanının ve köşe kaldırımının eşyaları; sahibinin fotoğraflarına göre: public/model/giris.glb
#   blender -b --factory-startup --python araclar/blender/giris.py [-- --resim <klasör> [--yalniz g1,g2]]
# Telefon numarası, işletme ve kişi adı yoktur; yazılar src/giris.ts içindedir.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
RESIM = (('g1', ['dk_duvarlamba'], (.8, .8, 1.4), (0, .1, .1)), ('g2', ['dk_beton'], (1.8, 1.4, 2.6), (0, .5, 0)), ('g3', ['dk_yigin'], (1.6, 1.4, 3.4), (.4, .4, 0)), ('g4', ['dk_dikduba'], (.8, .9, 1.6), (0, .4, 0)), ('g5', ['dk_sarmasik'], (1.6, 1.6, 2.4), (0, .2, 0)))
yaz, bitir = dosya('giris', RESIM)
def duvarlamba(y):  # duvarın üstüne vidalı, paslanmış aydınlatma; ışığı öne bakar
    s = Yol(y); c = '#5a4034'; s.kt(-.09, .09, 0, .03, -.09, .09, '#6b6e70', 'm.6'); s.cb((0, .02, 0), (0, .2, .1), .02, c, 'm.6', 7); o = Orgu(); o.kutu((0, 0, 0), (.36, .14, .26), c, 'd.75', .02); o.kutu((0, -.075, .0), (.3, .01, .2), '#d9d6c8', 'd.2'); y and [o.kutu((x, .085, 0), (.012, .04, .24), '#4a342a', 'd.8') for x in (-.12, -.04, .04, .12)]; s.o.birles(o, don('x', -.45), A(0, .26, .2)); return s
yaz('dk_duvarlamba', duvarlamba)
def beton(y):  # büyük yuvarlak beton saksı ve budanmış çalı
    s = Yol(y); R = random.Random(31); n = 22 if y else 9; s.o.torna([(.0, 0), (.42, 0), (.5, .08), (.58, .5), (.62, .52), (.62, .6), (.52, .6), (.5, .5), (.0, .5)], '#a9a296', 'd.9', n, 'y'); G = ('#2f5530', '#3f6b34', '#4d7a3a', '#274a28', '#5f8a45')
    s.o.kure((0, .8, 0), .4, '#1f3a20', 'd.95', 10 if y else 6, 7 if y else 4)
    for i in range(430 if y else 60):
        a, b = R.uniform(0, 6.283), R.uniform(-.35, 1.4); r = R.uniform(.38, .5); g = (.042 if y else .1) * R.uniform(.8, 1.3); d = A(math.cos(b) * math.cos(a), math.sin(b), math.cos(b) * math.sin(a)); P = A(0, .8, 0) + d * r; u = birim(np.cross(d, A(.3, 1, .2))); w = np.cross(d, u); s.o.ekle([P - u * g, P - w * g * .7 + d * .02, P + u * g, P + w * g * .7 + d * .03], [(0, 1, 2, 3)], renk(R.choice(G)) * R.uniform(.8, 1.25), 'd.8')
    return s
yaz('dk_beton', beton)
def yigin(y):  # duvara dayalı katlanmış beyaz sandalyeler ve eski lastikler
    s = Yol(y); R = random.Random(37)
    for i in range(7):
        x = -1.1 + .34 * i; e = R.uniform(-.06, .06)
        for k in (0, .3): s.cb((x + k * .8, .01, .38), (x + k * .8 + e, .92, .06), .016, '#e4e3de', 'd.45', 6)
        s.o.ekle([(x, .5, .24), (x + .26, .5, .24), (x + .26 + e, .9, .08), (x + e, .9, .08)], [(0, 1, 2, 3)], '#efeeea', 'd.5'); s.o.ekle([(x + .02, .1, .37), (x + .24, .1, .37), (x + .24, .46, .26), (x + .02, .46, .26)], [(0, 1, 2, 3)], '#dddcd6', 'd.5')
    for x, h, z in ((1.75, .1, .5), (1.75, .3, .52), (2.4, .1, .45)): s.o.torna([(.18 + .1 * math.cos(q) + .1, .095 * math.sin(q)) for q in np.linspace(0, 6.283, 9 if y else 5)[:-1]][::-1], '#202124', 'd.92', 20 if y else 9, 'y', (x, h, z), True)
    return s
yaz('dk_yigin', yigin)
def dikduba(y):  # kırmızı beyaz esnek yol dubası
    s = Yol(y); n = 14 if y else 6; s.o.torna([(.0, 0), (.12, 0), (.12, .025), (.05, .05), (.0, .05)], '#2b2c2e', 'd.8', n, 'y'); [s.o.torna([(.045, h), (.045, h + .15)], c, 'd.5', n, 'y') for h, c in ((.04, '#d8362a'), (.19, '#f2f1ec'), (.34, '#d8362a'), (.49, '#f2f1ec'), (.64, '#d8362a'))]; s.o.torna([(.045, .79), (.03, .82), (.0, .825)], '#d8362a', 'd.5', n, 'y'); return s
yaz('dk_dikduba', dikduba)
def sarmasik(y):  # yamaçtaki sarmaşık ve böğürtlen öbeği: basık, içi koyu yaprak yığını; yarıçapı 1
    s = Yol(y); R = random.Random(41); G = ('#3f6a34', '#4c7c3a', '#5f9146', '#365c30', '#749a50', '#7c8a4a'); m = 14 if y else 7
    V = [(0, .3, 0)] + [(math.cos(6.283 * i / m) * q * R.uniform(.85, 1.1), h * R.uniform(.7, 1.1), math.sin(6.283 * i / m) * q) for q, h in ((.5, .25), (.95, -.12)) for i in range(m)]; s.o.ekle(V, [(0, 1 + (i + 1) % m, 1 + i) for i in range(m)] + [(1 + i, 1 + (i + 1) % m, 1 + m + (i + 1) % m, 1 + m + i) for i in range(m)], '#2f4c28', 'd.95')
    for i in range(430 if y else 120):
        a, r = R.uniform(0, 6.283), math.sqrt(R.random()); h = .34 * (1 - r * r) - .06 + R.uniform(0, .16); g = (.058 if y else .105) * R.uniform(.7, 1.3); P = A(math.cos(a) * r, h, math.sin(a) * r); d = birim(A(math.cos(a) * r * .8 + R.uniform(-.5, .5), 1, math.sin(a) * r * .8 + R.uniform(-.5, .5))); u = birim(np.cross(d, A(math.cos(a * 3), .1, math.sin(a * 3)))); w = np.cross(d, u); s.o.ekle([P - u * g, P - w * g * .6, P + u * g, P + w * g * .6], [(0, 1, 2, 3)], renk(R.choice(G)) * R.uniform(.75, 1.3), 'd.85')
    return s
yaz('dk_sarmasik', sarmasik)
bitir()
