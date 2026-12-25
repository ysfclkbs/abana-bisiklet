# Yayalar: Microsoft Rocketbox karakterleri (MIT, kaynak/insan/LICENSE.md; kurmaca kişiler) sokak kalabalığı için sadeleştirilir.
#   blender -b --factory-startup --python araclar/blender/yaya.py [-- --resim <klasör>]
# public/model/yaya.glb: her kişi 'yaya<i>' ve uzak eşi '_u'; tek atlas doku. '_kemik' özniteliği: (kemik0, kemik1, ağırlık0). Köşe rengi: R giysi boyanır mı, G 1 alt giysi, B giysinin ortalama parlaklığı.
# public/model/yaya.bin: kişi x 32 kare x 22 kemik x 12 yarım duyarlıklı sayı (3x4 dönüşüm), sonunda float32 tur boyları (m).
import bpy, sys, os, math, numpy as np
from mathutils import Matrix, Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import temiz, ucgen, resim, KOK
KAY = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak', 'yaya'); temiz(); sc = bpy.context.scene; KARE, HUC, SUT = 32, 640, 4
KISI = [('Female_Adult_06', 'f', 0), ('Female_Adult_09', 'f', 0), ('Male_Adult_03', 'm', 0), ('Male_Adult_08', 'm', 1), ('Male_Adult_14', 'm', 0), ('Male_Child_01', 'm', 0), ('Female_Child_01', 'f', 0)]
KEM = [('Pelvis', None), ('Spine', 'Pelvis'), ('Spine1', 'Spine'), ('Spine2', 'Spine1'), ('Neck', 'Spine2'), ('Head', 'Neck')]
for t in 'LR': KEM += [(f'{t} Clavicle', 'Spine2'), (f'{t} UpperArm', f'{t} Clavicle'), (f'{t} Forearm', f'{t} UpperArm'), (f'{t} Hand', f'{t} Forearm'), (f'{t} Thigh', 'Pelvis'), (f'{t} Calf', f'{t} Thigh'), (f'{t} Foot', f'{t} Calf'), (f'{t} Toe0', f'{t} Foot')]
NO = {k: i for i, (k, _) in enumerate(KEM)}; C = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float)  # Blender -> oyun eksenleri

def al(yol):
    once = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=yol); y = [o for o in bpy.data.objects if o not in once]; return y, next(o for o in y if o.type == 'ARMATURE')
def bas(b): return b.name.split(' ', 1)[1] if ' ' in b.name else b.name
def kare3(m): q = np.array(m.to_3x3().normalized()); return q
# ---- hareketler: dünya dönüşleri (parmaklar dahil), kalça yolu
HAR = {}
for ad, yol in (('f', os.path.join(KAY, 'f_yuru.fbx')), ('m', os.path.join(KAY, '..', 'insan', 'yuru.fbx'))):
    y, a = al(yol); f0, f1 = (int(v) for v in a.animation_data.action.frame_range); n = f1 - f0; F = []
    for i in range(n): sc.frame_set(f0 + i); F.append({bas(b): (kare3(a.matrix_world @ b.matrix), np.array(a.matrix_world @ b.head)) for b in a.pose.bones})
    sc.frame_set(f1); son = {bas(b): np.array(a.matrix_world @ b.head) for b in a.pose.bones}; yolu = son['Pelvis'] - F[0]['Pelvis'][1]; yolu[2] = 0; bacak = F[0]['Pelvis'][1][2]
    k0 = min(range(n), key=lambda i: F[i]['L Foot'][1] @ np.array([0, 1, 0]) - F[i]['Pelvis'][1][1]); HAR[ad] = ([F[(k0 + i) % n] for i in range(n)], [F[(k0 + i) % n]['Pelvis'][1] - yolu * (((k0 + i) % n) / n) for i in range(n)], np.linalg.norm(yolu)); print('hareket', ad, n, 'kare', yolu.round(3)); [bpy.data.objects.remove(o) for o in y]

