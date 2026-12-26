# Modelleme araçları. Bütün ölçüler oyunun eksenlerinde ve metredir: x yan, y yukarı, z ileri.
import bpy, numpy as np, math, os, random, subprocess
from mathutils import Vector
from mathutils.bvhtree import BVHTree

KOK = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
A = lambda *v: np.array(v, dtype=float)
def birim(v): return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)
def renk(h):
    if not isinstance(h, str): return np.asarray(h, float)
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return A(*[x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c])
def egri(p, n):  # noktalardan geçen yumuşak eğri (Catmull-Rom), n nokta
    p = np.array(p, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); o = []
    for t in np.linspace(0, len(p) - 1 - 1e-9, n):
        i = int(t); f = t - i; a, b, c, d = q[i:i + 4]
        o.append(.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3))
    return np.array(o)

class Orgu:
    """Köşe, yüz, köşe rengi ve malzeme biriktirir."""
    def __init__(s): s.v, s.f, s.c, s.m, s.n = [], [], [], [], 0
    def ekle(s, v, f, c, mat):
        v = np.asarray(v, float); c = renk(c) if isinstance(c, str) else np.asarray(c, float)
        s.v.append(v); s.c.append(np.broadcast_to(c, (len(v), 3)).copy())
        s.f += [tuple(int(i) + s.n for i in q) for q in f]; s.m += [mat] * len(f); s.n += len(v); return s
    def birles(s, o, M=None, kay=None):
        for v, c in zip(o.v, o.c):
            w = v @ np.asarray(M).T if M is not None else v
            s.v.append(w + (kay if kay is not None else 0)); s.c.append(c)
        ters = M is not None and np.linalg.det(M) < 0
        s.f += [tuple(i + s.n for i in (q[::-1] if ters else q)) for q in o.f]; s.m += o.m; s.n += o.n; return s

    def tup(s, p, r, c, mat, n=10, kapali=False, uc=True, yassi=None, yukari=None):
        """Yol boyunca boru. r: sayı ya da nokta başına dizi; yassi: (yukari yönünde, yanda) çarpan."""
        p = np.array(p, float); m = len(p); r = np.broadcast_to(np.asarray(r, float), (m,))
        t = birim(np.roll(p, -1, 0) - np.roll(p, 1, 0)) if kapali else birim(np.gradient(p, axis=0))
        u = A(*yukari) if yukari is not None else (A(0, 1, 0) if abs(t[0][1]) < .9 else A(0, 0, 1)); V = []
        for i in range(m):
            u = u - t[i] * (u @ t[i]) if yukari is None else A(*yukari) - t[i] * (A(*yukari) @ t[i]); u = birim(u); w = np.cross(t[i], u); a, b = yassi or (1, 1)
            for k in range(n): q = k / n * 2 * math.pi; V.append(p[i] + (u * math.cos(q) * a + w * math.sin(q) * b) * r[i])
        F = []
        for i in range(m if kapali else m - 1):
            j = (i + 1) % m
            for k in range(n): l = (k + 1) % n; F.append((i * n + k, i * n + l, j * n + l, j * n + k))
        if uc and not kapali: F += [tuple(range(n))[::-1], tuple(range((m - 1) * n, m * n))]
        return s.ekle(V, F, c, mat)
    def cubuk(s, a, b, r, c, mat, n=10, r1=None): return s.tup([a, b], [r, r if r1 is None else r1], c, mat, n)
    def torna(s, pr, c, mat, n=24, eksen='x', kay=(0, 0, 0), kapali=False):
        """pr: [(yarıçap, eksen boyunca yer)]; dışa bakan yüz için eksende artan sırada verilir."""
        V, F, m = [], [], len(pr)
        for k in range(n):
            q = k / n * 2 * math.pi; a, b = math.cos(q), math.sin(q)
            for r, h in pr: V.append({'x': (h, r * a, r * b), 'y': (r * b, h, r * a), 'z': (r * a, r * b, h)}[eksen])
        for k in range(n):
            l = (k + 1) % n
            for i in range(m if kapali else m - 1): j = (i + 1) % m; F.append((k * m + i, l * m + i, l * m + j, k * m + j))
        return s.ekle(np.array(V) + A(*kay), F, c, mat)
    def kutu(s, o, b, c, mat, r=.002, M=None, seg=1):
        """Kenarları yuvarlatılmış kutu. b: tam boyutlar, M: 3x3 dönüş."""
        h = A(*b) / 2; r = min(r, h.min() * .98); V, F = [], []
        if not r:  # sade kutu: 12 üçgen
            V = np.array([(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]) * h; V = V @ np.asarray(M).T if M is not None else V
            return s.ekle(V + A(*o), [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], c, mat)
        for e in range(3):
            i, j = (e + 1) % 3, (e + 2) % 3
            g = lambda q: np.unique(np.concatenate([-q + r * (1 - np.sin(np.linspace(0, math.pi / 2, seg + 1)))[::-1], q - r * (1 - np.sin(np.linspace(0, math.pi / 2, seg + 1)))]).round(7))
            gi, gj = g(h[i]), g(h[j])
            for y in (-1, 1):
                k0 = len(V)
                for a in gi:
                    for d in gj: p = np.zeros(3); p[e], p[i], p[j] = y * h[e], a, d; q = np.clip(p, -(h - r), h - r); V.append(q + r * birim(p - q))
                nj = len(gj)
                for a in range(len(gi) - 1):
                    for d in range(nj - 1): f = (k0 + a * nj + d, k0 + (a + 1) * nj + d, k0 + (a + 1) * nj + d + 1, k0 + a * nj + d + 1); F.append(f if y > 0 else f[::-1])
        V = np.array(V); V = V @ np.asarray(M).T if M is not None else V
        return s.ekle(V + A(*o), F, c, mat)
    def kure(s, o, r, c, mat, n=12, m=8, M=None):
        r = np.broadcast_to(np.asarray(r, float), (3,)); V = [(0, 1, 0)] + [(math.sin(j / m * math.pi) * math.sin(i / n * 2 * math.pi), math.cos(j / m * math.pi), math.sin(j / m * math.pi) * math.cos(i / n * 2 * math.pi)) for j in range(1, m) for i in range(n)] + [(0, -1, 0)]
        F = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
        for j in range(m - 2): F += [(1 + j * n + i, 1 + (j + 1) * n + i, 1 + (j + 1) * n + (i + 1) % n, 1 + j * n + (i + 1) % n) for i in range(n)]
        k = 1 + (m - 2) * n; F += [(k + i, len(V) - 1, k + (i + 1) % n) for i in range(n)]; V = np.array(V) * r
        return s.ekle((V @ np.asarray(M).T if M is not None else V) + A(*o), F, c, mat)
    def levha(s, p, x0, x1, c, mat):
        """(z,y) düzlemindeki dışbükey ya da yıldız biçimli çokgeni x boyunca kalınlaştırır."""
        p = np.array(p, float); n = len(p); al = sum(p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1] for i in range(n))
        if al > 0: p = p[::-1]
        V = [(x0, y, z) for z, y in p] + [(x1, y, z) for z, y in p]
        return s.ekle(V, [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], c, mat)

