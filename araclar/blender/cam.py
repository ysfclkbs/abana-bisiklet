# Simge fıstık çamı (gövdesi, dalları, bulut gibi kümelenen iğne taç, dibindeki defne çalısı ve sarmaşık) ile sarmaşık sarmış ağaç: public/model/cam.glb
#   blender -b --factory-startup --python araclar/blender/cam.py
# Sahibinin fotoğraflarına göre. Örgüler: cam_yaprak, cam_dal, sarma_yaprak, sarma_dal ve sade eşleri (_u). Yaprak uv'si agac.py'nin ortak küme dokusuna düşer (satır 0 geniş yaprak, 1 çam).
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); V3 = lambda *a: np.array(a, float); bir = lambda v: v / (np.linalg.norm(v) + 1e-9); obs = []; MAT = malzeme('mat', .9)

def ara(P, u):  # çizgi üstünde 0-1 yeri
    t = u * (len(P) - 1); i = min(int(t), len(P) - 2); return P[i] + (P[i + 1] - P[i]) * (t - i)
def boru(D, kenar, ub):  # dallar: (noktalar, yarıçaplar, düzey); uv.x çevre, uv.y uzunluk (metre / ub)
    V, N, UV, F = [], [], [], []
    for P, r, duz in D:
        n = kenar[min(duz, len(kenar) - 1)]
        if not n: continue
        k0 = len(V); s = 0; m = len(P); tek = max(1, round(r[0] * 2 * math.pi / ub)); u = None
        for i in range(m):
            d = bir(P[min(i + 1, m - 1)] - P[max(i - 1, 0)]); u = bir(np.cross(d, V3(0, 0, 1) if abs(d[2]) < .9 else V3(1, 0, 0))) if u is None else bir(u - d * (u @ d)); w = np.cross(d, u); s += np.linalg.norm(P[i] - P[i - 1]) if i else 0
            for j in range(n + 1):
                a = j / n * 2 * math.pi; q = u * math.cos(a) + w * math.sin(a); rr = r[i] * (1 + (.09 * math.sin(a * 5 + i) + .07 * math.sin(a * 3 - i * .7) if duz == 0 and n > 7 else 0)) * (1.5 + .22 * math.sin(a * 4) if duz == 0 and i == 0 else 1)
                V.append(P[i] + q * rr); N.append(q); UV.append((j / n * tek, s / ub))
        for i in range(m - 1):
            for j in range(n): a = k0 + i * (n + 1) + j; F.append((a, a + 1, a + n + 2, a + n + 1))
    return np.array(V), np.array(N), np.array(UV), F, None
class Yaprak:
    """Küme kartları: sapı içeride, ucu dışa bakan, ortadan bükük dörtgenler"""
    def __init__(s): s.V, s.N, s.UV, s.C, s.F = [], [], [], [], []
    def kart(s, q, y, b, tur, R, bukuk, nor, renk_):
        y = bir(y); yan = bir(np.cross(y, bir(R.normal(0, 1, 3) + V3(0, .8, 0)))); on = np.cross(yan, y); c = R.integers(2); a0 = q - y * b * .3; k0 = len(s.V); f = 1 if R.random() < .5 else -1; A_, B_ = ((0, .5, 1), (-1, 0, 1)) if bukuk else ((0, 1), (-1, 1))
        for t in A_:
            for e in B_:
                p = a0 + y * b * t + yan * b * .5 * e + on * b * (.17 * (1 - abs(e)) + .1 * math.sin(t * math.pi)) * bukuk; n = nor(p); s.V.append(p); s.N.append(bir(n + on * .22 * np.sign(on @ n))); s.C.append(renk_(p)); s.UV.append(((c + .5 + f * e * .495) / 2, (tur + .005 + t * .99) / 4))
        m = len(B_); s.F += [(k0 + i * m + j, k0 + i * m + j + 1, k0 + i * m + j + m + 1, k0 + i * m + j + m) for i in range(len(A_) - 1) for j in range(m - 1)]
    def son(s): return np.array(s.V), np.array(s.N), np.array(s.UV), s.F, np.array(s.C)
def koy(ad, V, N, UV, F, C):
    me = bpy.data.meshes.new(ad); b = lambda a: [(p[0], -p[2], p[1]) for p in a]; me.from_pydata(b(V), [], F); me.materials.append(MAT); me.polygons.foreach_set('use_smooth', [True] * len(F)); l = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', l)
    uv = me.uv_layers.new(name='UV'); uv.data.foreach_set('uv', UV[l].astype(np.float32).ravel()); a = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); C = np.ones((len(V), 3)) if C is None else np.clip(C, 0, 1); a.data.foreach_set('color', np.column_stack([C, np.ones(len(V))]).astype(np.float32).ravel()); me.normals_split_custom_set_from_vertices(b(N))
    ob = bpy.data.objects.new(ad, me); bpy.context.scene.collection.objects.link(ob); obs.append(ob)
def yum01(a, b, x): t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)

