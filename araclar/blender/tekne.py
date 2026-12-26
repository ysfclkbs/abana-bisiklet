# Balıkçı teknesi ve sahildeki eski tekne: public/model/tekne.glb
#   blender -b --factory-startup --python araclar/blender/tekne.py [-- --resim <klasör>]
# Trafik araçları oto.py dosyasındadır.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
import ortak, bmesh
temiz(); obs = []; pi = math.pi; b3 = lambda p: (p[0], -p[2], p[1])
CAM, SIYAH, BOYA, KROM, FAR, STOP, SERIT = ('#10181d', 'd.04'), ('#17191b', 'd.7'), ('#ffffff', 't.24'), ('#c9cdd0', 'm.15'), ('#a4aeb4', 'd.05'), ('#a3141a', 'd.12'), ('#0a0b0c', 'd.9')

def birlestir(ad, ob, o, golge=.35, isin=20, keskin=32, tabanz=True):
    """Gövde ağını ve Orgu parçalarını tek ağda toplar; renk yüz köşesine yazılır ki yumuşak yüzeyde keskin boya sınırı olsun"""
    if ob:
        me = ob.data; ad_ = [m.name for m in me.materials]; V = [tuple(v.co) for v in me.vertices]; F = [tuple(p.vertices) for p in me.polygons]; C = [ad_[p.material_index].split('|') for p in me.polygons]; C = [(renk(c), kod(m)) for c, m in C]; bpy.data.objects.remove(ob)
    else: V, F, C = [], [], []
    k = len(V); ov = np.vstack(o.v); oc = np.vstack(o.c); V += [b3(p) for p in ov]; nF = len(F); F += [tuple(i + k for i in f) for f in o.f]; me = bpy.data.meshes.new(ad); me.from_pydata(V, [], F); me.polygons.foreach_set('use_smooth', [True] * len(F)); me.set_sharp_from_angle(angle=math.radians(keskin))
    if not ortak._ORTAK: tmp = Orgu().kutu((0, 0, 0), (1, 1, 1), '#ffffff', 'd.5', 0); bpy.data.objects.remove(parca('tmp', tmp, 0))
    me.materials.append(ortak._ORTAK[0]); a = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.ones(len(V) * 4, np.float32)); n = bpy.data.objects.new(ad, me); bpy.context.scene.collection.objects.link(n)
    l = [n]
    if tabanz: z = bpy.data.meshes.new('z'); z.from_pydata([(-5, -5, 0), (5, -5, 0), (5, 5, 0), (-5, 5, 0)], [], [(0, 1, 2, 3)]); z.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); zo = bpy.data.objects.new('z', z); bpy.context.scene.collection.objects.link(zo); l.append(zo)
    if golge: golgele(l, golge, .7, isin)
    if tabanz: bpy.data.objects.remove(zo)
    s = np.array([x.color[0] for x in a.data]); me.color_attributes.remove(me.color_attributes['Renk']); a = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'CORNER'); out = []
    for i, f in enumerate(F):
        for v in f: c, kd = C[i] if i < nF else (oc[v - k], kod(o.m[i - nF])); g = s[v]; g = 1 - (1 - g) * (.45 if kd > .5 else 1); out.append((c[0] * g, c[1] * g, c[2] * g, kd))
    a.data.foreach_set('color', np.array(out, np.float32).ravel()); obs.append(n); return n