def don(eksen, a):
    k, s_ = math.cos(a), math.sin(a)
    return np.array({'x': [[1, 0, 0], [0, k, -s_], [0, s_, k]], 'y': [[k, 0, s_], [0, 1, 0], [-s_, 0, k]], 'z': [[k, -s_, 0], [s_, k, 0], [0, 0, 1]]}[eksen])
def yonelt(z, y=(0, 1, 0)):  # yerel z ekseni verilen yöne bakan dönüş
    z = birim(A(*z)); x = birim(np.cross(A(*y), z)); return np.array([x, np.cross(z, x), z]).T

# ---- organik biçimler: uzaklık alanı -> örgü
def yum(a, b, k):  # yumuşak birleşim
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def oyuk(a, b, k): return -yum(-a, b, k)  # a'dan b'yi yumuşakça çıkar
class Alan:
    def __init__(s, lo, hi, h):
        s.lo, s.h = A(*lo).astype(np.float32), h; s.n = np.ceil((A(*hi) - A(*lo)) / h).astype(int) + 1
        s.X, s.Y, s.Z = np.meshgrid(*[np.arange(s.n[i], dtype=np.float32) * h + s.lo[i] for i in range(3)], indexing='ij', sparse=True)
    def elips(s, o, r, M=None):
        x, y, z = s.X - o[0], s.Y - o[1], s.Z - o[2]
        if M is not None: M = np.asarray(M).T; x, y, z = [M[i][0] * x + M[i][1] * y + M[i][2] * z for i in range(3)]
        r = np.broadcast_to(np.asarray(r, float), (3,)); k = np.sqrt((x / r[0]) ** 2 + (y / r[1]) ** 2 + (z / r[2]) ** 2); k2 = np.sqrt((x / r[0] ** 2) ** 2 + (y / r[1] ** 2) ** 2 + (z / r[2] ** 2) ** 2)
        return (k * (k - 1) / (k2 + 1e-9)).astype(np.float32)
    def kon(s, a, b, r0, r1, yassi=None):
        """Ucu yuvarlak koni; yassi=(yön, çarpan): kesiti o yönde ezer."""
        a, b = A(*a), A(*b); d = b - a; L = d @ d; x, y, z = s.X - a[0], s.Y - a[1], s.Z - a[2]
        t = np.clip((x * d[0] + y * d[1] + z * d[2]) / L, 0, 1); x, y, z = x - t * d[0], y - t * d[1], z - t * d[2]
        q = x * x + y * y + z * z
        if yassi: u = birim(A(*yassi[0])); e = x * u[0] + y * u[1] + z * u[2]; q = q + e * e * (1 / yassi[1] ** 2 - 1)
        return (np.sqrt(q) - (r0 + (r1 - r0) * t)).astype(np.float32)
    def kutu(s, o, b, r, M=None):
        x, y, z = s.X - o[0], s.Y - o[1], s.Z - o[2]
        if M is not None: M = np.asarray(M).T; x, y, z = [M[i][0] * x + M[i][1] * y + M[i][2] * z for i in range(3)]
        x, y, z = np.abs(x) - (b[0] - r), np.abs(y) - (b[1] - r), np.abs(z) - (b[2] - r)
        return (np.sqrt(np.maximum(x, 0) ** 2 + np.maximum(y, 0) ** 2 + np.maximum(z, 0) ** 2) + np.minimum(np.maximum(x, np.maximum(y, z)), 0) - r).astype(np.float32)
    def duz(s, o, n): n = birim(A(*n)); return ((s.X - o[0]) * n[0] + (s.Y - o[1]) * n[1] + (s.Z - o[2]) * n[2]).astype(np.float32)
    def orgu(s, d, uyum=0.):
        import openvdb
        g = openvdb.FloatGrid(1.0); g.copyFromArray(np.broadcast_to(d, tuple(s.n)).astype(np.float32) / s.h, tolerance=0); p, t, q = g.convertToPolygons(0.0, uyum)
        return p * s.h + s.lo, [tuple(int(i) for i in f) for f in list(t) + list(q)]

