# Meydan güvercini: public/model/guvercin.glb. Parçalar oyunda (src/guvercin.ts) birbirine göre döner.
#   blender -b --factory-startup --python araclar/blender/guvercin.py [-- --resim <klasör>]
# Metre, y yukarı, z ileri. gyer/guc: bacak üstü (0,.088,0) eksenli gövde; gbas: boyun dibi eksenli; gkanat0/1_s: omuz ve bilek eksenli (s: 0 sol x>0, 1 sağ); gayak: kalça eksenli
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
from mathutils import Matrix
temiz(); obs = []; pi = math.pi; GRI, KOYU, AK = renk('#8d959f'), renk('#33373d'), renk('#d5d8da')
def kar(a, b, t): t = np.clip(t, 0, 1)[:, None]; return a * (1 - t) + b * t
def tuy(V, s=.06): return 1 + s * np.sin(V[:, 2] * 260 + 5 * np.sin(V[:, 0] * 90 + V[:, 1] * 70)) * np.cos(V[:, 1] * 230)
def govde(kanatli, hedef, h):
    a = Alan((-.09, -.09, -.25), (.09, .1, .13), h); d = a.elips((0, .008, .01), (.052, .054, .098), don('x', -.22)); d = yum(d, a.elips((0, .02, .058), (.041, .045, .05)), .02); d = yum(d, a.elips((0, .012, -.075), (.034, .03, .07), don('x', -.05)), .02)
    kuy = np.maximum(a.kutu((0, .0, -.165), (.026 if kanatli else .045, .0045, .06), .004, don('x', -.1)), -9); d = yum(d, kuy, .012); d = yum(d, a.elips((0, .05, .07), (.027, .03, .028)), .015)
    for s in (-1, 1): d = yum(d, a.elips((s * .022, -.045, .0), (.014, .024, .018)), .012)
    if kanatli:
        for s in (-1, 1): k = a.elips((s * .045, .018, -.022), (.014, .04, .088), don('y', s * .1) @ don('x', -.12)); k = yum(k, a.elips((s * .021, .014, -.125), (.008, .015, .075), don('y', s * .17) @ don('x', -.04)), .012); d = yum(d, k, .004)
    V, F = a.orgu(d); V, F = sadelestir(V, F, hedef, 1); C = np.tile(GRI, (len(V), 1)); z, x, y = V[:, 2], np.abs(V[:, 0]), V[:, 1]
    C = kar(C, renk('#6f7783'), (z - .05) * 18); C = kar(C, renk('#66506f'), np.clip((y - .035) * 60, 0, 1) * np.clip((z - .04) * 60, 0, 1) * .8); C = kar(C, renk('#a4abb3'), (-.01 - y) * 25); C = kar(C, AK * 1.0, 1 - np.abs(z + .085) * 45 if not kanatli else np.clip((.018 - x) * 90, 0, 1) * np.clip(1 - np.abs(z + .07) * 30, 0, 1)); C = kar(C, KOYU, (-.192 - z) * 90)
    if kanatli:
        yan = np.clip((x - .034) * 130, 0, 1) * np.clip((y + .02) * 60, 0, 1); C = kar(C, renk('#a9b0b8'), yan * .8)
        for z0 in (-.048, -.082): C = kar(C, KOYU, yan * np.clip(2.0 - np.abs(z + (y - .02) * .55 - z0) * 230, 0, 1))
        C = kar(C, KOYU, np.clip((-.115 - z) * 60, 0, 1) * np.clip((x - .01) * 200, 0, 1) * np.clip((y + .012) * 100, 0, 1))
    return V, F, np.clip(C, 0, 1) * tuy(V)[:, None]