# ---- atlas: 4x4 göz; önce gövdeler, sonra başlar, en son dört saç dokusu bir gözde
def tga(yol, en, saydam=False):
    im = bpy.data.images.load(yol); w, h = im.size; p = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(p); p = p.reshape(h, w, 4); bpy.data.images.remove(im); ix = np.linspace(0, h, en + 1).astype(int); iy = np.linspace(0, w, en + 1).astype(int)  # alan ortalaması
    if saydam: p = np.concatenate([p[..., :3] * p[..., 3:], p[..., 3:]], 2)
    c = np.cumsum(np.cumsum(np.pad(p.astype(np.float64), ((1, 0), (1, 0), (0, 0))), 0), 1); q = c[ix[1:]][:, iy[1:]] - c[ix[:-1]][:, iy[1:]] - c[ix[1:]][:, iy[:-1]] + c[ix[:-1]][:, iy[:-1]]; q /= ((ix[1:] - ix[:-1])[:, None] * (iy[1:] - iy[:-1])[None])[..., None]
    if saydam: ort = q[..., :3].sum((0, 1)) / max(q[..., 3].sum(), 1e-6); q[..., :3] = np.where(q[..., 3:] > .02, q[..., :3] / np.maximum(q[..., 3:], .02), ort)
    else: q[..., 3] = 1
    return q