def sadelestir(v, f, hedef, yumusat=0):
    """Örgüyü hedef üçgen sayısına indirir; dışa bakan yüzlerle döner."""
    me = bpy.data.meshes.new('g'); me.from_pydata([tuple(x) for x in v], [], f); ob = bpy.data.objects.new('g', me); bpy.context.scene.collection.objects.link(ob)
    if yumusat: m = ob.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = yumusat
    say = sum(len(q) - 2 for q in f)
    if hedef and say > hedef: m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = hedef / say; m.use_collapse_triangulate = True
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); V = np.array([x.co[:] for x in e.vertices]); F = [tuple(p.vertices) for p in e.polygons]; bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    hac = sum(np.dot(V[q[0]], np.cross(V[q[i]], V[q[i + 1]])) for q in F for i in range(1, len(q) - 1))
    return V, (F if hac > 0 else [q[::-1] for q in F])

# ---- sahneye ve dosyaya
def temiz():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def kemikli(ad, o, agirlik, mal, kemik, keskin=50):
    """agirlik: köşe x kemik; kemik: {ad: (baş, uç)}. Bütün kemikler 'kok' altındadır."""
    b = lambda p: (p[0], -p[2], p[1]); ob = nesne(ad, o, mal, keskin=keskin); a = bpy.data.objects.new(ad + '_iskelet', bpy.data.armatures.new(ad)); bpy.context.scene.collection.objects.link(a); bpy.context.view_layer.objects.active = a; bpy.ops.object.mode_set(mode='EDIT')
    for k, (x, y) in kemik.items(): e = a.data.edit_bones.new(k); e.head, e.tail = b(x), b(y); e.parent = None if k == 'kok' else a.data.edit_bones['kok']
    bpy.ops.object.mode_set(mode='OBJECT'); W = np.vstack(agirlik); W = W / W.sum(1, keepdims=True)
    for i, k in enumerate(kemik):
        g = ob.vertex_groups.new(name=k)
        for j in np.nonzero(W[:, i] > .004)[0]: g.add([int(j)], float(W[j, i]), 'REPLACE')
    ob.parent = a; m = ob.modifiers.new('iskelet', 'ARMATURE'); m.object = a; return ob, a