# ---------------- tekneler
def tekne_kabuk(o, y, L, W, ns, m, sh, ka, bor, ic, ic_y, kal=.05, kirik=0):
    """Ahşap tekne: z=-L/2 kıç aynası, z=+L/2 baş bodoslama. sh(t) küpeşte, ka(t) omurga yüksekliği; bor: (alt, su kesimi, üst) renk kodları"""
    R = random.Random(9); en = lambda t: W * (min(1, (1 - t) * 2.15) ** .62) * (.8 + .2 * min(1, t * 3.2)) if t < 1 else 0
    T = np.linspace(0, 1, ns); bas = lambda t, h: max(0, t - .7) / .3 * h * .34; J = np.linspace(0, 1, m); kes = lambda t: [(max(en(t) * (1 - (1 - q) ** 2.3) ** .8 * (1 if q else 0), .035 if t < 1 else .035), ka(t) + (sh(t) - ka(t)) * q ** 1.45) for q in J]
    dis = [[(x, h, -L / 2 + L * t + bas(t, h - ka(t))) for x, h in kes(t)] for t in T]; ici = [[(max(x - kal, .01), max(h, ic_y - .06), z - (.06 if t == 1 else 0)) for x, h, z in s] for s, t in zip(dis, T)]
    ton = {(j, i): 1 - R.random() * (.2 if kirik else .05) for j in range(m) for i in range(12)}
    for s in (-1, 1):
        for j in range(3, m - 1):  # tahta aralıkları
            if y: o.tup([(s * (d[j][0] + .001), d[j][1], d[j][2]) for d in dis[:-1]], .006, '#4c463c', 'd.9', 4, uc=False)
        for i in range(ns - 1):
            for j in range(m - 1):
                f = [dis[i][j], dis[i + 1][j], dis[i + 1][j + 1], dis[i][j + 1]]; f = [(s * a, b, c) for a, b, c in f]; q = J[j + 1]; r = bor[2] if q > .9 else bor[1] if q > .62 else bor[0]; c = renk(r[0]) * ton[(j, (i + j * 3) // 6)]; o.ekle(f, [(0, 1, 2, 3) if s > 0 else (3, 2, 1, 0)], c, r[1])
                if q > .45: g = [ici[i][j], ici[i + 1][j], ici[i + 1][j + 1], ici[i][j + 1]]; g = [(s * a, b, c) for a, b, c in g]; o.ekle(g, [(3, 2, 1, 0) if s > 0 else (0, 1, 2, 3)], renk(ic) * R.uniform(.88, 1.05), 'd.8')
        V = [(s * (x + dx), h + dy, z) for (x, h, z) in [d[-1] for d in dis] for dx, dy in ((.035, -.03), (.035, .035), (-kal - .02, .035), (-kal - .02, -.03))]; F = [(i * 4 + a, (i + 1) * 4 + a, (i + 1) * 4 + (a + 1) % 4, i * 4 + (a + 1) % 4) for i in range(ns - 1) for a in range(4)]; o.ekle(V, F if s > 0 else [f[::-1] for f in F], bor[3][0], bor[3][1])
    # kıç aynası, omurga ve bodoslama
    k = dis[0]; V = [(x, h, z) for x, h, z in k] + [(-x, h, z) for x, h, z in k[::-1]]; o.ekle(V, [tuple(range(len(V)))[::-1]], renk(bor[1][0]) * .97, bor[1][1]); o.ekle([(x, h, z + .05) for x, h, z in V], [tuple(range(len(V)))], ic, 'd.8'); o.kutu((0, k[-1][1], k[0][2] + .02), (k[-1][0] * 2 + .06, .07, .1), bor[3][0], bor[3][1], .012 if y else 0)
    om = [(0, d[0][1] - .03, d[0][2]) for d in dis] + [(0, h - .02, z + .02) for x, h, z in dis[-1][1:]] + [(0, dis[-1][-1][1] + .16, dis[-1][-1][2] + .06)]; o.tup(np.array(om), .05, bor[3][0], bor[3][1], 6 if y else 4, yassi=(1.1, .7), yukari=(0, .7, .7)); return dis, sh, en
def tekne(y):
    o = Orgu(); ns, m = (19, 9) if y else (8, 5); L = 5.9; bey = ('#f0eee6', 'd.4'); D, sh, en = tekne_kabuk(o, y, L, 1.06, ns, m, lambda t: .72 + .5 * t * t + .1 * (1 - t), lambda t: -.42 + .52 * t ** 5, (('#ffffff', 't.45'), bey, ('#ffffff', 't.4'), ('#7a4a28', 'd.5')), '#c9d3d0', .4)
    zt = lambda z: (z + L / 2) / L; ge = lambda z: max(.05, en(zt(z)) - .07)
    # güverte tahtaları
    zs = np.linspace(-2.85, 2.35, 27 if y else 6)
    for i in range(len(zs) - 1): z0, z1 = zs[i], zs[i + 1]; a, b = ge(z0) * .97, ge(z1) * .97; o.ekle([(-a, .42, z0), (a, .42, z0), (b, .42, z1), (-b, .42, z1)], [(3, 2, 1, 0)], renk('#a97c4f') * (1 - .12 * (i % 3) / 2), 'd.7')
    # kamara
    o.kutu((0, .93, -.72), (1.14, 1.02, 1.3), bey[0], 'd.4', .05 if y else 0, seg=2 if y else 1); o.kutu((0, 1.49, -.68), (1.38, .075, 1.62), '#2f6f98', 'd.45', .035 if y else 0, seg=2 if y else 1)
    o.kutu((0, 1.17, -.075), (.96, .38, .03), *CAM, .01 if y else 0); [o.kutu((s * .572, 1.17, -.72), (.02, .36, .92), *CAM, .008 if y else 0) for s in (-1, 1)]
    if y:
        o.kutu((0, 1.17, -.066), (.035, .4, .035), *bey, .006); [o.kutu((s * .58, 1.17, z), (.022, .38, .035), *bey, .005) for s in (-1, 1) for z in (-.98, -.46)]; o.kutu((.1, .86, -1.375), (.5, .86, .03), '#6d4527', 'd.55', .01)
        o.tup(egri([(0, 1.5, -.4), (0, 2.6, -.42), (0, 3.6, -.45)], 4), [.045, .04, .034, .022], '#d9cfb8', 'd.6', 8); o.cubuk((0, 2.0, -.42), (0, 2.72, 1.3), .024, '#d9cfb8', 'd.6', 7); o.cubuk((0, 3.45, -.45), (0, 1.38, 2.72), .006, '#33363a', 'm.5', 4); o.cubuk((0, 3.45, -.45), (0, .95, -2.8), .006, '#33363a', 'm.5', 4); o.kutu((0, 3.62, -.45), (.08, .09, .08), '#e8e6de', 'd.3', .02)
        [o.torna([(.13, -.045), (.175, -.03), (.2, 0), (.175, .03), (.13, .045), (.115, 0), (.13, -.045)], '#e8632c' if q else '#f3f1ea', 'd.5', 18, 'x', (.6, .94, -.3)) for q in (1,)]
        # ağ yığını, ırgat, kasalar, usturmaça lastikleri
        g = Orgu(); g.kure((0, 0, 0), (.42, .22, .36), '#3f7f63', 'd.95', 18, 10); V = g.v[0]; V *= (1 + .07 * np.sin(V[:, [0]] * 31 + V[:, [2]] * 23) * np.cos(V[:, [1]] * 29))
        o.birles(g, kay=A(-.12, .52, 1.2)); [o.kure((-.12 + .4 * math.cos(a), .6 + .05 * math.sin(a * 3), 1.2 + .33 * math.sin(a)), .045, '#e8b23a' if k % 2 else '#e8632c', 'd.5', 8, 6) for k, a in enumerate(np.linspace(0, 5.6, 9))]
        o.cubuk((-.34, .62, 1.95), (.34, .62, 1.95), .07, '#7d868a', 'm.5', 12); [o.kutu((s * .36, .55, 1.95), (.05, .3, .16), '#5d666a', 'm.5', .01) for s in (-1, 1)]
        for x, z, c in ((.42, -1.95, '#2f6fb0'), (-.1, -2.0, '#c9c4b6')): o.kutu((x, .52, z), (.46, .18, .32), c, 'd.55', .015); o.kutu((x, .612, z), (.41, .01, .27), '#8fa3a8', 'd.4', 0)
        for s in (-1, 1):
            for z in (-1.7, -.2, 1.1): t = zt(z); o.torna([(.09, -.04), (.14, -.045), (.165, 0), (.14, .045), (.09, .04)], '#1b1c1e', 'd.9', 14, 'x', (s * (en(t) + .05), sh(t) - .28, z)); o.cubuk((s * (en(t) + .05), sh(t) - .12, z), (s * (en(t) - .02), sh(t) + .03, z), .008, '#d8cfb4', 'd.9', 4)
        o.kutu((0, -.1, -3.02), (.045, .75, .3), '#ffffff', 't.5', .012); o.cubuk((0, .28, -3.05), (0, .98, -2.98), .025, '#7a4a28', 'd.6', 8)
        for k in range(3): a = k * 2 * pi / 3; o.kutu((.1 * math.cos(a), -.32 + .1 * math.sin(a), -2.9), (.17, .07, .02), '#b98c3e', 'm.3', .008, don('z', a) @ don('x', .5))
    else: o.cubuk((0, 1.5, -.42), (0, 3.6, -.45), .035, '#d9cfb8', 'd.6', 4); o.kutu((-.1, .56, 1.2), (.75, .25, .6), '#3f7f63', 'd.95', 0)
    return o
for y in (True, False): birlestir('tekne' + ('' if y else '_u'), None, tekne(y), .35, 18 if y else 8, 40, tabanz=False)
def eski(y):  # beton kaidede, payandalı, içi kumlu eski kayık (2005 fotoğrafındaki gibi)
    o = Orgu(); ns, m = (19, 10) if y else (8, 5); L = 5.4; tekne_kabuk(o, y, L, .98, ns, m, lambda t: .74 + .52 * (t - .45) ** 2 * (2.1 if t > .45 else 1.1), lambda t: -.36 + .5 * t ** 5 + .1 * (1 - t) ** 4, (('#ffffff', 't.75'), ('#ddd9cc', 'd.75'), ('#ffffff', 't.7'), ('#8d8272', 'd.85')), '#a99b86', .3, .05, 1)
    o.v = [v + A(0, 1.05, 0) for v in o.v]
    # içindeki kum
    V, F = [(0, 1.62, -.1)], []; n = 20 if y else 8
    for i in range(n): a = i / n * 2 * pi; r = 1.95 if math.sin(a) < 0 else 2.0; t = (math.sin(a) * r + L / 2) / L; V.append((math.cos(a) * .8 * (1 - max(0, t - .62) * 1.1), 1.47, math.sin(a) * r)); F.append((0, 1 + (i + 1) % n, 1 + i))
    o.ekle(V, F, '#a08f74', 'd.97'); o.kutu((0, .16, 0), (2.5, .62, 5.6), '#b5aea0', 'd.95', .04 if y else 0); o.kutu((0, .58, 0), (.16, .24, 4.4), '#6b5a45', 'd.9', .02 if y else 0)
    for s in (-1, 1):
        for z in (-1.5, .1, 1.35): o.cubuk((s * 1.0, .46, z), (s * .72, 1.24, z * .97), .045, '#6e5d48', 'd.9', 7 if y else 4)
    return o
for y in (True, False): birlestir('eskitekne' + ('' if y else '_u'), None, eski(y), .4, 18 if y else 8, 40, tabanz=False)
print({o.name: ucgen([o]) for o in obs}); disa('tekne', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}
    goruntu(d + '/a5.png', [g['tekne']], (5.5, 3.2, 5.2), (0, .9, 0), en=1400, boy=900, mercek=50); goruntu(d + '/a6.png', [g['eskitekne']], (5.0, 2.6, 4.8), (0, .9, 0), en=1400, boy=900, mercek=50)