B = HUC * SUT; atlas = np.zeros((B, B, 4)); atlas[..., 3] = 1; atlas[..., :3] = .2; GOZ = {}; sac = 0
def goz(i): return (i % SUT) / SUT, (i // SUT) / SUT, 1 / SUT
def koy(q, u, v): e = q.shape[0]; x, y = round(u * B), round(v * B); atlas[y:y + e, x:x + e] = q
for i, (ad, _, _) in enumerate(KISI):
    d = os.path.join(KAY, ad); g = goz(i); GOZ[i, 'body'] = g; koy(tga(d + '/body.tga', HUC), *g[:2]); g = goz(7 + i); GOZ[i, 'head'] = g; koy(tga(d + '/head.tga', HUC), *g[:2])
    if os.path.exists(d + '/opacity.tga'): u, v, s = goz(14); g = (u + (sac % 2) * s / 2, v + (sac // 2) * s / 2, s / 2); sac += 1; GOZ[i, 'opacity'] = g; koy(tga(d + '/opacity.tga', HUC // 2, True), *g[:2])
im = bpy.data.images.new('yaya', B, B, alpha=True); im.pixels.foreach_set(atlas.astype(np.float32).ravel()); im.pack(); mal = bpy.data.materials.new('yaya'); mal.use_nodes = True; nt = mal.node_tree; bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); bs.inputs['Roughness'].default_value = .8; t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; nt.links.new(t.outputs[0], bs.inputs['Base Color']); nt.links.new(t.outputs[1], bs.inputs['Alpha'])

obs, MAT, TUR = [], np.zeros((len(KISI), KARE, len(KEM), 3, 4)), []
for i, (ad, cins, kisa) in enumerate(KISI):
    y, arm = al(os.path.join(KAY, ad, ad + '.fbx')); ob = next(o for o in y if o.type == 'MESH'); me = ob.data
    for b in arm.pose.bones: b.matrix_basis = Matrix()
    bpy.context.view_layer.update(); V = np.array([ob.matrix_world @ v.co for v in me.vertices]); AW = arm.matrix_world; R0 = {bas(b): kare3(AW @ b.matrix_local) for b in arm.data.bones}; H0 = {bas(b): np.array(AW @ b.head_local) for b in arm.data.bones}; ust = {bas(b): (bas(b.parent) if b.parent else None) for b in arm.data.bones}
    zem = V[:, 2].min(); V[:, 2] -= zem; H0 = {k: h - np.array([0, 0, zem]) for k, h in H0.items()}; F, KY, tur = HAR[cins]; oran = H0['L Thigh'][2] / HAR['m'][0][0]['L Thigh'][1][2] if cins == 'm' else H0['L Thigh'][2] / HAR['f'][0][0]['L Thigh'][1][2]; TUR.append(tur * oran)
    # parmaklar yürüyüşteki gevşek kıvrımıyla ele katılır
    def dev(k): return F[0][k][0] @ R0[k].T
    PD = {}
    for k in R0:
        if 'Finger' in k:
            zin = [k]
            while zin[-1][2:] != 'Hand': zin.append(ust[zin[-1]])
            el = zin[-1]; E = dev(el); poz = H0[el]; Rp = np.eye(3); on = el
            for q in zin[::-1][1:]: poz = poz + Rp @ (H0[q] - H0[on]); Rp = E.T @ dev(q); on = q
            PD[k] = (Rp, poz - Rp @ H0[k])
    def kok(n):
        while n not in NO: n = ust[n]
        return n
    ga = {g.index: bas(g) for g in ob.vertex_groups}; N = len(V); W = np.zeros((N, len(KEM))); V2 = np.zeros_like(V)
    for v in me.vertices:
        tp = 0
        for g in v.groups:
            k = ga[g.group]
            if g.weight <= 0 or k not in R0: continue
            W[v.index, NO[kok(k)]] += g.weight; tp += g.weight; p = V[v.index]; V2[v.index] += g.weight * (PD[k][0] @ p + PD[k][1] if k in PD else p)
        V2[v.index] /= tp; W[v.index] /= tp
    # iskelet kareleri: dönüş kayıttan, yer kemik boylarından
    for f in range(KARE):
        x = f / KARE * len(F); a = int(x); w = x - a; G0, G1 = F[a], F[(a + 1) % len(F)]; RR, HH = {}, {}
        for k, u in KEM:
            q = Matrix(G0[k][0]).to_quaternion().slerp(Matrix(G1[k][0]).to_quaternion(), w); S = np.array(q.to_matrix()) @ R0[k].T; kp = KY[a] * (1 - w) + (KY[(a + 1) % len(F)]) * w - (KY[0] * [1, 1, 0]); hp = (np.array([0, 0, kp[2]]) + kp * [1, 1, 0]) * oran if u is None else HH[u] + RR[u] @ (H0[k] - H0[u]); RR[k], HH[k] = S, hp; M = np.c_[S, hp - S @ H0[k]]; MAT[i, f, NO[k]] = np.c_[C @ M[:, :3] @ C.T, C @ M[:, 3]]
    # ayaklar yere bassın: en alçak ayak köşesi sıfıra çekilir
    ay = np.where(W[:, [NO[f'{t} {q}'] for t in 'LR' for q in ('Foot', 'Toe0')]].sum(1) > .6)[0]; Vg = V2 @ C.T
    for f in range(KARE): P = sum(W[ay][:, [k]] * (Vg[ay] @ MAT[i, f, k, :, :3].T + MAT[i, f, k, :, 3]) for k in range(len(KEM))); MAT[i, f, :, 1, 3] -= P[:, 1].min()
    # örgü: tek malzeme, atlas uv, giysi bilgisi
    ob.modifiers.clear(); ob.parent = None; ob.matrix_world = Matrix(); me.vertices.foreach_set('co', V2.ravel()); tur_ = [next(q for q in ('body', 'head', 'opacity') if q in m.name) for m in me.materials]; uv = me.uv_layers[0].data; ham = np.array([a.uv for a in uv]); PM = [tur_[p.material_index] for p in me.polygons]
    lup = np.empty(len(ham), object); kos = np.array([l.vertex_index for l in me.loops])
    for p, m in zip(me.polygons, PM): lup[p.loop_start:p.loop_start + p.loop_total] = m
    for m in set(PM): u, v, s = GOZ[i, m]; j = lup == m; e = .5 / HUC; ham[j] = np.clip(ham[j], e, 1 - e) * s + [u, v]
    me.uv_layers[0].data.foreach_set('uv', ham.astype(np.float32).ravel()); px = atlas[np.clip((ham[:, 1] * B).astype(int), 0, B - 1), np.clip((ham[:, 0] * B).astype(int), 0, B - 1), :3]; lum = px @ [.2126, .7152, .0722]
    bz = H0['Pelvis'][2] + {'Female_Adult_06': -9, 'Male_Adult_14': .11, 'Male_Adult_08': -.05}.get(ad, 0); ten = W[:, [NO['L Hand'], NO['R Hand'], NO['Head']]].sum(1) > .3
    z = V2[kos, 2]; kol = W[kos][:, [NO[f'{t} {q}'] for t in 'LR' for q in ('UpperArm', 'Forearm', 'Hand')]].sum(1) > .5; alt = (z < bz) & ~kol; ayk = z < .11 * H0['Head'][2] / 1.55; mx, mn = px.max(1), px.min(1); deri = (px[:, 0] > px[:, 1] * 1.08) & (px[:, 1] > px[:, 2] * 1.02) & (mx > .45) & (mx - mn > .12 * mx) & (mx - mn < .62 * mx) & ((z > H0['Neck'][2] - .12) | bool(kisa) & (W[kos][:, [NO['L Forearm'], NO['R Forearm']]].sum(1) > .3))
    giy = (lup == 'body') & ~ten[kos] & ~ayk & ~deri; renk = np.zeros((len(ham), 4)); renk[:, 3] = 1; renk[giy, 0] = 1; renk[alt, 1] = 1
    for q in (0, 1): j = giy & (alt == bool(q)); renk[alt == bool(q), 2] = lum[j].mean() if j.any() else .5
    while len(me.color_attributes): me.color_attributes.remove(me.color_attributes[0])
    ca = me.color_attributes.new(name='Renk', type='FLOAT_COLOR', domain='CORNER'); ca.data.foreach_set('color', renk.astype(np.float32).ravel()); me.color_attributes.active_color_index = 0; me.color_attributes.render_color_index = 0
    ob.vertex_groups.clear(); vg = [ob.vertex_groups.new(name=str(k)) for k in range(len(KEM))]
    for v in range(N):
        for k in np.argsort(-W[v])[:3]:
            if W[v, k] > .01: vg[k].add([v], float(W[v, k]), 'REPLACE')
    me.materials.clear(); me.materials.append(mal); me.polygons.foreach_set('material_index', [0] * len(me.polygons)); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    if me.has_custom_normals: bpy.ops.mesh.customdata_custom_splitnormals_clear()
    if me.shape_keys: ob.shape_key_clear()
    for q in y:
        if q is not ob: bpy.data.objects.remove(q)
    for ek, hd in (('', 5200), ('_u', 760)):
        o = ob.copy(); o.data = me.copy(); sc.collection.objects.link(o); o.name = o.data.name = f'yaya{i}{ek}'; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = hd / ucgen([o]); bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.modifier_apply(modifier='d'); a = o.data.attributes.new('_kemik', 'FLOAT_VECTOR', 'POINT'); L = []
        for v in o.data.vertices: g = sorted(((g.weight, int(o.vertex_groups[g.group].name)) for g in v.groups), reverse=True)[:2]; g = g if len(g) == 2 else g + [(0, g[0][1])]; tp = g[0][0] + g[1][0]; L += [g[0][1], g[1][1], g[0][0] / tp]
        # glTF dışa aktarımı vektör özniteliğinin eksenlerini çevirmez
        a.data.foreach_set('vector', L); o.vertex_groups.clear(); o.modifiers.clear(); obs.append(o)
    bpy.data.objects.remove(ob); print(ad, 'boy %.2f' % V2[:, 2].max(), 'tur %.2f m' % TUR[-1], ucgen(obs[-2:-1]), ucgen(obs[-1:]))
for o in sc.objects: o.select_set(o in obs)
yol = os.path.join(KOK, 'public', 'model', 'yaya.glb'); bpy.ops.export_scene.gltf(filepath=yol, export_format='GLB', use_selection=True, export_yup=True, export_animations=False, export_attributes=True, export_vertex_color='ACTIVE', export_image_format='WEBP', export_image_quality=86)
open(os.path.join(KOK, 'public', 'model', 'yaya.bin'), 'wb').write(MAT.astype(np.float16).tobytes() + np.array(TUR, np.float32).tobytes()); print('YAZILDI yaya', os.path.getsize(yol) // 1024, 'KB', MAT.shape, [round(q, 3) for q in TUR])
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]
    for o in obs: o.hide_render = o.name.endswith('_u')
    for r, f in enumerate((0, 8)):
        for i in range(len(KISI)):
            o = bpy.data.objects[f'yaya{i}']; n = len(o.data.vertices); s = np.empty(n * 3); o.data.attributes['_kemik'].data.foreach_get('vector', s); s = s.reshape(-1, 3); v = np.empty(n * 3); src = o.get('v0'); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3) if src is None else np.array(src).reshape(-1, 3); o['v0'] = v.ravel().tolist(); g = v @ C.T
            p = sum((w[:, None] * (np.einsum('nij,nj->ni', MAT[i, f][b.astype(int)][:, :, :3], g) + MAT[i, f][b.astype(int)][:, :, 3])) for b, w in ((s[:, 0], s[:, 2]), (s[:, 1], 1 - s[:, 2]))); o.data.vertices.foreach_set('co', (p @ C).ravel()); o.data.update(); o.location = ((i - 3) * .85, 0, 0)
        resim(f'{d}/y{r}.png', (1.5, 1.5, 6.5), (0, .85, 0), 1500, 620, 42)
