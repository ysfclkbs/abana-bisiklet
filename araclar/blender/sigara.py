# Oturunca içilen sigara ve çakmak. Sigara z boyunca uzanır, ağza gelen ucu başlangıçtadır; kâğıdı 1 m'lik değil gerçek boydadır, kısaldıkça oyunda z'de ölçeklenir.
# Kullanım: blender -b --factory-startup --python araclar/blender/sigara.py [-- --resim klasör]
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); obs = []; R = .0039

def filtre():  # mantar desenli ağızlık, 24 mm
    o = Orgu(); o.torna([(.0004, .0006), (R * .8, 0), (R, .0008), (R, .0232), (R * .99, .024)], '#c8914f', 'd.7', 20, 'z'); o.torna([(0, .0005), (R * .82, .0004)], '#e9e2d2', 'd.9', 20, 'z')
    r = random.Random(4)
    for _ in range(46):
        a, z = r.random() * 2 * math.pi, .0015 + r.random() * .02; o.kure((math.cos(a) * R * .97, math.sin(a) * R * .97, z), (.00035, .00035, .0007), '#9d6428', 'd.7', 5, 3)
    o.torna([(R * 1.012, .0226), (R * 1.012, .0231)], '#b48a2e', 'm.3', 20, 'z'); return o
def kagit():  # 58 mm; oyunda z'de kısalır
    o = Orgu(); n = 14; o.torna([(R * (1 + .006 * math.sin(i * 2.1)), .058 * i / (n - 1)) for i in range(n)], '#f3f1ea', 'd.85', 20, 'z'); return o
def kul():  # kül: korun önünde, ucu düzensiz
    o = Orgu(); o.torna([(R * .97, 0), (R * .93, .002), (R * .96, .0042), (R * .8, .0066), (R * .5, .0078), (.0002, .0083)], '#8d8a86', 'd.95', 14, 'z'); r = random.Random(7)
    for _ in range(22): a, z = r.random() * 6.283, r.random() * .0062; o.kure((math.cos(a) * R * .86, math.sin(a) * R * .86, z), .0007 + r.random() * .0006, r.choice(['#6d6a67', '#a9a6a1', '#4b4846']), 'd.95', 5, 4)
    return o
def kor():  # yanan halka
    o = Orgu(); o.torna([(R * 1.0, -.0012), (R * 1.03, 0), (R * .98, .0012)], '#ffffff', 'd.9', 20, 'z'); return o
def cakmak():  # tek kullanımlık, saydam kırmızı gövde; başlangıç alevin çıktığı yer
    o = Orgu(); o.kutu((0, -.043, 0), (.0225, .058, .0105), '#b01a24', 'd.18', .0045, seg=3); o.kutu((0, -.0735, 0), (.0218, .004, .0098), '#8e131c', 'd.3', .0015)
    o.kutu((.0, -.0075, 0), (.0205, .0135, .0098), '#c9ccd0', 'm.25', .002, seg=2); o.kutu((-.0072, -.0005, 0), (.0062, .004, .0088), '#1d1d1f', 'd.5', .001)
    o.torna([(.0002, -.0032), (.0042, -.0032), (.0042, .0032), (.0002, .0032)], '#6f7276', 'm.45', 22, 'z', (-.0012, .0008, 0))
    for i in range(22): a = i / 22 * 6.283; o.kutu((-.0012 + math.cos(a) * .0043, .0008 + math.sin(a) * .0043, 0), (.0006, .0006, .0062), '#55585c', 'm.5', .0001)
    o.cubuk((.0062, -.002, 0), (.0062, .0012, 0), .0013, '#8c8f94', 'm.3', 10); return o
for ad, f in (('sig_filtre', filtre), ('sig_kagit', kagit), ('sig_kul', kul), ('sig_kor', kor), ('cakmak', cakmak)): obs.append(parca(ad, f(), 0))
print({o.name: ucgen([o]) for o in obs}); disa('sigara', obs, True)
if '--resim' in sys.argv:
    from mathutils import Matrix
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}; k = 20
    def kur(ad, p): o = g[ad]; o.matrix_world = Matrix(np.vstack([np.c_[np.eye(3) * k, np.array([p[0], -p[2], p[1]]) * k], [0, 0, 0, 1]]))
    kur('sig_filtre', (0, 0, -.04)); kur('sig_kagit', (0, 0, -.016)); kur('sig_kor', (0, 0, .042)); kur('sig_kul', (0, 0, .0425)); kur('cakmak', (.035, .035, 0))
    goruntu(f'{d}/sigara.png', list(g.values()), (2.6, 1.6, 2.2), (.35, .05, 0))
