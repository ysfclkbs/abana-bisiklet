# Trafikteki sürücü ve ön yolcu duruşları: yaya.py'nin kişileri (aynı örgü, aynı 22 kemik) koltuğa oturtulur.
#   blender -b --factory-startup --python araclar/blender/trafik_surucu.py
# public/model/surucu.bin: 5 yetişkin sürücü, sonra 5 yetişkin ön yolcu; her biri 32 kare x 22 kemik x 12 yarım duyarlıklı sayı (yaya.bin ile aynı düzen).
# Sürücünün karesi direksiyonun açısıdır (0: -1,15 rad … 31: +1,15 rad; eksi sola dönüş), eller halkayla birlikte gider, baş ve gövde dönüşün içine döner. Yolcunun karesi çevresine bakınma turudur.
# Ölçüler Toros'un sürücü köşesidir (src/arac.ts: OTUR, GOBEK, HALKA); oto.py araçlarının köşesi bunun kaydırılmışıdır.
import bpy, sys, os, math, numpy as np
from mathutils import Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import temiz, KOK
KAY = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak', 'yaya'); temiz(); KARE, BOY, DON = 32, .95, 1.15; A = lambda *q: np.array(q, float); B = lambda v: v / np.linalg.norm(v)
KISI = ['Female_Adult_06', 'Female_Adult_09', 'Male_Adult_03', 'Male_Adult_08', 'Male_Adult_14']
KEM = [('Pelvis', None), ('Spine', 'Pelvis'), ('Spine1', 'Spine'), ('Spine2', 'Spine1'), ('Neck', 'Spine2'), ('Head', 'Neck')]
for t in 'LR': KEM += [(f'{t} Clavicle', 'Spine2'), (f'{t} UpperArm', f'{t} Clavicle'), (f'{t} Forearm', f'{t} UpperArm'), (f'{t} Hand', f'{t} Forearm'), (f'{t} Thigh', 'Pelvis'), (f'{t} Calf', f'{t} Thigh'), (f'{t} Foot', f'{t} Calf'), (f'{t} Toe0', f'{t} Foot')]
C = A([1, 0, 0], [0, 0, 1], [0, -1, 0])  # Blender -> oyun eksenleri (+x sol, +y yukarı, +z ön)
def R(e, a): c, s = math.cos(a), math.sin(a); return {'x': A([1, 0, 0], [0, c, -s], [0, s, c]), 'y': A([c, 0, s], [0, 1, 0], [-s, 0, c]), 'z': A([c, -s, 0], [s, c, 0], [0, 0, 1])}[e]
def cer(d, p): d = B(d); p = B(p - d * (p @ d)); return np.stack([d, p, np.cross(d, p)], 1)  # yön ve kutup çerçevesi
def tut(p, d, a): d = B(d); a = B(a - d * (a @ d)); return p - d * .085 - a * .03, d, a
def dumende(s, f): a = (.3 if s > 0 else math.pi - .3) + f; r = A(math.cos(a), math.sin(a), 0); E = R('x', .5); return tut(E @ (r * .19) + A(.36, .895, .36), E @ (r * -.35 + A(0, .35, .85)), E @ (r * -.75 + A(0, 0, .6)))
def ik(k, h, l1, l2, kutup):  # iki kemik: dirsek ya da diz yeri
    v = h - k; L = min(np.linalg.norm(v), (l1 + l2) * .998); v = B(v); x = (l1 * l1 - l2 * l2 + L * L) / (2 * L); p = B(kutup - v * (kutup @ v)); return k + v * x + p * math.sqrt(max(0, l1 * l1 - x * x)), k + v * L
