# Trafik ve park araçları (markasız otomobil, hafif ticari), balıkçı teknesi ve sahildeki eski tekne: public/model/araba.glb
#   blender -b --factory-startup --python araclar/blender/araba.py [-- --resim <klasör>]
# Gövde, kesitlerden kurulan kapalı bir ızgaradır; bir kat yumuşatılır, çamurluk ağızları oyulur. Boya oyunda araca göre değişir ('t' kodu).
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
import ortak, bmesh
temiz(); obs = []; pi = math.pi; b3 = lambda p: (p[0], -p[2], p[1])
CAM, SIYAH, BOYA, KROM, FAR, STOP, SERIT = ('#10181d', 'd.04'), ('#17191b', 'd.7'), ('#ffffff', 't.24'), ('#c9cdd0', 'm.15'), ('#a4aeb4', 'd.05'), ('#a3141a', 'd.12'), ('#0a0b0c', 'd.9')

def govde(ad, K, yakin, cam, on, arka, teker, R=.355):
    """K: [(z, [11 nokta (x,y)])] arkadan öne; yüz boyası: cam(i,j) yan ızgara, on/arka(satır, sütun oranı, y) uçlar"""
    nz = len(K); P, F, M, UC = [], [], [], {}
    def nok(p): P.append(p); return len(P) - 1
    sol = [[nok((x, y, z)) for x, y in k] for z, k in K]; sag = [[(sol[i][j] if K[i][1][j][0] < 1e-6 else nok((-K[i][1][j][0], K[i][1][j][1], K[i][0]))) for j in range(11)] for i in range(nz)]
    def yuz(f, m): F.append(f); M.append(m)
    for i in range(nz - 1):
        for j in range(10):
            m = cam(i, j); a, b, c, d = sol[i][j], sol[i][j + 1], sol[i + 1][j + 1], sol[i + 1][j]; yuz((a, d, c, b), m); a, b, c, d = sag[i][j], sag[i][j + 1], sag[i + 1][j + 1], sag[i + 1][j]; yuz((a, b, c, d), m)
        yuz((sol[i][0], sag[i][0], sag[i + 1][0], sol[i + 1][0]), SIYAH)
    for uc, (i, piv, bom, boya) in enumerate(((0, arka[0], arka[1], arka[2]), (nz - 1, on[0], on[1], on[2]))):
        yon = 1 if uc else -1; ust = [sol[i][j] for j in range(piv, 11)] + [sag[i][j] for j in range(9, piv - 1, -1)]; X = K[i][1][piv][0]; cs = [P[v][0] / X for v in ust]; n = len(cs); sira = []
        for r in range(0, piv):
            xr, yr = K[i][1][r]; sat = [sol[i][r]] + [nok((xr * c, yr, K[i][0] + yon * bom(yr) * (1 - abs(c) ** 2.6))) for c in cs[1:-1]] + [sag[i][r]]; sira.append(sat)
        sira.append(ust)
        for k, v in enumerate(ust[1:-1]): c = cs[k + 1]; P[v] = (P[v][0], P[v][1], K[i][0] + yon * bom(P[v][1]) * (1 - abs(c) ** 2.6))
        for r in range(piv):
            for c in range(n - 1): f = (sira[r][c], sira[r][c + 1], sira[r + 1][c + 1], sira[r + 1][c]); yuz(f if not uc else f[::-1], boya(r, (cs[c] + cs[c + 1]) / 2))
        yuz(tuple(sira[0]) if uc else tuple(sira[0])[::-1], SIYAH)
    # yönleri düzelt, kıvrım çizgilerini sertleştir
    me = bpy.data.meshes.new(ad); mal = sorted(set(M)); me.from_pydata([b3(p) for p in P], [], F); [me.materials.append(bpy.data.materials.get('%s|%s' % m) or bpy.data.materials.new('%s|%s' % m)) for m in mal]; me.polygons.foreach_set('material_index', [mal.index(m) for m in M]); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    kr = bm.edges.layers.float.new('crease_edge')
    for e in bm.edges:
        l = [mal[f.material_index] for f in e.link_faces]
        if len(l) == 2 and l[0] != l[1]: e[kr] = 1.
        elif len(l) == 2 and e.calc_face_angle(0) > .75: e[kr] = .6
    bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new(ad, me); bpy.context.scene.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob
    if yakin: s = ob.modifiers.new('s', 'SUBSURF'); s.levels = 1; bpy.ops.object.modifier_apply(modifier='s')
    kes = Orgu(); [kes.torna([(0, x0), (R, x0), (R, x1), (0, x1)], *SIYAH, 26 if yakin else 10, 'x', (0, .31, z)) for z in teker for x0, x1 in ((.55, 1.2), (-1.2, -.55))]; km = bpy.data.meshes.new('k'); km.from_pydata([b3(p) for p in np.vstack(kes.v)], [], kes.f); km.materials.append(bpy.data.materials.get('%s|%s' % SIYAH)); ko = bpy.data.objects.new('k', km); bpy.context.scene.collection.objects.link(ko); bk = bmesh.new(); bk.from_mesh(km); bmesh.ops.recalc_face_normals(bk, faces=bk.faces); bk.to_mesh(km); bk.free()
    q = ob.modifiers.new('o', 'BOOLEAN'); q.operation = 'DIFFERENCE'; q.object = ko; q.solver = 'EXACT'; q.material_mode = 'TRANSFER'; bpy.ops.object.modifier_apply(modifier='o'); bpy.data.objects.remove(ko); return ob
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
def kesit(w, yb, yk, gw, cat, yo=0, daral=1):  # yan duvar, cam altı (yk), tavan; gw: cam üstü yarı genişliği
    return [(w * .84, .2 + yo), (w * .955, .235 + yo), (w * .99, .4 + yo * .6), (w, .6), (w * .985, yb), (w * .945, yk), (w * .915, yk + .018), (gw + .012, cat - .075), (gw - .035, cat - .008), (gw * .55, cat + .022), (0, cat + .03)]