# ================ fıstık çamı. x, z oyunun yönündedir: +z cadde, -x ev
def fistik():
    R = np.random.default_rng(71); D = []; govde = egri([(0, -.7, 0), (.06, .6, .02), (.2, 2.4, .12), (.42, 4.6, .3), (.46, 6.3, .5), (.3, 7.6, .62)], 11); D.append((govde, np.interp(np.linspace(0, 1, 11), (0, .12, .6, 1), (.56, .5, .4, .33)), 0))
    M, AX = V3(.1, 12.4, .7), V3(6.7, 3.9, 7.1); P = []  # ped: (merkez, yarıçaplar)
    for _ in range(6000):
        d = R.normal(0, 1, 3); d = bir(d); k = R.uniform(.72, .9); p = M + d * AX * k
        if d[1] < -.5 or p[1] < 10: continue
        if p[1] > 15: p[1] = 15 + (p[1] - 15) * .4  # tepesi yayvan
        if all(np.linalg.norm((p - q[0]) * V3(1, 1.5, 1)) > 1.75 for q in P): r = R.uniform(1.15, 1.7); P.append((p, V3(r, r * R.uniform(.62, .78), r)))
    for _ in range(4000):  # evin arka köşesine sarkan alçak küme
        d = bir(R.normal(0, 1, 3)); p = V3(.7, 8.1, -5.5) + d * V3(2.0, 2.2, 1.9) * R.uniform(.5, .95)
        if all(np.linalg.norm(p - q[0]) > 1.35 for q in P): r = R.uniform(.95, 1.3); P.append((p, V3(r, r * .75, r)))
    for p, r in (((-.8, 9.3, 5.4), 1.25), ((.5, 8.6, 6.1), 1.0), ((-1.9, 8.5, 4.7), .95), ((2.6, 9.9, 3.9), 1.15), ((-3.4, 9.7, -3.6), 1.2)): P.append((V3(*p), V3(r, r * .7, r)))
    kol = []
    for a, (u, uc) in enumerate(((.8, (-3.6, 11.4, 4.2)), (.9, (3.2, 11.8, 3.6)), (.86, (-3.8, 11.6, -2.4)), (1., (3.5, 11.6, -2.6)), (1., (.2, 14.2, .8)), (.76, (.7, 8.3, -4.6)), (.72, (-.4, 8.9, 4.4)), (.95, (.4, 12.4, -4.6)), (.97, (-.2, 12.2, 5.4)))):
        a0, b = ara(govde, u), V3(*uc); d = b - a0; o = a0 + d * .45 + V3(0, -.1 * np.linalg.norm(d) if a != 5 else .5, 0) + R.normal(0, .25, 3); q = egri([a0, a0 + d * .2 + V3(0, .1, 0) + R.normal(0, .12, 3), o, a0 + d * .75 + R.normal(0, .25, 3), b], 9); r = .27 if a not in (5, 6) else .15; D.append((q, np.linspace(r, r * .38, 9), 1)); kol.append(q)
    for p, ax in P:  # her kümeye en yakın koldan bir dal
        en = min(((np.linalg.norm(q[i] - p) + .7 * max(0, q[i][1] - p[1]), k, i) for k, q in enumerate(kol) for i in range(3, 9)), key=lambda t: t[0]); a = kol[en[1]][en[2]]; e = p - V3(0, ax[1] * .45, 0); d = e - a; m = a + d * .55 + V3(0, -.12 * np.linalg.norm(d), 0) + R.normal(0, .18, 3); q = egri([a, m, e], 6); D.append((q, np.linspace(.04 + .016 * np.linalg.norm(d), .025, 6), 2))
        for _ in range(5): y = bir(R.normal(0, 1, 3) * V3(1, .3, 1) + V3(0, .5, 0)); b = ara(q, R.uniform(.6, 1)); D.append((np.array([b, b + y * ax[0] * .4 + V3(0, .05, 0), b + y * ax[0] * .75]), np.array([.022, .014, .007]), 3))
    for _ in range(12): b = ara(govde, R.uniform(.45, .85)); f = R.uniform(0, 6.28); D.append((np.array([b, b + V3(math.cos(f), R.uniform(-.2, .3), math.sin(f)) * R.uniform(.5, 1.1)]), np.array([.045, .015]), 2))  # kuru dal kalıntıları
    def tac(bukuk, say, boy):
        T_ = Yaprak(); R = np.random.default_rng(72)
        for p, ax in P:
            for _ in range(round(say * (ax[0] / 1.45) ** 2)):
                d = bir(R.normal(0, 1, 3)); d[1] = d[1] if d[1] > -.45 else -d[1]; q = p + d * ax * R.uniform(.45, .95); y = bir(d * V3(1, .7, 1) + V3(0, .45, 0) + R.normal(0, .35, 3)); ton = R.uniform(.86, 1.12)
                nor = lambda v: bir(bir((v - p) / ax) * .75 + bir((v - M) / AX) * .55 + V3(0, .3, 0))
                def rk(v): h = (v - p)[1] / ax[1]; g = .46 + .54 * yum01(-.75, .55, h); g *= .74 + .26 * yum01(9.5, 13.5, v[1]) if p[2] > -4 or p[1] > 11 else 1; return V3(.8 + .2 * g, .84 + .08 * g, .62) * g * ton
                T_.kart(q, y, boy * R.uniform(.85, 1.2), 1, R, bukuk, nor, rk)
        # dibindeki koyu defne çalısı ve gövdeye tırmanan sarmaşık
        for p, r, h, n in ((( -1.5, .9, -1.3), 1.35, 1.1, 44), ((-1.3, 2.4, -1.5), 1.2, 1.1, 40), ((-1.1, 3.7, -1.3), .9, .95, 30), ((-.9, 4.7, -1.1), .5, .7, 14), ((-2.2, .7, .6), 1.0, .8, 26), ((.9, .6, -1.9), .9, .7, 22)):
            p = V3(*p); ax = V3(r, h, r)
            for _ in range(max(4, round(n * say / 46))): d = bir(R.normal(0, 1, 3)); q = p + d * ax * R.uniform(.5, .95); t = R.uniform(.8, 1.15); T_.kart(q, bir(d + V3(0, .3, 0) + R.normal(0, .3, 3)), boy * .62 * R.uniform(.8, 1.2), 0, R, bukuk, lambda v: bir((v - p) / ax + V3(0, .25, 0)), lambda v: V3(.44, .52, .42) * t * (.5 + .5 * yum01(-.9, .6, (v - p)[1] / h)))
        for _ in range(round(1.6 * say)): u = R.uniform(.08, .62) ** 1.2; b = ara(govde, u); f = R.uniform(0, 6.28); d = V3(math.cos(f), .1, math.sin(f)); T_.kart(b + d * .42, bir(d + V3(0, .6, 0) + R.normal(0, .3, 3)), boy * .4, 0, R, bukuk, lambda v: d, lambda v: V3(.62, .74, .5) * (.7 + .3 * R.random()))
        return T_.son()
    koy('cam_yaprak', *tac(True, 52, 1.35)); koy('cam_dal', *boru(D, (16, 9, 5, 3), .8)); koy('cam_yaprak_u', *tac(False, 15, 2.3)); koy('cam_dal_u', *boru([(p[::2] if len(p) > 6 else p, r[::2] if len(r) > 6 else r, d) for p, r, d in D], (7, 5, 3, 0), .8)); print('CAM ped', len(P), 'en yüksek', max(p[1] + a[1] for p, a in P))
