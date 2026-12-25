# İnsan: Microsoft Rocketbox "Male_Adult_01" (MIT, kaynak/insan/LICENSE.md) üzerine kurulur.
#   blender -b --factory-startup --python araclar/blender/surucu.py [-- --resim <klasör>]
# Çıktı public/model/surucu.glb: 'surucu' (gövde) ve 'kafa' örgüleri, uzak eşleri (_u), 52 kemik, dur/yuru/kos hareketleri.
# Kemik adlarındaki son ek: _0 x<0 tarafı, _1 x>0 tarafı.
import bpy, sys, os, math, numpy as np
from mathutils import Matrix, Vector, Quaternion
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import temiz, uzak, ucgen, resim, KOK
KAY = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak', 'insan'); temiz(); sc = bpy.context.scene; sc.render.fps = 30

def al(ad):
    once = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=os.path.join(KAY, ad + '.fbx')); y = [o for o in bpy.data.objects if o not in once]
    return y, next(o for o in y if o.type == 'ARMATURE')
AD = {'Pelvis': 'kalca', 'Spine': 'omurga0', 'Spine1': 'omurga1', 'Spine2': 'omurga2', 'Neck': 'boyun', 'Head': 'bas'}
for i, t in enumerate('RL'):
    AD |= {f'{t} {a}': f'{b}_{i}' for a, b in (('Clavicle', 'kopru'), ('UpperArm', 'ustkol'), ('Forearm', 'onkol'), ('Hand', 'el'), ('Thigh', 'uyluk'), ('Calf', 'baldir'), ('Foot', 'ayak'), ('Toe0', 'uc'))}
    AD |= {f'{t} Finger{f}{k}': f'p{f}{k or 0}_{i}' for f in range(5) for k in ('', '1', '2')}
AD = {'Bip01 ' + a: b for a, b in AD.items()}
UST = {'uyluk': 'kalca', 'kopru': 'omurga2'}  # kaynakta bacak bele, köprücük boyna bağlı; doğrusu bu

# ---------------- iskelet: ölçü ve dönüş uygulanır, yüz kemikleri başa katılır
y, arm = al('model'); ob = next(o for o in y if o.type == 'MESH')
arm.animation_data_clear()
for b in arm.pose.bones: b.matrix_basis = Matrix()
for o in y:
    if o.type == 'EMPTY': bpy.data.objects.remove(o)
bpy.context.view_layer.update(); W = ob.matrix_world.copy(); ob.parent = None; ob.matrix_world = W
bpy.ops.object.select_all(action='DESELECT')
for o in (arm, ob): o.select_set(True)
bpy.context.view_layer.objects.active = arm; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
def sahip(b):  # kemiğin kalan en yakın üstü
    while b.name not in AD: b = b.parent
    return AD[b.name]
EV = {b.name: sahip(b) for b in arm.data.bones}
G = {g.index: EV.get(g.name) for g in ob.vertex_groups}; AGR = [{} for _ in ob.data.vertices]
for v, d in zip(ob.data.vertices, AGR):
    for g in v.groups:
        if G[g.group] and g.weight > 0: d[G[g.group]] = d.get(G[g.group], 0) + g.weight
CENE = {g.index for g in ob.vertex_groups if g.name[6:] in ('MJaw', 'MBottomLip', 'LMouthBottom', 'RMouthBottom', 'MTongue')}; cene = [sum(g.weight for g in v.groups if g.group in CENE) for v in ob.data.vertices]
ob.vertex_groups.clear(); vg = {n: ob.vertex_groups.new(name=n) for n in AD.values()}
for i, d in enumerate(AGR):
    l = sorted(d.items(), key=lambda q: -q[1])[:4]; t = sum(w for _, w in l)
    for n, w in l: vg[n].add([i], w / t, 'REPLACE')
bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); eb = arm.data.edit_bones
for b in list(eb):
    if b.name not in AD: eb.remove(b)
for b in list(eb): b.use_connect = False
ob.modifiers.clear()  # kemik adları değişirken ağırlık grupları yerinde kalsın
for b in list(eb): b.name = AD[b.name]
for b in eb:
    u = UST.get(b.name.split('_')[0])
    if u: b.parent = eb[u]
bpy.ops.object.mode_set(mode='OBJECT'); arm.name = 'iskelet'; arm.parent = None
ob.modifiers.new('iskelet', 'ARMATURE')
ob.modifiers[0].object = arm; ob.parent = arm; print('kemik', len(arm.data.bones), 'boy %.3f' % max(v.co.z for v in ob.data.vertices))