def kaput(w, yb, ust, yo=0):  # camsız kesit: kaput ya da bagaj
    return [(w * .84, .2 + yo), (w * .955, .235 + yo), (w * .99, .4 + yo * .6), (w, .58), (w * .985, yb), (w * .93, ust - .02), (w * .82, ust), (w * .66, ust + .006), (w * .5, ust + .012), (w * .27, ust + .02), (0, ust + .024)]
def teker(o, x, z, yakin, R=.31, w=.2, jant='#b4b8bb'):
    s = 1 if x > 0 else -1; q = Orgu(); n = 26 if yakin else 10
    q.torna([(R * .62, -w / 2), (R * .9, -w / 2), (R * .985, -w * .36), (R, -w * .2), (R, w * .2), (R * .985, w * .36), (R * .9, w / 2), (R * .68, w / 2), (R * .64, w * .34)] if yakin else [(0, -w / 2), (R, -w / 2), (R, w / 2), (R * .66, w / 2), (0, w * .4)], '#141516', 'd.9', n, 'x')
    if yakin:
        q.torna([(R * .67, w * .49), (R * .655, w * .36), (R * .6, w * .12), (0, w * .1)], '#2a2c2e', 'm.6', 20, 'x'); q.torna([(R * .645, w * .3), (R * .68, w * .42), (R * .675, w * .5), (R * .63, w * .46)], jant, 'm.3', 26, 'x')
        for k in range(5): a = k * 2 * pi / 5; u = A(0, math.cos(a), math.sin(a)); [q.tup([A(w * .4, 0, 0) + u * .03, A(w * .43, 0, 0) + u * R * .36 + v * .012, A(w * .38, 0, 0) + u * R * .64 + v * .034], [.02, .015, .012], jant, 'm.3', 6) for v in (np.cross(u, A(1, 0, 0)), -np.cross(u, A(1, 0, 0)))]
        q.torna([(.052, w * .38), (.05, w * .47), (.02, w * .5), (0, w * .5)], jant, 'm.3', 14, 'x')
    else: q.torna([(R * .62, w * .5), (0, w * .52)], '#8f9497', 'm.4', n, 'x')
    o.birles(q, np.diag([s, 1, 1]) if s < 0 else None, A(x, R, z)); return o