MAT = np.zeros((10, KARE, 22, 3, 4)); NO = {k: i for i, (k, _) in enumerate(KEM)}
for i, ad in enumerate(KISI):
    once = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=os.path.join(KAY, ad, ad + '.fbx')); y = [o for o in bpy.data.objects if o not in once]; arm = next(o for o in y if o.type == 'ARMATURE'); ob = next(o for o in y if o.type == 'MESH')
    for b in arm.pose.bones: b.matrix_basis = Matrix()
    bpy.context.view_layer.update(); zem = min((ob.matrix_world @ v.co).z for v in ob.data.vertices); H = {b.name.split(' ', 1)[1] if ' ' in b.name else b.name: C @ (np.array(arm.matrix_world @ b.head_local) - A(0, 0, zem)) for b in arm.data.bones}; tepe = max((ob.matrix_world @ v.co).z for v in ob.data.vertices) - zem; [bpy.data.objects.remove(o) for o in y]
    n = lambda a, b: np.linalg.norm(H[a] - H[b]); ust = 0
    for yolcu in (0, 1):
        for f in range(KARE):
            u = f / (KARE - 1) * 2 - 1; dum = 0 if yolcu else u * DON; w = 2 * math.pi * f / KARE; bak = .42 * math.sin(w) + .16 * math.sin(2 * w + 1) if yolcu else -.3 * u; yat = 0 if yolcu else .05 * u; ox = -.36 if yolcu else .36
            S, P = {}, {}; P['Pelvis'] = A(ox, .455, -.08) / BOY; don = {'Pelvis': (-.32, 0), 'Spine': (-.34, .1), 'Spine1': (-.27, .3), 'Spine2': (-.2, .5), 'Neck': (-.02, .4), 'Head': (.05, 1)}
            for k, a in KEM[:6]: e, c = don[k]; S[k] = R('y', bak * (c if k == 'Head' else c * .35)) @ R('z', yat * min(1, c * 2)) @ R('x', e); P[k] = P[k] if a is None else P[a] + S[a] @ (H[k] - H[a])
            for t, s in (('L', 1), ('R', -1)):
                kc, ka, kf, kh, kt, kb, ky, kp = (f'{t} {q}' for q in ('Clavicle', 'UpperArm', 'Forearm', 'Hand', 'Thigh', 'Calf', 'Foot', 'Toe0'))
                P[kc] = P['Spine2'] + S['Spine2'] @ (H[kc] - H['Spine2']); S[kc] = R('y', -s * .12) @ S['Spine2']; P[ka] = P[kc] + S[kc] @ (H[ka] - H[kc])
                bil, d, a = tut(A(ox + s * .1, .7, .06), A(-s * .12, -.25, .95), A(0, -1, -.2)) if yolcu else dumende(s, dum); dir_, bil = ik(P[ka], bil / BOY, n(ka, kf), n(kf, kh), A(s * .55, -1, -.25)); P[kf], P[kh] = dir_, bil
                geri = A(0, 0, -1); d0 = B(H[f'{t} Finger2'] - H[kh]); c0 = H[f'{t} Finger1'] - H[f'{t} Finger4']; a0 = np.cross(d0, c0) * s; kut = dir_ - (P[ka] + bil) / 2
                S[ka] = cer(dir_ - P[ka], kut) @ cer(H[kf] - H[ka], geri).T; S[kh] = cer(d, a) @ cer(d0, a0).T; F0 = cer(H[kh] - H[kf], geri); F1 = cer(bil - dir_, kut) @ F0.T
                # önkol, elin dönüşünün yarısını taşır
                q = F1.T @ S[kh] @ F0[:, 1]; bur = math.atan2(q @ F0[:, 2], q @ F0[:, 1]); bur = max(-1.6, min(1.6, bur)) * .5; S[kf] = F1 @ F0 @ R('x', bur) @ F0.T
                P[kt] = P['Pelvis'] + S['Pelvis'] @ (H[kt] - H['Pelvis']); ay = (A(ox + s * .1, .405, .5) if yolcu else A(.27, .47, .57) if t == 'R' else A(.46, .415, .51)) / BOY; diz, ay = ik(P[kt], ay, n(kt, kb), n(kb, ky), A(s * .18, 1, .1)); P[kb], P[ky] = diz, ay; kut = diz - (P[kt] + ay) / 2; on = A(0, 0, 1)
                S[kt] = cer(diz - P[kt], kut) @ cer(H[kb] - H[kt], on).T; S[kb] = cer(ay - diz, kut) @ cer(H[ky] - H[kb], on).T; S[ky] = R('y', s * .1) @ R('x', -.1 if yolcu else -.5); P[kp] = P[ky] + S[ky] @ (H[kp] - H[ky]); S[kp] = S[ky]
            for k, _ in KEM: MAT[i + 5 * yolcu, f, NO[k]] = np.c_[S[k], P[k] - S[k] @ H[k]]
            ust = max(ust, (P['Head'] + S['Head'] @ (A(0, tepe, 0) - H['Head'] * A(0, 1, 0)))[1] * BOY)
    print(ad, 'boy %.2f' % tepe, 'otururken başın üstü %.3f' % ust, 'omuz', (P['L UpperArm'] * BOY).round(2))
yol = os.path.join(KOK, 'public', 'model', 'surucu.bin'); open(yol, 'wb').write(MAT.astype(np.float16).tobytes()); print('YAZILDI surucu', os.path.getsize(yol) // 1024, 'KB')