def malzeme(ad, puruz=.5, metal=0., rgb=(1, 1, 1), isik=None, cift=False):
    m = bpy.data.materials.new(ad); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Roughness'].default_value = puruz; b.inputs['Metallic'].default_value = metal; m.use_backface_culling = not cift
    v = m.node_tree.nodes.new('ShaderNodeVertexColor'); v.layer_name = 'Renk'; m.node_tree.links.new(v.outputs[0], b.inputs['Base Color'])
    if isik: b.inputs['Emission Color'].default_value = (*isik, 1); b.inputs['Emission Strength'].default_value = 1
    return m
def nesne(ad, o, mal, yer=(0, 0, 0), keskin=40):
    """Örgüyü Blender nesnesine çevirir; oyun (x,y,z) -> Blender (x,-z,y)."""
    v = np.vstack(o.v); me = bpy.data.meshes.new(ad); me.from_pydata([(p[0], -p[2], p[1]) for p in v], [], o.f)
    adlar = sorted(set(o.m)); [me.materials.append(mal[k]) for k in adlar]; me.polygons.foreach_set('material_index', [adlar.index(k) for k in o.m]); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if keskin: me.set_sharp_from_angle(angle=math.radians(keskin))
    a = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.hstack([np.vstack(o.c), np.ones((len(v), 1))]).astype(np.float32).ravel())
    ob = bpy.data.objects.new(ad, me); ob.location = (yer[0], -yer[2], yer[1]); bpy.context.scene.collection.objects.link(ob); return ob
def golgele(nesneler, uzak=.25, guc=.75, isin=28):
    """Köşelere kapalılık (köşe bucak karartması) işler."""
    bpy.context.view_layer.update(); V, F = [], []
    for o in nesneler: k = len(V); V += [o.matrix_world @ x.co for x in o.data.vertices]; F += [tuple(i + k for i in p.vertices) for p in o.data.polygons]
    agac = BVHTree.FromPolygons(V, F); r = random.Random(4); D = []
    while len(D) < isin:
        d = Vector([r.gauss(0, 1) for _ in range(3)])
        if d.length > .01: D.append(d.normalized())
    for o in nesneler:
        c = o.data.color_attributes['Renk'].data; R = o.matrix_world.to_3x3(); K = [((R @ x.normal).normalized(), o.matrix_world @ x.co) for x in o.data.vertices]  # önden okunur: renk yazınca normaller her seferinde baştan hesaplanıyor
        for i, (n, p) in enumerate(K):
            p = p + n * .0025; h = w = 0
            for d in D:
                k = d.dot(n); e = d if k > 0 else -d; k = abs(k); w += k; q = agac.ray_cast(p, e, uzak)
                if q[0] is not None: h += k * (1 - q[3] / uzak)
            s = 1 - guc * h / max(w, 1e-6); q = c[i].color; c[i].color = (q[0] * s, q[1] * s, q[2] * s, q[3])
def uzak(ob, oran):  # uzaktan bakış için sadeleştirilmiş eş (ad_u)
    k = ob.copy(); k.data = ob.data.copy(); k.name = ob.name + '_u'; bpy.context.scene.collection.objects.link(k); m = k.modifiers.new('sade', 'DECIMATE'); m.ratio = oran
    bpy.context.view_layer.objects.active = k; bpy.ops.object.modifier_move_to_index(modifier='sade', index=0); bpy.ops.object.modifier_apply(modifier='sade'); k.data.set_sharp_from_angle(angle=math.radians(60)); return k
# ---- eşya: tek ortak malzeme. Pürüz, metal ve kişiye özel boya köşe renginin saydamlığında saklanır (oyunda src/parca.ts okur)
def kod(m):
    """'d.8' yalıtkan, 'm.4' metal, 't.5' boyanabilir, 'u.3' boyanabilir metal; sayı pürüz"""
    return ('dmtu'.index(m[0]) + .04 + .92 * float(m[1:])) / 4