# ---------------- hareketler: kemiklerin dünya dönüşleri kopyalanır, ilerleme çıkarılır (yerinde yürür)
sira = []; [sira.append(b) for b in arm.data.bones if not b.parent]; [sira.append(c) for b in sira for c in b.children]
rest = {b.name: b.matrix_local.copy() for b in sira}; kk = {v: k for k, v in AD.items()}; bilgi = {}
for b in arm.pose.bones: b.rotation_mode = 'QUATERNION'
arm.animation_data_create()
for ad in ('dur', 'yuru', 'kos'):
    yy, a = al(ad); f0, f1 = (int(v) for v in a.animation_data.action.frame_range); n = f1 - f0; KR = []
    for f in range(f0, f1 + 1):
        sc.frame_set(f); P = {k: a.matrix_world @ a.pose.bones[kk[k]].matrix for k in rest}; KR.append(({k: m.to_3x3().normalized().to_quaternion() for k, m in P.items()}, P['kalca'].translation.copy(), [P['ayak_%d' % i].translation.copy() for i in (0, 1)]))
    yol = KR[-1][1] - KR[0][1]; yol.z = 0
    if yol.length < .05: yol *= 0
    for o in yy: bpy.data.objects.remove(o)
    # yürüyüş ve koşunun fazları aynı ayakla başlasın: x>0 ayağının en önde olduğu kare 0 olur
    k0 = min(range(n), key=lambda f: (KR[f][2][1] - KR[f][1]).y) if yol.length else 0
    ac = bpy.data.actions.new(ad); arm.animation_data.action = ac; on = {}
    for i in range(n + 1):
        q, p, _ = KR[(k0 + i) % n]; f = (k0 + i) % n; p = p - yol * (f / n)
        if ad == 'dur' and i % 3 and i != n: continue
        for b in sira:
            pb = arm.pose.bones[b.name]; r = rest[b.name].to_quaternion(); u = b.parent
            z = q[b.name] if not u else rest[u.name].to_quaternion() @ (q[u.name].inverted() @ q[b.name]); z = r.inverted() @ z
            if b.name in on and on[b.name].dot(z) < 0: z.negate()
            on[b.name] = z.copy(); pb.rotation_quaternion = z; pb.keyframe_insert('rotation_quaternion', frame=i)
            if not u: pb.location = rest[b.name].inverted() @ p; pb.keyframe_insert('location', frame=i)
    bilgi[ad] = (n / 30, yol.length); t = arm.animation_data.nla_tracks.new(); t.name = ad; t.strips.new(ad, 0, ac); t.mute = True; arm.animation_data.action = None
    for pb in arm.pose.bones: pb.matrix_basis = Matrix()
    print(ad, 'süre %.3f sn, adım boyu %.3f m, hız %.2f m/sn' % (n / 30, yol.length, yol.length * 30 / n))

# ---------------- malzemeler
def malz(ad, renk, nor=None, puruz=.7, sac=False):
    m = bpy.data.materials.new(ad); m.use_nodes = True; nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Roughness'].default_value = puruz
    im = lambda a: bpy.data.images.load(os.path.join(KAY, a + '.png'), check_existing=True); t = nt.nodes.new('ShaderNodeTexImage'); t.image = im(renk); nt.links.new(t.outputs[0], b.inputs['Base Color'])
    if sac: nt.links.new(t.outputs[1], b.inputs['Alpha']); m.use_backface_culling = False
    if nor: n = nt.nodes.new('ShaderNodeTexImage'); n.image = im(nor); n.image.colorspace_settings.name = 'Non-Color'; k = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(n.outputs[0], k.inputs['Color']); nt.links.new(k.outputs[0], b.inputs['Normal'])
    return m
me = ob.data; eski = [m.name for m in me.materials]; tur = [next(i for i, t in enumerate(('body', 'head', 'opacity')) if t in n) for n in eski]
# tişört: gövde dokusunun gömlek adacıkları (renk oyunda değişebilsin diye ayrı malzeme)
uv = me.uv_layers[0].data; ata = {}
def kok(a):
    while ata.setdefault(a, a) != a: ata[a] = ata[ata[a]]; a = ata[a]
    return a
anah = lambda l: (me.loops[l].vertex_index, round(uv[l].uv.x, 4), round(uv[l].uv.y, 4))
for p in me.polygons:
    if tur[p.material_index] == 0:
        l = [anah(i) for i in p.loop_indices]
        for q in l[1:]: ata[kok(l[0])] = kok(q)
ada = {}
for p in me.polygons:
    if tur[p.material_index] == 0: ada.setdefault(kok(anah(p.loop_start)), []).append(p)