fistik()

# ================ sarmaşığın bütünüyle sardığı ağaç: yaprak sütunları, tepede çıplak dallar
def sarma():
    R = np.random.default_rng(81); D, P = [], []
    for (x, z), H, e in (((0, 0), 7.4, (.5, .3)), ((.5, .7), 6.2, (1.6, 1.2)), ((-.4, -.3), 5.6, (-1.3, -.7))):
        g = egri([(x, -.4, z), (x + e[0] * .3, H * .35, z + e[1] * .2), (x + e[0] * .8, H * .7, z + e[1] * .8), (x + e[0], H, z + e[1])], 8); D.append((g, np.linspace(.17, .05, 8), 0))
        for u in np.linspace(.12, .86, 7): r = .95 - .45 * u + R.uniform(-.12, .15); P.append((ara(g, u) + R.normal(0, .15, 3), V3(r, .85, r)))
        for i in range(8):
            b = ara(g, R.uniform(.62, 1)); f = R.uniform(0, 6.28); d = bir(V3(math.cos(f) * .7, 1, math.sin(f) * .7)); L = R.uniform(1.2, 2.6); q = egri([b, b + d * L * .5 + R.normal(0, .15, 3), b + d * L + R.normal(0, .3, 3)], 5); D.append((q, np.linspace(.035, .008, 5), 1))
            for _ in range(5): c = ara(q, R.uniform(.3, 1)); y = bir(d + R.normal(0, .6, 3)); D.append((np.array([c, c + y * R.uniform(.4, .9)]), np.array([.011, .004]), 2))
    def yap(bukuk, say, boy):
        T_ = Yaprak(); R = np.random.default_rng(82)
        for p, ax in P:
            for _ in range(say): d = bir(R.normal(0, 1, 3) * V3(1, .7, 1)); q = p + d * ax * R.uniform(.55, .95); t = R.uniform(.82, 1.15); T_.kart(q, bir(d + V3(0, .1, 0) + R.normal(0, .4, 3)), boy * R.uniform(.8, 1.2), 0, R, bukuk, lambda v: bir((v - p) / ax * V3(1, .5, 1) + V3(0, .2, 0)), lambda v: V3(.5, .6, .4) * t * (.62 + .38 * yum01(-.9, .5, (v - p)[1] / ax[1])))
        return T_.son()
    koy('sarma_yaprak', *yap(True, 46, .52)); koy('sarma_dal', *boru(D, (7, 4, 3), .5)); koy('sarma_yaprak_u', *yap(False, 15, .88)); koy('sarma_dal_u', *boru(D, (4, 3, 0), .5))
sarma()
print({o.name: ucgen([o]) for o in obs}); disa('cam', obs, True, export_texcoords=True, export_normals=True)