def bas(hedef, h):  # boyun dibi (0,0,0); dik durur, gaga z+ yönünde
    a = Alan((-.05, -.05, -.05), (.05, .125, .09), h); d = a.kon((0, -.018, -.004), (0, .062, .012), .032, .017); d = yum(d, a.elips((0, .078, .02), (.0185, .02, .0245)), .012); V, F = a.orgu(d); V, F = sadelestir(V, F, hedef, 1); C = np.tile(renk('#5f6873'), (len(V), 1)); y = V[:, 1]
    yes, mor = renk('#2f6f5c'), renk('#6b4a78'); ir = kar(np.tile(mor, (len(V), 1)), yes, (y - .012) * 40 + .4 * np.sin(V[:, 0] * 120)); C = kar(C, ir, np.clip((.058 - y) * 60, 0, 1) * np.clip((y + .03) * 50, 0, 1)); C = kar(C, renk('#6f7783'), (-.012 - y) * 90)
    return V, F, C
def basla(y):
    o = Orgu(); V, F, C = bas(900 if y else 120, .0022 if y else .005); o.ekle(V, F, C, 't.45'); k = 10 if y else 5; o.tup([(0, .077, .04), (0, .0755, .052), (0, .071, .066)], [.0052, .0038, .001], '#2c2a2b', 'd.4', k - 2 if y else 4)
    o.kure((0, .0805, .044), (.0052, .0032, .005), '#e6e2dc', 'd.7', k - 2 if y else 4, 5 if y else 3)
    for s in (-1, 1): o.kure((s * .0155, .083, .0265), .0042, '#d9571c', 'd.15', k, 6 if y else 3); o.kure((s * .0176, .083, .027), .0026, '#0c0a0a', 'd.08', k - 2, 5 if y else 3)
    return o
def telek(o, p, uc, w, c, kal=.0012, m=5):  # tek tüy: orta damarı kalkık ince yaprak
    p, uc = A(*p), A(*uc); t = np.linspace(0, 1, m); L = uc - p; s = birim(np.cross(L, A(0, 1, 0))); g = np.interp(t, [0, .12, .75, .93, 1], [.35, .8, 1, .7, .05]) * w; V = []
    for ti, gi in zip(t, g): q = p + L * ti; V += [q - s * gi, q + A(0, kal * 2, 0), q + s * gi]
    F = [f for i in range(m - 1) for f in ((3 * i, 3 * i + 1, 3 * i + 4, 3 * i + 3), (3 * i + 1, 3 * i + 2, 3 * i + 5, 3 * i + 4))]; n = np.cross(V[1] - V[0], V[3] - V[0]); F = F if n[1] > 0 else [f[::-1] for f in F]; o.ekle(V, F, c, 't.8')
def kanat0(s, y):  # omuzdan bileğe 11,5 cm
    o = Orgu(); n = 9 if y else 3; R = random.Random(2); q = []
    for i in range(n): u = (i + .5) / n; telek(o, (s * .112 * u, .003, -.005), (s * (.112 * u + .012), -.002, -.125 - .01 * u), .0115 if y else .03, kar(np.tile(GRI * 1.1, (5 if y else 3, 1)).repeat(3, 0), KOYU, np.repeat(np.linspace(0, 1, 5 if y else 3), 3) * 9 - 7.4), m=5 if y else 3)
    if y: [telek(o, (s * .112 * (i + .5) / 7, .0065, .006), (s * (.112 * (i + .5) / 7 + .008), .003, -.072), .012, np.repeat([GRI * 1.15] * 3 + [KOYU, GRI], 3, 0)) for i in range(7)]
    o.tup(egri([(0, 0, .012), (s * .05, .004, .026), (s * .115, .003, .022)], 7 if y else 3), np.linspace(.014, .009, 7 if y else 3), GRI * 1.1, 't.8', 8 if y else 4, yassi=(1, .55)); return o
