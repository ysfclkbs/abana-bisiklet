# Fotoğraf dokularını oyunun biçimine çevirir (Poly Haven, CC0; araclar/blender/kaynak/doku). Sonuç PNG'dir, araclar/doku.sh sıkıştırır.
#   renk: doku rengi x kapalılık. nr: R,G = normalin x,y'si, B = pürüz
import bpy, os, numpy as np
B = os.path.dirname(os.path.abspath(__file__)); K, C = os.path.join(B, 'kaynak', 'doku'), os.path.join(B, 'kaynak', 'ara'); os.makedirs(C, exist_ok=True)
def oku(ad, n):
    i = bpy.data.images.load(os.path.join(K, ad + '.jpg')); i.colorspace_settings.name = 'Non-Color'; a = np.empty(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); a = a.reshape(i.size[1], i.size[0], 4)[..., :3]; k = a.shape[0] // n; return a[:n * k, :n * k].reshape(n, k, n, k, 3).mean((1, 3))
def yaz(ad, a):
    h, w = a.shape[:2]; i = bpy.data.images.new(ad, w, h, alpha=False); i.colorspace_settings.name = 'Non-Color'; i.pixels.foreach_set(np.dstack([np.clip(a, 0, 1), np.ones((h, w))]).astype(np.float32).ravel()); i.filepath_raw = os.path.join(C, ad + '.png'); i.file_format = 'PNG'; i.save()
def al(ad, n, notr=0, ort=None, kon=1., gri=0.):  # notr: ortalama rengi beyaza çek (duvar rengiyle çarpılacak); ort: hedef ortalama; kon: karşıtlık
    r, m, q = oku(ad + '_renk', n), oku(ad + '_nor', n), oku(ad + '_arm', n); r = r * (1 - .6 * (1 - q[..., :1])); g = r.mean(2, keepdims=True); r = r * (1 - gri) + g * gri; o = r.mean((0, 1)); r = (r - o) * kon + o
    if notr: r = r / o * notr
    elif ort: r = r * (ort / o.mean())
    return r, np.dstack([m[..., 0], m[..., 1], q[..., 1]])
# bina duvarları: tek dizi doku (alttan üste katman 0..4)
kat = [al('plastered_wall', 512, .95, kon=.55, gri=.5), al('white_plaster_02', 512, .95, kon=.38, gri=.6), al('weathered_plank_siding', 512, 0, .5, 1.1), al('blue_painted_planks', 512, .92, kon=.8, gri=.5), al('stone_wall_04', 512, .92, gri=.35)]
yaz('duvar_renk', np.vstack([k[0] for k in kat])); yaz('duvar_nr', np.vstack([k[1] for k in kat]))
for ad, kay, n, o in (('kiremit', 'clay_roof_tiles_02', 1024, dict(ort=.40, kon=.85, gri=.32)), ('asfalt', 'asphalt_04', 1024, dict(ort=.42, kon=1.25, gri=.6)), ('parke', 'brick_pavement_03', 1024, dict(ort=.47, gri=.35, kon=.7)), ('beton', 'concrete_pavement_02', 1024, dict(ort=.6, gri=.4)), ('kabuk', 'bark_brown_02', 512, dict(ort=.4)), ('kabukcam', 'pine_bark', 512, dict(ort=.4)), ('tasduvar', 'rustic_stone_wall', 512, dict(ort=.52, gri=.3)), ('tahta', 'weathered_planks', 512, dict(ort=.5))):
    r, m = al(kay, n, **o); yaz(ad + '_renk', r); yaz(ad + '_nr', m)
# cephe atlası: nr'nin B kanalı 0 = duvar, .5 = parça, 1 = cam
def ac(ad): i = bpy.data.images.load(os.path.join(C, ad + '.png')); i.colorspace_settings.name = 'Non-Color'; a = np.empty(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); return a.reshape(i.size[1], i.size[0], 4)[..., :3]
if os.path.exists(os.path.join(C, 'cephe_normal.png')): n, o = ac('cephe_normal'), ac('cephe_oz'); yaz('cephe_nr', np.dstack([n[..., 0], n[..., 2], o[..., 0] * .5 + o[..., 2] * .5]))
# kaldırım taşı (2 m'lik kare, 20 cm taşlar) ve bordür (2 m, 1 m'lik taşlar): derzleri ve pahları burada üretilir, yüzeyi beton fotoğrafından gelir
def gurultu(R, n, k): a = R.random((k, k)); x = np.arange(n) * k / n; i = x.astype(int); f = x - i; f = f * f * (3 - 2 * f); a = a[i] * (1 - f[:, None]) + a[(i + 1) % k] * f[:, None]; return a[:, i] * (1 - f) + a[:, (i + 1) % k] * f
def kabart(H, m): gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) / (2 * m); gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) / (2 * m); L = np.sqrt(1 + gx * gx + gy * gy); return np.dstack([-gx / L * .5 + .5, -gy / L * .5 + .5])
R = np.random.default_rng(5); n = 1024; bt, bn = al('concrete_floor_02', n, 1., kon=.42, gri=.6)
X, Y = np.meshgrid((np.arange(n) + .5) / n * 10, (np.arange(n) + .5) / n * 10); i, j = X.astype(int), Y.astype(int); fx, fy = np.abs(X - i - .5) * .2, np.abs(Y - j - .5) * .2  # metre
dx, dy = np.maximum(fx - .083, 0), np.maximum(fy - .083, 0); kn = .0975 - .083 - np.hypot(dx, dy); taş = np.clip(kn / .002, 0, 1); H = np.clip(kn / .007, 0, 1) ** .6 * .006 + (R.random((10, 10)) * .0016)[j, i]
ton = (.86 + .24 * R.random((10, 10)))[j, i]; kir = (j == 0) | ((j == 3) & (i % 5 == 2)) | ((j == 5)); renk_ = np.where(kir[..., None], np.array([.52, .33, .275]), np.array([.545, .53, .50])) * ton[..., None]; leke = .88 + .22 * gurultu(R, n, 7) * (.6 + .4 * gurultu(R, n, 23))
yaz('kaldirim_renk', (renk_ * taş[..., None] + np.array([.27, .255, .225]) * (1 - taş[..., None])) * bt * leke[..., None]); yaz('kaldirim_nr', np.dstack([np.clip(kabart(H, 2 / n) + (bn[..., :2] - .5) * .5, 0, 1), .8 + .12 * (1 - taş)]))
w, h = 1024, 256; u = (np.arange(w) + .5) / w * 2; e = np.abs(u - np.round(u)); d = np.clip((e - .003) / .003, 0, 1)[None, :] * np.ones((h, 1)); H = np.clip((e - .002) / .012, 0, 1)[None, :] ** .6 * .008 * np.ones((h, 1)); to = np.where(u < 1, .95, 1.06)[None, :, None]; b2 = bt[:h]; lk = (.9 + .2 * gurultu(R, 1024, 9)[:h])[..., None]
yaz('bordur_renk', (np.array([.60, .59, .565]) * to * d[..., None] + .24 * (1 - d[..., None])) * b2 * lk); yaz('bordur_nr', np.dstack([np.clip(kabart(H, 2 / w) + (bn[:h, :, :2] - .5) * .7, 0, 1), .82 + 0 * d]))
r, m = al('rocky_trail', 1024, ort=.47, kon=.9); yaz('toprak_renk', r); yaz('toprak_nr', m)