def ekler(o, yakin, on, ark, w, belt, ayna_z, kol, far_y, plakaY, sil=None):
    for s in (-1, 1):
        if yakin:
            o.kutu((s * (w + .085), belt + .1, ayna_z), (.15, .115, .085), BOYA[0], 't.24', .035, seg=2); o.kutu((s * (w + .088), belt + .1, ayna_z - .043), (.125, .09, .008), *CAM, .003); o.kutu((s * (w - .0), belt + .05, ayna_z + .005), (.09, .035, .05), *SIYAH, .01)
            for z in kol: o.kutu((s * (w * 1.0 + .012), belt - .1, z), (.02, .026, .15), BOYA[0], 't.24', .009); o.kutu((s * (w * .985 + .008), belt - .103, z), (.012, .045, .1), *SIYAH, .004)
        else: o.kutu((s * (w + .08), belt + .1, ayna_z), (.15, .11, .08), BOYA[0], 't.24', 0)
    for z, yon, y in ((on, 1, plakaY[0]), (ark, -1, plakaY[1])):
        o.kutu((0, y, z + yon * .008), (.53, .125, .014), '#1b1d1f', 'd.5', .003 if yakin else 0); o.kutu((0, y, z + yon * .016), (.51, .107, .01), '#f2f2ee', 'd.35', 0)
        if yakin: o.kutu((-.234 * yon, y, z + yon * .0185), (.04, .107, .008), '#1c3f9c', 'd.35', 0); [o.kutu((-.18 * yon + (.03 + k * .052 + (.03 if k > 1 else 0) + (.03 if k > 3 else 0)) * yon, y, z + yon * .0185), (.03, .066, .008), '#1a1a1a', 'd.4', 0) for k in range(7)]
def bitir(ad, ob, parc, yakin): birlestir(ad, ob, parc, isin=20 if yakin else 10)