_ORTAK = []
def parca(ad, o, golge=.3, guc=.7, isin=24, keskin=38, yer=(0, 0, 0), zemin=False):
    if not _ORTAK or _ORTAK[0].name not in bpy.data.materials:
        m = malzeme('ortak', .6); b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); v = next(n for n in m.node_tree.nodes if n.type == 'VERTEX_COLOR'); m.node_tree.links.new(v.outputs[1], b.inputs['Alpha']); m.use_backface_culling = False; _ORTAK[:] = [m]
    k = np.zeros(o.n); [k.__setitem__(list(f), kod(m)) for f, m in zip(o.f, o.m)]; q = Orgu(); q.v, q.c, q.n, q.f, q.m = o.v, o.c, o.n, o.f, ['x'] * len(o.f)
    ob = nesne(ad, q, {'x': _ORTAK[0]}, yer, keskin); c = ob.data.color_attributes['Renk'].data
    for i, a in enumerate(k): e = c[i].color; c[i].color = (e[0], e[1], e[2], a)
    if golge:
        l = [ob]
        if zemin: me = bpy.data.meshes.new('z'); me.from_pydata([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [], [(0, 1, 2, 3)]); me.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); z = bpy.data.objects.new('z', me); z.location = ob.location; bpy.context.scene.collection.objects.link(z); l.append(z)
        golgele(l, golge, guc, isin)
        if zemin: bpy.data.objects.remove(z)
    return ob
def goruntu(yol, obs, goz, bak, **k):
    """Yalnızca verilen nesneleri çizer; saydamlık kodu görüntüde yok sayılır"""
    m = _ORTAK[0]; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); [m.node_tree.links.remove(l) for l in list(b.inputs['Alpha'].links)]; b.inputs['Alpha'].default_value = 1
    for o in bpy.context.scene.objects:
        if o.type == 'MESH' and o.name != 'Yer': o.hide_render = o not in obs
    resim(yol, goz, bak, **k); v = next(n for n in m.node_tree.nodes if n.type == 'VERTEX_COLOR'); m.node_tree.links.new(v.outputs[1], b.inputs['Alpha'])
def ucgen(obs): return sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in obs if o.type == 'MESH')
def disa(ad, obs, kucult=False, **k):
    k = {'export_texcoords': False, **k}
    for o in bpy.context.scene.objects: o.select_set(o in obs)
    y = os.path.join(KOK, 'public', 'model', ad + '.glb'); os.makedirs(os.path.dirname(y), exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=y, export_format='GLB', use_selection=True, export_yup=True, export_vertex_color='MATERIAL', export_animations=False, export_apply=False, **k); print('YAZILDI', ad, os.path.getsize(y) // 1024, 'KB', ucgen(obs), 'üçgen')
    if kucult: subprocess.run(['node', os.path.join(KOK, 'araclar', 'sikistir.mjs'), y], check=True)
def resim(yol, goz, bak, en=1100, boy=800, mercek=60):
    """Denetim görüntüsü (oyun eksenlerinde göz ve hedef)."""
    sc = bpy.context.scene; b = lambda p: Vector((p[0], -p[2], p[1]))
    if 'Kam' not in bpy.data.objects:
        k = bpy.data.objects.new('Kam', bpy.data.cameras.new('Kam')); sc.collection.objects.link(k); sc.camera = k; w = bpy.data.worlds.new('D'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.55, .66, .8, 1); bg.inputs[1].default_value = .7
        for ad, p, g, q in (('G', (-3, 5, 4), 420, 2.0), ('D', (4, 2.5, 2), 130, 3.0), ('A', (1, 3, -5), 260, 2.0)):
            l = bpy.data.lights.new(ad, 'AREA'); l.energy = g; l.size = q; o = bpy.data.objects.new(ad, l); o.location = b(p); o.rotation_euler = (b((0, .8, 0)) - o.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
        me = bpy.data.meshes.new('Yer'); me.from_pydata([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [], [(0, 1, 2, 3)]); y = bpy.data.objects.new('Yer', me); m = bpy.data.materials.new('Yer'); m.use_nodes = True; next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'].default_value = (.32, .33, .34, 1); me.materials.append(m); sc.collection.objects.link(y)
        for e in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
            try: sc.render.engine = e; break
            except TypeError: pass
        sc.eevee.taa_render_samples = 24; sc.view_settings.view_transform = 'AgX'
    k = bpy.data.objects['Kam']; k.location = b(goz); k.rotation_euler = (b(bak) - b(goz)).to_track_quat('-Z', 'Y').to_euler(); k.data.lens = mercek
    sc.render.resolution_x, sc.render.resolution_y = en, boy; sc.render.filepath = yol; bpy.ops.render.render(write_still=True)