yeni = [0] * len(me.polygons)
for ps in ada.values():
    q = np.array([uv[i].uv for p in ps for i in p.loop_indices]); x, yv = (q.min(0) + q.max(0)) / 2; yv = 1 - yv
    gom = (.33 < x < .67 and yv < .87) or ((x < .31 or x > .69) and .47 < yv < .60 and len(ps) > 8 and q[:, 1].max() - q[:, 1].min() < .3)
    print('  ada', len(ps), 'uv (%.2f %.2f)' % (x, yv), 'boy %.2f' % (q[:, 1].max() - q[:, 1].min()), 'GÖMLEK' if gom else '')
    for p in ps: yeni[p.index] = 1 if gom else 0
for p in me.polygons:
    if tur[p.material_index]: yeni[p.index] = tur[p.material_index] + 1
me.materials.clear(); [me.materials.append(m) for m in (malz('beden', 'govde', 'govde_n', .72), malz('gomlek', 'govde', 'govde_n', .85), malz('bas', 'bas', 'bas_n', .62), malz('sac', 'sac', None, .75, True))]
me.polygons.foreach_set('material_index', yeni); me.polygons.foreach_set('use_smooth', [True] * len(yeni)); me.update()

# ---------------- yakın örgü bir kat yumuşatılır, sonra kafa ayrılır
if me.has_custom_normals:
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob; bpy.ops.mesh.customdata_custom_splitnormals_clear()
if me.shape_keys: ob.shape_key_clear()
ham = ob.copy(); ham.data = me.copy(); sc.collection.objects.link(ham)
# yumuşatma dudakları birkaç milim ayırır; çene önceden o kadar kapatılır
for v, w in zip(me.vertices, cene):
    if w > 0: o = Vector((0, -.025, 1.618)); v.co = v.co.lerp(o + Matrix.Rotation(math.radians(-1.9), 3, 'X') @ (v.co - o), min(1, w))
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.tris_convert_to_quads(face_threshold=math.radians(50), shape_threshold=math.radians(60), uvs=True, materials=True); bpy.ops.object.mode_set(mode='OBJECT')
s = ob.modifiers.new('bol', 'SUBSURF'); s.levels = 1; s.boundary_smooth = 'PRESERVE_CORNERS'; s.uv_smooth = 'PRESERVE_BOUNDARIES'; bpy.ops.object.modifier_move_to_index(modifier='bol', index=0); bpy.ops.object.modifier_apply(modifier='bol')
bpy.ops.object.vertex_group_limit_total(group_select_mode='ALL', limit=4); bpy.ops.object.vertex_group_normalize_all(group_select_mode='ALL', lock_active=False)
def ayir(o, ek):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; once = set(bpy.data.objects)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
    for p in o.data.polygons: p.select = p.material_index >= 2
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT'); k = next(b for b in bpy.data.objects if b not in once)
    for q, ad in ((o, 'surucu'), (k, 'kafa')): q.name = ad + ek; q.data.name = ad + ek; bpy.context.view_layer.objects.active = q; bpy.ops.object.material_slot_remove_unused()
    return [o, k]
obs = ayir(ob, ''); uz = ayir(ham, '_u')
for o in uz:
    bpy.context.view_layer.objects.active = o; m = o.modifiers.new('sade', 'DECIMATE'); m.ratio = .6; bpy.ops.object.modifier_move_to_index(modifier='sade', index=0); bpy.ops.object.modifier_apply(modifier='sade')
for o in obs + uz: print(o.name, ucgen([o]), [m.name for m in o.data.materials])
if '--resim' in sys.argv:
    resim(sys.argv[sys.argv.index('--resim') + 1] + '/agiz.png', (-.25, 1.68, 1.2), (0, 1.66, .1), 700, 600, 110)
    d = sys.argv[sys.argv.index('--resim') + 1]
    for o in uz: o.hide_render = True
    for i, (t, f) in enumerate((('dur', 0), ('yuru', 0), ('yuru', 8), ('kos', 0), ('kos', 5))):
        for q in arm.animation_data.nla_tracks: q.mute = q.name != t
        sc.frame_set(f); resim(f'{d}/h{i}.png', (-2.6, 1.5, 3.2), (0, .92, 0), 520, 900, 62)
    for q in arm.animation_data.nla_tracks: q.mute = True
    sc.frame_set(0)
for o in sc.objects: o.select_set(o in obs + uz + [arm])
yol = os.path.join(KOK, 'public', 'model', 'surucu.glb')
bpy.ops.export_scene.gltf(filepath=yol, export_format='GLB', use_selection=True, export_yup=True, export_animations=True, export_animation_mode='NLA_TRACKS', export_image_format='WEBP', export_image_quality=88, export_tangents=False, export_skins=True, export_def_bones=False, export_vertex_color='NONE')
print('YAZILDI', os.path.getsize(yol) // 1024, 'KB', ucgen(obs), '+', ucgen(uz), 'üçgen', bilgi)