# ---------------- otomobil: 4 kapı, kısa bagaj; ~4,2 m
def otomobil(ad, y, tekerli=True):
    W = .85; K = [(-2.06, kaput(.76, .72, .93, .1)), (-1.98, kaput(.81, .76, .965, .06)), (-1.78, kaput(.838, .79, .99, .02)), (-1.62, kaput(.845, .8, 1.0)), (-1.2, kesit(W, .81, .93, .58, 1.34)), (-1.03, kesit(W, .81, .925, .625, 1.42)), (-1.018, kesit(W, .81, .925, .626, 1.422)), (-.33, kesit(W, .805, .915, .645, 1.458)), (-.318, kesit(W, .805, .915, .645, 1.459)), (-.24, kesit(W, .805, .913, .645, 1.46)), (.18, kesit(W, .8, .905, .63, 1.448)), (.36, kesit(W, .8, .902, .615, 1.42)), (.86, kaput(.852, .79, .925)), (.872, kaput(.852, .79, .922)), (1.05, kaput(.85, .785, .905)), (1.45, kaput(.838, .765, .865)), (1.75, kaput(.812, .735, .81)), (1.92, kaput(.76, .69, .745, .02)), (2.0, kaput(.7, .665, .7, .06))]
    ek = {5, 7, 12}  # kapı aralıkları
    def cam(i, j):
        if i in ek and 1 <= j <= (5 if i != 12 else 4): return SERIT
        if j == 0: return SIYAH
        if j == 1 and 4 <= i: return SIYAH if j == 0 else BOYA
        if j == 5 and 4 <= i <= 11: return SERIT
        if j == 6 and 4 <= i <= 10 and i != 8: return CAM
        if j == 6 and i == 8: return SERIT
        if i == 11 and j >= 8 or i == 3 and j >= 8: return CAM
        if i == 11 and j == 6: return CAM
        return BOYA
    on = lambda r, c: SIYAH if r == 0 else (SIYAH if r == 1 and abs(c) < .7 else FAR if r == 3 and abs(c) > .55 else SIYAH if r == 3 and abs(c) < .56 else BOYA)
    ar = lambda r, c: SIYAH if r == 0 else (STOP if r == 3 and abs(c) > .52 or r == 4 and abs(c) > .74 else BOYA)
    T = (1.27, -1.26); ob = govde(ad, K, y, cam, (5, lambda h: .13, on), (5, lambda h: .075, ar), T); o = Orgu()
    if tekerli: [teker(o, s * .745, z, y) for s in (-1, 1) for z in T]
    ekler(o, y, 2.125, -2.13, W, .905, .62, (.02, -.98 + .2), .6, (.44, .62))
    if y:
        o.kutu((0, .6, 2.115), (.62, .012, .03), *KROM, .005); o.kutu((0, .565, 2.12), (.5, .01, .03), *KROM, .004); o.torna([(.05, 0), (.05, .012), (.03, .016), (0, .016)], *KROM, 16, 'z', (0, .665, 2.118))
        for s in (-1, 1): o.kure((s * .55, .33, 2.02), (.055, .045, .03), *FAR, 12, 8); o.tup(egri([(s * .1 - .12, .945, .84), (s * .1 + .12, .96, .79), (s * .1 + .42, .985, .74)], 5), .008, *SIYAH, 5)
        o.kutu((0, 1.468, -.95), (.03, .055, .12), *SIYAH, .012); o.cubuk((.42, .24, -2.1), (.42, .245, -2.2), .025, *KROM, 10)
    bitir(ad, ob, o, y)