def kanat1(s, y):  # bilekten uca 19 cm: açılan el telekleri
    o = Orgu(); n = 10 if y else 4
    for i in range(n): u = i / (n - 1); a = .12 + u * 1.25; L = .125 + .068 * math.sin(u * pi * .5 + .15); p = (s * .055 * u, .002 - u * .0004 * i, .008 - .008 * (1 - u)); c = kar(np.tile(GRI, (5 if y else 3, 1)).repeat(3, 0), KOYU, np.repeat(np.linspace(0, 1, 5 if y else 3), 3) * 2.6 - .7); telek(o, p, (p[0] + s * math.sin(a) * L, p[1] - .002, p[2] - math.cos(a) * L), .0095 if y else .022, c, m=5 if y else 3)
    o.tup([(0, .003, .02), (s * .035, .003, .02), (s * .075, .002, .006)], [.009, .007, .003], GRI * 1.1, 't.8', 7 if y else 4, yassi=(1, .55)); return o
def ayak(y):
    o = Orgu(); c = '#b5483a'; k = 6 if y else 3; o.tup([(0, .012, 0), (0, -.02, -.004), (0, -.064, .002)], [.007, .0045, .0035], c, 'd.55', k)
    for a in ((-.55, 0, .55, pi) if y else (0, .7, -.7)): d = A(math.sin(a), 0, math.cos(a)); L = .017 if a == pi else .028; o.tup([(0, -.063, .002), A(0, -.0655, .002) + d * L * .6, A(0, -.068, .002) + d * L], [.0036, .003, .0012], c, 'd.55', k - 1 if y else 3)
    return o
for ek, y in (('', True), ('_u', False)):
    for ad, k in (('gyer', True), ('guc', False)):
        o = Orgu(); V, F, C = govde(k, (4200 if k else 1700) if y else 240, .003 if y else .008); o.ekle(V, F, C, 't.7')
        if not k:
            n = 9 if y else 3
            for i in range(n): u = (i + .5) / n * 2 - 1; a = u * .42; telek(o, (u * .018, -.001, -.13), (u * .018 + math.sin(a) * .1, -.004, -.13 - math.cos(a) * .1), .011 if y else .03, kar(np.tile(GRI, (5 if y else 3, 1)).repeat(3, 0), KOYU, np.repeat(np.linspace(0, 1, 5 if y else 3), 3) * 6 - 4.4), m=5 if y else 3)
        obs.append(parca(ad + ek, o, .1))
    obs.append(parca('gbas' + ek, basla(y), .08)); obs.append(parca('gayak' + ek, ayak(y), .1))
    for i, s in enumerate((1, -1)): obs.append(parca(f'gkanat0_{i}' + ek, kanat0(s, y), 0)); obs.append(parca(f'gkanat1_{i}' + ek, kanat1(s, y), 0))
print({o.name: ucgen([o]) for o in obs}); disa('guvercin', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}; k = 10  # görüntü için on kat büyütülür
    def kur(ad, p, M=np.eye(3)): o = g[ad]; B = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]]); m = B @ M @ B.T * k; o.matrix_world = Matrix(np.vstack([np.c_[m, B @ A(*p) * k], [0, 0, 0, 1]])); return o
    kur('gyer', (0, .088, 0)); kur('gbas', (0, .088 + .058, .075)); kur('gayak', (.022, .069, 0)); goruntu(f'{d}/g1.png', [g[n] for n in ('gyer', 'gbas', 'gayak')], (2.8, 2, 3.4), (0, 1, -.2)); goruntu(f'{d}/g2.png', [g[n] for n in ('gyer', 'gbas', 'gayak')], (4, 2.4, -2), (0, 1, -.2))
    kur('guc', (0, .15, 0)); kur('gbas', (0, .15 + .045, .085), don('x', .75)); l = ['guc', 'gbas']
    for i, s in enumerate((1, -1)): kur(f'gkanat0_{i}', (s * .035, .185, .035), don('z', s * .3)); q = A(s * .035, .185, .035) + don('z', s * .3) @ A(s * .115, 0, 0); kur(f'gkanat1_{i}', q, don('z', s * .1)); l += [f'gkanat0_{i}', f'gkanat1_{i}']
    goruntu(f'{d}/g3.png', [g[n] for n in l], (3.5, 4.5, 5), (0, 1.8, 0)); goruntu(f'{d}/g4.png', [g[n] for n in l], (-2, 4.5, -5.5), (0, 1.8, 0))