otomobil('otomobil', True); otomobil('otomobil_u', False); otomobil('otomobil_govde', True, False); otomobil('otomobil_govde_u', False, True)
# ---------------- hafif ticari: yüksek tavan, sürgülü yan kapı, arkası düz
def ticari(ad, y):
    W = .875; K = [(-2.1, kesit(.84, .84, .985, .7, 1.8, .08)), (-2.05, kesit(.865, .84, .985, .74, 1.83, .04)), (-1.9, kesit(W, .84, .98, .755, 1.845)), (-1.2, kesit(W, .84, .975, .765, 1.86)), (-.96, kesit(W, .84, .972, .768, 1.862)), (-.948, kesit(W, .84, .972, .768, 1.862)), (-.2, kesit(W, .835, .965, .768, 1.858)), (-.188, kesit(W, .835, .965, .768, 1.858)), (-.12, kesit(W, .835, .964, .767, 1.857)), (.35, kesit(W, .83, .955, .75, 1.835)), (.6, kesit(W, .83, .95, .725, 1.78)), (1.08, kaput(.872, .82, .985)), (1.092, kaput(.872, .82, .982)), (1.3, kaput(.862, .81, .965)), (1.65, kaput(.835, .785, .91)), (1.88, kaput(.78, .74, .82, .02)), (1.98, kaput(.72, .7, .75, .06))]
    ek = {4, 6, 11}
    def cam(i, j):
        if i in ek and 1 <= j <= (6 if i == 4 else 5 if i != 11 else 4): return SERIT
        if j == 0: return SIYAH
        if j == 2 and 1 <= i <= 13: return SIYAH if False else BOYA
        if j == 5 and 5 <= i <= 10: return SERIT
        if j == 6 and i in (5, 8, 9, 10): return CAM
        if j == 6 and i in (6, 7): return SERIT
        if i == 10 and j >= 8: return CAM
        return BOYA
    on = lambda r, c: SIYAH if r == 0 else (SIYAH if r in (1, 2) and abs(c) < .72 else FAR if r == 3 and abs(c) > .52 else SIYAH if r == 3 else BOYA)
    ar = lambda r, c: SIYAH if r in (0, 1) else (STOP if r in (4, 5) and abs(c) > .8 else CAM if r == 6 and abs(c) < .8 else BOYA)
    T = (1.32, -1.3); ob = govde(ad, K, y, cam, (5, lambda h: .13, on), (8, lambda h: .035, ar), T, .365); o = Orgu(); [teker(o, s * .765, z, y, .315, .2, '#9da2a5') for s in (-1, 1) for z in T]
    ekler(o, y, 2.105, -2.14, W, .95, .82, (.0,), .7, (.47, .76))
    if y:
        o.kutu((0, .635, 2.095), (.7, .014, .03), *KROM, .005); o.torna([(.055, 0), (.055, .012), (.03, .016), (0, .016)], *KROM, 16, 'z', (0, .72, 2.09)); o.kutu((0, 1.3, -2.142), (.014, 1.0, .012), *SERIT, 0); o.kutu((.07, .95, -2.15), (.03, .12, .03), *SIYAH, .008)
        for s in (-1, 1):
            o.kutu((s * .883, .92, -1.42), (.012, .02, .95), *SIYAH, .004); o.kutu((s * .892, .86, -.86), (.02, .03, .15), *SIYAH, .008); o.kutu((s * .882, .5, .0), (.02, .06, 2.0), *SIYAH, .008); o.tup(egri([(s * .1 - .15, 1.0, 1.05), (s * .1 + .15, 1.02, 1.0), (s * .1 + .5, 1.06, .95)], 5), .009, *SIYAH, 5)
        o.cubuk((.3, 1.86, .3), (.3, 2.18, .12), .005, *SIYAH, 5); o.cubuk((-.45, .25, -2.1), (-.45, .255, -2.2), .025, *KROM, 10)
    bitir(ad, ob, o, y)
ticari('ticari', True); ticari('ticari_u', False)
o = Orgu(); teker(o, .0001, 0, True); o.v = [v - A(0, .31, 0) for v in o.v]; birlestir('teker', None, o, .15, tabanz=False); o = Orgu(); teker(o, .0001, 0, False); o.v = [v - A(0, .31, 0) for v in o.v]; birlestir('teker_u', None, o, 0, tabanz=False)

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
print({o.name: ucgen([o]) for o in obs}); disa('araba', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}
    goruntu(d + '/a1.png', [g['otomobil']], (4.0, 1.7, 4.8), (0, .62, .1), en=1400, boy=820, mercek=62); goruntu(d + '/a2.png', [g['otomobil']], (-4.2, 1.6, -4.8), (0, .65, -.1), en=1400, boy=820, mercek=62)
    goruntu(d + '/a3.png', [g['ticari']], (4.0, 1.8, 4.8), (0, .82, .1), en=1400, boy=860, mercek=58); goruntu(d + '/a4.png', [g['ticari']], (-4.2, 1.8, -4.8), (0, .85, -.1), en=1400, boy=860, mercek=58)
    goruntu(d + '/a5.png', [g['tekne']], (5.5, 3.2, 5.2), (0, .9, 0), en=1400, boy=900, mercek=50); goruntu(d + '/a6.png', [g['eskitekne']], (5.0, 2.6, 4.8), (0, .9, 0), en=1400, boy=900, mercek=50)
    g['otomobil_u'].location.x = -1.3; g['ticari_u'].location.x = 1.3; goruntu(d + '/a7.png', [g['otomobil_u'], g['ticari_u']], (4.0, 2.2, 6.8), (0, .7, 0), en=1200, boy=700, mercek=50)
