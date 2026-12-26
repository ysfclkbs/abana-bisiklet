# Trafik ve park araçları: gerçek ölçülü, markasız beş araç (iki hatchback, bir hafif ticari, bir yolcu minibüsü, bir açık kasalı kamyonet). Ön +z, sol +x, yer y=0, z=0 iki aksın ortası.
#   blender -b --factory-startup --python araclar/blender/oto.py -- golf|clio|doblo|minibus|kamyonet|ortak [--resim <klasör>]
# Her araç Toros gibi binilmeye hazırdır: govde, kapi_{on,arka}_{sol,sag} (menteşesinden döner; doblo'nun ve minibüsün arka kapısı geriye kayar; kamyonette yalnız ön kapılar vardır), her birinin camı (_cam) ve uzak eş (u).
# 'ortak': tekerler ve direksiyon. Sürücü köşesi (koltuk, pedal, direksiyon) her araçta Toros'takinin (0, DY, DZ) kaydırılmışıdır: aynı oturuş ve direksiyon çevirme duruşu hepsine uyar.
# Gövde düz kutu uzayında kurulup kesilir, en sonda bük() ile burun, kuyruk ve tavan kavisleri verilir; normaller kesilmemiş yüzeyden alınır.
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import tessellate_polygon
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
ARG = sys.argv[sys.argv.index('--') + 1:]; AD = ARG[0]; temiz(); sc = bpy.context.scene; pi = math.pi
MAL = ['boya', 'plastik', 'siyah', 'parlak', 'ic', 'ic2', 'doseme', 'krom', 'far', 'kirmizi', 'turuncu', 'lastik', 'plaka', 'tavan', 'cam', 'mercek', 'kmercek']; IX = {k: i for i, k in enumerate(MAL)}; CAMLAR = MAL[-3:]
RENK = dict(boya='#ffffff', plastik='#2b2d2f', siyah='#141516', parlak='#0b0c0e', ic='#26272a', ic2='#3a3b3e', doseme='#34363a', krom='#c9cdd0', far='#f3f6f5', kirmizi='#b01012', turuncu='#d9650f', lastik='#17181a', plaka='#f2f2ee', tavan='#a9a59b', cam='#141b1b', mercek='#eef4f6', kmercek='#8c0b0d')
# 4. kanal: pürüz ve tür kodu (bkz. ortak.kod, src/parca.ts); camlarda saydamlık. 'd.1' yalnız stop lambasıdır, oyunda frenle yanar
KOD = {k: kod(v) for k, v in dict(boya='t.2', plastik='d.7', siyah='d.5', parlak='d.04', ic='d.8', ic2='d.72', doseme='d.92', krom='m.2', far='d.05', kirmizi='d.1', turuncu='d.2', lastik='d.9', plaka='d.45', tavan='d.95').items()} | dict(cam=.46, mercek=.09, kmercek=.42)
yumus = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def ara(k):  # anahtarlardan geçen, taşmayan yumuşak eğri
    k = sorted(k); x = np.array([q[0] for q in k], float); y = np.array([q[1] for q in k], float); h = np.diff(x); d = np.diff(y) / h; m = np.r_[d[0], [0 if d[i] * d[i + 1] <= 0 else 2 * d[i] * d[i + 1] / (d[i] + d[i + 1]) for i in range(len(d) - 1)], d[-1]]
    def f(t):
        t = np.asarray(t, float); i = np.clip(np.searchsorted(x, t) - 1, 0, len(h) - 1); s = np.clip((t - x[i]) / h[i], 0, 1); return (2 * s**3 - 3 * s**2 + 1) * y[i] + (s**3 - 2 * s**2 + s) * h[i] * m[i] + (3 * s**2 - 2 * s**3) * y[i + 1] + (s**3 - s**2) * h[i] * m[i + 1]
    return f

# ================= araçların ölçüleri (m)
ARAC = dict(
 golf=dict(AKS=1.318, IZ=.768, TR=.316, ON=2.16, ARKA=-2.09, DY=.035, DZ=-.05, TAV=1.4, KUBBE=.05, SINIR=.255,
  EN=[(-2.09, .82), (-1.75, .868), (-1.2, .885), (0, .885), (1.2, .882), (1.7, .868), (2.16, .82)],
  OMUZ=[(-2.09, .935), (-1.6, .962), (-1, .952), (.4, .912), (.95, .892), (1.4, .862), (1.8, .812), (2.16, .738)],
  KAPUT=[(-2.09, .0), (.6, .02), (1.0, .06), (1.6, .058), (2.16, .025)], ALT=[(-2.09, .27), (-1.7, .22), (-.8, .175), (.8, .175), (1.7, .19), (2.16, .215)],
  ZF=[(.78, 1.27), (.98, 1.03), (1.12, .8), (1.28, .53), (1.4, .28), (1.5, .08)], ZR=[(.78, -2.085), (.96, -2.04), (1.1, -1.94), (1.28, -1.78), (1.38, -1.69), (1.5, -1.56)], W=[(.78, .85), (.95, .845), (1.1, .797), (1.28, .695), (1.38, .637), (1.5, .56)],
  KAPI=dict(on=[(.745, .235), (.79, .34), (.808, .6), (.805, .8), (.785, .94), (.715, .985), (.187, 1.357), (-.28, 1.374), (-.28, .235)], arka=[(-.28, .235), (-.28, 1.374), (-1.03, 1.357), (-1.17, 1.27), (-1.3, 1.02), (-1.28, .88), (-1.09, .66), (-.985, .51), (-.945, .4), (-.925, .235)]),
  YAN=[('on', [(.65, .957), (.17, 1.32), (-.213, 1.334), (-.213, .963)]), ('arka', [(-.327, .965), (-.327, 1.334), (-1.0, 1.32), (-1.1, 1.25), (-1.225, 1.0)])], DIREK=[(-.2, .95), (-.2, 1.348), (-.34, 1.348), (-.34, .952)],
  ONCAM=[(-.745, 1.0), (.745, 1.0), (.59, 1.36), (-.59, 1.36)], ARCAM=[(-.7, 1.02), (.7, 1.02), (.585, 1.315), (-.585, 1.315)],
  onk=(.26, 2.9, [(.18, .08), (.3, .015), (.44, 0), (.6, .008), (.72, .035), (.84, .1)]), ark=(.15, 2.5, [(.22, .05), (.36, .004), (.6, 0), (.69, .02), (.76, .06), (2, .06)]), yay=(.035, .03, -.3),
  far=[(.41, .612), (.41, .685), (.6, .728), (.97, .8), (.97, .7), (.72, .612)], stop=[(.4, .8), (.43, .885), (.97, .945), (.97, .785), (.62, .785)], plaka=(.47, .5), egzoz=(.5,)),
 clio=dict(AKS=1.2945, IZ=.753, TR=.31, ON=2.145, ARKA=-1.915, DY=.025, DZ=-.07, TAV=1.4, KUBBE=.05, SINIR=.235,
  EN=[(-1.915, .79), (-1.6, .845), (-1.15, .866), (0, .855), (1.15, .862), (1.65, .845), (2.145, .79)],
  OMUZ=[(-1.915, .955), (-1.5, .985), (-1, .97), (.4, .925), (.95, .902), (1.4, .878), (1.8, .838), (2.145, .772)],
  KAPUT=[(-1.915, .0), (.6, .02), (1.0, .065), (1.6, .062), (2.145, .025)], ALT=[(-1.915, .27), (-1.6, .21), (-.8, .175), (.8, .175), (1.7, .185), (2.145, .205)],
  ZF=[(.78, 1.26), (.98, 1.02), (1.12, .79), (1.28, .53), (1.41, .27), (1.5, .08)], ZR=[(.78, -1.88), (.96, -1.81), (1.1, -1.71), (1.28, -1.55), (1.39, -1.45), (1.5, -1.3)], W=[(.78, .83), (.95, .81), (1.1, .758), (1.28, .678), (1.38, .62), (1.5, .54)],
  KAPI=dict(on=[(.73, .235), (.77, .34), (.79, .6), (.79, .8), (.77, .945), (.7, .995), (.187, 1.357), (-.27, 1.374), (-.27, .235)], arka=[(-.27, .235), (-.27, 1.378), (-.8, 1.355), (-1.03, 1.19), (-1.135, 1.07), (-1.11, .9), (-1.0, .7), (-.935, .51), (-.897, .4), (-.875, .235)]),
  YAN=[('on', [(.655, .975), (.18, 1.322), (-.205, 1.336), (-.205, .975)]), ('arka', [(-.335, .985), (-.335, 1.336), (-.78, 1.314), (-.93, 1.2), (-.93, 1.03)])], DIREK=[(-.192, .965), (-.192, 1.35), (-.348, 1.35), (-.348, .965)],
  ONCAM=[(-.72, .99), (.72, .99), (.57, 1.355), (-.57, 1.355)], ARCAM=[(-.61, 1.01), (.61, 1.01), (.545, 1.29), (-.545, 1.29)],
  onk=(.27, 2.7, [(.18, .09), (.3, .015), (.44, 0), (.6, .01), (.72, .035), (.86, .11)]), ark=(.17, 2.5, [(.22, .05), (.36, .0), (.5, .0), (.66, .012), (.78, .02), (2, .035)]), yay=(.04, .08, -.2),
  far=[(.43, .66), (.43, .728), (.6, .79), (.97, .885), (.97, .775), (.72, .655)], stop=[(.4, .775), (.4, .838), (.97, .905), (.97, .775), (.62, .75)], plaka=(.345, .37), egzoz=()),
 doblo=dict(AKS=1.378, IZ=.76, TR=.317, ON=2.24, ARKA=-2.16, DY=.16, DZ=.12, TAV=1.775, KUBBE=.045, SINIR=.3,
  EN=[(-2.16, .872), (-1.9, .892), (-1.2, .9), (0, .9), (1.2, .895), (1.75, .876), (2.24, .82)],
  OMUZ=[(-2.16, 1.03), (-1, 1.03), (.6, 1.012), (1.1, .998), (1.5, .955), (1.92, .875), (2.24, .785)],
  KAPUT=[(-2.16, .0), (.8, .02), (1.2, .06), (1.7, .06), (2.24, .025)], ALT=[(-2.16, .33), (-1.7, .27), (-.8, .23), (.8, .23), (1.7, .24), (2.24, .26)],
  ZF=[(.9, 1.45), (1.07, 1.27), (1.25, 1.06), (1.45, .82), (1.62, .61), (1.78, .4), (1.9, .25)], ZR=[(.9, -2.15), (1.2, -2.14), (1.5, -2.12), (1.7, -2.085), (1.9, -2.03)], W=[(.9, .87), (1.1, .855), (1.4, .81), (1.65, .755), (1.8, .705), (1.9, .66)],
  KAPI=dict(on=[(.815, .285), (.855, .4), (.872, .64), (.868, .88), (.845, 1.04), (.8, 1.1), (.46, 1.69), (-.33, 1.715), (-.33, .285)], arka=[(-.33, .285), (-.33, 1.715), (-1.22, 1.71), (-1.235, .84), (-1.11, .66), (-1.022, .52), (-.982, .4), (-.965, .285)]),
  YAN=[('on', [(.735, 1.085), (.415, 1.635), (-.262, 1.658), (-.262, 1.085)]), ('arka', [(-.4, 1.085), (-.4, 1.658), (-1.15, 1.652), (-1.15, 1.085)]), ('govde', [(-1.3, 1.085), (-1.3, 1.65), (-1.84, 1.625), (-1.89, 1.085)])], DIREK=[(-.25, 1.07), (-.25, 1.672), (-.412, 1.672), (-.412, 1.07)],
  ONCAM=[(-.765, 1.085), (.765, 1.085), (.62, 1.685), (-.62, 1.685)], ARCAM=[(-.68, 1.12), (.68, 1.12), (.6, 1.63), (-.6, 1.63)],
  onk=(.27, 2.6, [(.2, .08), (.34, .01), (.5, 0), (.64, .015), (.8, .07), (.95, .14)]), ark=(.06, 3, [(.26, .04), (.4, 0), (.62, 0), (.7, .035), (2, .035)]), yay=(.03, .015, -.6),
  far=[(.43, .7), (.43, .79), (.6, .885), (.98, .985), (.98, .83), (.74, .695)], stop=[(.745, .86), (.745, 1.36), (.98, 1.38), (.98, .84)], plaka=(.58, .8), egzoz=(.5,)),
 # uzun, yüksek tavanlı yolcu minibüsü; oturma yeri (DY, DZ) kadar yukarıda ve önde, ikinci sıra DZR kadar
 minibus=dict(AKS=1.875, IZ=.865, TR=.35, ON=2.9, ARKA=-3.08, DY=.38, DZ=1.0, DZR=.75, TAV=2.48, KUBBE=.05, SINIR=.5,
  EN=[(-3.08, .965), (-2.8, .985), (-2, .995), (0, .995), (1.5, .99), (2.1, .968), (2.9, .9)],
  OMUZ=[(-3.08, 1.25), (0, 1.25), (1.4, 1.245), (1.9, 1.23), (2.3, 1.195), (2.6, 1.14), (2.9, 1.045)],
  KAPUT=[(-3.08, .0), (1.4, .02), (1.9, .07), (2.4, .075), (2.9, .04)], ALT=[(-3.08, .42), (-2.4, .36), (-1.2, .315), (1.2, .315), (2.3, .315), (2.9, .33)],
  ZF=[(1.1, 2.38), (1.25, 2.22), (1.4, 2.06), (1.7, 1.76), (2.04, 1.44), (2.22, 1.2), (2.38, .92), (2.5, .62), (2.6, .35)], ZR=[(1.1, -3.075), (1.5, -3.065), (2.0, -3.04), (2.35, -3.0), (2.6, -2.95)], W=[(1.1, .975), (1.4, .958), (1.8, .925), (2.15, .885), (2.4, .84), (2.6, .79)],
  KAPI=dict(on=[(1.385, .36), (1.405, .5), (1.45, .72), (1.49, .9), (1.49, 1.25), (1.45, 1.36), (1.075, 2.03), (.55, 2.06), (.55, .36)], arka=[(.55, .36), (.55, 2.06), (-.55, 2.06), (-.55, .36)]),
  YAN=[('on', [(1.375, 1.35), (1.035, 1.975), (.67, 1.99), (.67, 1.35)]), ('arka', [(.42, 1.35), (.42, 1.99), (-.44, 1.99), (-.44, 1.35)]), ('govde', [(-.67, 1.35), (-.67, 1.99), (-1.73, 1.985), (-1.73, 1.35)]), ('govde', [(-1.87, 1.35), (-1.87, 1.985), (-2.79, 1.965), (-2.82, 1.35)])],
  DIREK=[(.662, 1.337), (.662, 2.003), (.428, 2.003), (.428, 1.337)], DIREK2=[[(-.448, 1.337), (-.448, 2.003), (-.662, 2.003), (-.662, 1.337)], [(-1.738, 1.337), (-1.738, 1.998), (-1.862, 1.998), (-1.862, 1.337)]],
  ONCAM=[(-.865, 1.36), (.865, 1.36), (.735, 2.04), (-.735, 2.04)], ARCAM=[(-.77, 1.38), (.77, 1.38), (.72, 1.98), (-.72, 1.98)],
  onk=(.3, 2.7, [(.2, .06), (.36, .0), (.62, 0), (.8, .015), (.92, .05), (1.0, .085)]), ark=(.05, 3, [(.3, .03), (.45, 0), (.7, 0), (.8, .02), (2, .02)]), yay=(.0045, .012, 0.),
  far=[(.55, .78), (.54, .86), (.66, .965), (1.07, 1.1), (1.07, .92), (.82, .8)], stop=[(.835, 1.0), (.835, 1.52), (1.08, 1.54), (1.08, .98)], plaka=(.47, 1.02), egzoz=(.55,)),
 # açık kasalı kamyonet: gövde ve kabin ARKA'da biter, kasa ve şasi (KASA: ön, arka, yarı en, taban, kapak üstü) ardına eklenir; arka kapısı yok
 kamyonet=dict(AKS=1.55, IZ=.8, TR=.335, ON=2.4, ARKA=-.2, DY=.28, DZ=.42, TAV=1.94, KUBBE=.045, SINIR=.42, KASA=(-.3, -2.78, .975, .86, 1.23),
  EN=[(-.2, .93), (0, .935), (1.2, .93), (1.75, .915), (2.4, .86)], OMUZ=[(-.2, 1.14), (.6, 1.135), (1.2, 1.12), (1.6, 1.09), (2.0, 1.02), (2.4, .92)],
  KAPUT=[(-.2, .0), (1.2, .02), (1.55, .06), (2.0, .065), (2.4, .03)], ALT=[(-.2, .32), (1.0, .3), (2.0, .3), (2.4, .31)],
  ZF=[(1.0, 1.78), (1.17, 1.58), (1.4, 1.34), (1.6, 1.12), (1.78, .92), (1.92, .74), (2.05, .55)], ZR=[(1.0, -.2), (1.4, -.195), (1.7, -.18), (1.9, -.15), (2.05, -.11)], W=[(1.0, .91), (1.2, .9), (1.5, .858), (1.75, .8), (1.92, .75), (2.05, .7)],
  KAPI=dict(on=[(1.12, .345), (1.14, .45), (1.16, .68), (1.158, .95), (1.15, 1.13), (1.12, 1.22), (.62, 1.815), (-.05, 1.84), (-.05, .345)]),
  YAN=[('on', [(1.03, 1.2), (.575, 1.75), (.04, 1.775), (.04, 1.2)])], DIREK=[(.032, 1.187), (.032, 1.788), (-.035, 1.788), (-.035, 1.187)], DIREK2=[],
  ONCAM=[(-.79, 1.2), (.79, 1.2), (.655, 1.8), (-.655, 1.8)], ARCAM=[(-.62, 1.3), (.62, 1.3), (.58, 1.7), (-.58, 1.7)],
  onk=(.27, 2.6, [(.2, .07), (.34, .005), (.55, 0), (.75, .015), (.88, .06), (1.0, .12)]), ark=(0, 3, [(.2, 0), (2, 0)]), yay=(.004, 0, 0.),
  far=[(.5, .73), (.5, .82), (.66, .91), (1.02, 1.0), (1.02, .84), (.8, .725)], egzoz=()))

# ================= ortak parçalar: tekerler ve direksiyon
def don_teker(tur, y=True, R=.316, w=.2):
    """Dışı +x'e bakan teker, göbeği başlangıçta"""
    o = Orgu(); n = 40 if y else 12; h = w / 2
    if not y: o.torna([(0, -h), (R * .95, -h), (R, -h * .6), (R, h * .6), (R * .95, h), (R * .68, h)], RENK['lastik'], 'd.9', n); o.torna([(R * .68, h), (R * .64, h * .9), (0, h * .95)], '#8d9194', 'm.4', n); return o
    o.torna([(.2, -h * .9), (.222, -h), (.262, -h * 1.04), (.295, -h * .97), (.31, -h * .8), (R, -h * .55), (R, h * .55), (.31, h * .8), (.295, h * .97), (.262, h * 1.04), (.222, h), (.203, h * .9)], RENK['lastik'], 'd.9', n)
    for x in (-.045, -.015, .015, .045): o.torna([(R + .0006, x - .0045), (R - .004, x - .0025), (R - .004, x + .0025), (R + .0006, x + .0045)], '#0a0a0b', 'd.97', n)
    o.torna([(.197, h * .3), (.2, -h * .8)][::-1], '#6f7376', 'm.5', n); o.torna([(0, -.012), (.2, -.012)][::-1], '#131415', 'd.9', 24)  # jantın iç çeperi, arkası
    o.torna([(.145, .0), (.145, .012), (.07, .014), (0, .016)], '#77797a', 'm.45', 32); o.kutu((.012, .11, .06), (.05, .09, .06), '#4a4c4e', 'm.6', .01, don('x', .5))  # disk ve kaliper
    c, m = ('#c2c6c9', 'm.28') if tur == 'alasim' else ('#a9adb0', 'm.4')
    o.torna([(.2, h * .9), (.207, h * .98), (.2035, h * 1.04), (.196, h * 1.0), (.19, h * .82), (.186, h * .4)], c, m, n)
    if tur == 'alasim':
        for k in range(5):
            a = k * 2 * pi / 5; u = A(0, math.cos(a), math.sin(a)); v = A(0, -math.sin(a), math.cos(a))
            for q in (-1, 1): o.tup([A(.07, 0, 0) + u * .035 + v * q * .008, A(.076, 0, 0) + u * .09 + v * q * .017, A(.083, 0, 0) + u * .15 + v * q * .029, A(.088, 0, 0) + u * .194 + v * q * .041], [.017, .0145, .0125, .0135], c, m, 6, yassi=(1.25, .85), yukari=(1, 0, 0))
        o.torna([(.05, .055), (.05, .078), (.042, .085), (.03, .083), (.028, .088), (0, .089)], c, m, 20); [o.cubuk((.075, .038 * math.cos(a), .038 * math.sin(a)), (.0845, .038 * math.cos(a), .038 * math.sin(a)), .0055, '#3a3c3e', 'm.5', 6) for a in np.arange(5) * 2 * pi / 5 + pi / 5]
    else:  # çelik jantta kapak: yedi geniş kol, aralarında delik
        o.torna([(.19, .072), (.15, .082), (.09, .085), (.045, .09), (.04, .095), (0, .096)], c, m, 42)
        for k in range(9): a = k * 2 * pi / 9; o.kutu((.0815, .148 * math.cos(a), .148 * math.sin(a)), (.014, .05, .026), '#0e0f10', 'd.8', .004, don('x', a))
    return o
EGIM = .5
def direksiyon():
    o = Orgu(); n = 44; t = np.linspace(0, 2 * pi, n, endpoint=False); o.tup([(.19 * math.cos(q), .19 * math.sin(q), 0) for q in t], .0155, RENK['siyah'], 'd.6', 8, kapali=True)
    o.kure((0, -.002, .012), (.073, .062, .026), '#1b1c1e', 'd.55', 18, 10); o.torna([(.017, -.0155), (.015, -.0175), (0, -.0175)][::-1], RENK['krom'], 'm.3', 16, 'z')
    for a, g in ((.03, .019), (pi - .03, .019), (-pi / 2, .026)):
        p = [A(.05 * math.cos(a), .05 * math.sin(a), .016), A(.12 * math.cos(a), .12 * math.sin(a), .012), A(.184 * math.cos(a), .184 * math.sin(a), .002)]; o.tup(p, [.02, .016, .015], '#202123', 'd.55', 8, yassi=(.5, g / .016), yukari=(0, 0, 1))
    for s in (-1, 1): o.kutu((s * .103, .004, .001), (.045, .022, .01), '#0e0f10', 'd.35', .004)
    o.cubuk((0, 0, .02), (0, 0, .19), .022, RENK['siyah'], 'd.6', 12); return o
if AD == 'ortak':
    l = [parca('teker_alasim', don_teker('alasim'), .1, .7), parca('teker_kapak', don_teker('kapak'), .1, .7), parca('teker_alasim_u', don_teker('alasim', False), 0), parca('teker_kapak_u', don_teker('kapak', False), 0), parca('direksiyon', direksiyon(), .1, .6)]
    for o in l[:2]: k = uzak(o, .24); k.name = o.name + '_o'; l.append(k)
    print({o.name: ucgen([o]) for o in l}); disa('oto_ortak', l, True)
    if '--resim' in ARG: d = ARG[ARG.index('--resim') + 1]; [o.location.__setitem__(slice(None), ((i - 1) * .7, 0, .35)) for i, o in enumerate((l[0], l[1], l[4]))]; goruntu(d + '/ortak.png', [l[0], l[1], l[4]], (3.2, .7, .9), (0, .33, 0), en=1300, boy=620, mercek=60)
    sys.exit()

# ================= gövde
S = ARAC[AD]; globals().update({k: ara(S[k]) for k in ('EN', 'OMUZ', 'KAPUT', 'ALT', 'ZF', 'ZR', 'W')}); AKS, TR, ONZ, ARZ, DY, DZ, TAV, KAPI, SINIR = (S[k] for k in ('AKS', 'TR', 'ON', 'ARKA', 'DY', 'DZ', 'TAV', 'KAPI', 'SINIR')); IZ = S['IZ']; KICI = EN(0) - .14; VAN = AD in ('doblo', 'minibus'); MINI = AD == 'minibus'; KAMY = AD == 'kamyonet'; VAN |= KAMY; KEMI = .02 if not MINI else .08  # KEMI: tekerlek yuvasının iç yüzü
mats = {k: malzeme(k, .5) for k in MAL}
onE, onP, onY = S['onk'][0], S['onk'][1], ara(S['onk'][2]); arE, arP, arY = S['ark'][0], S['ark'][1], ara(S['ark'][2]); yOn, yAr, yMer = S['yay']; ENB = max(q[1] for q in S['EN'])
def buk(v):  # kutu uzayından gerçek biçime: burnun ve kuyruğun önden bakıştaki kavsi, yandan bakıştaki profili, tavanın yayı
    v = np.array(v, float); x, y, z = v[:, 0].copy(), v[:, 1].copy(), v[:, 2].copy(); u = np.minimum(1.1, np.abs(x) / ENB); s = yumus(AKS + .27, ONZ - .03, z); r = yumus(ARZ + (.42 if not VAN else .16), ARZ + .03, z)
    v[:, 2] = z - s * (onE * u ** onP + onY(np.clip(y, .15, 1))) + r * (arE * u ** arP + arY(np.clip(y, .15, 1.5))); d = z - yMer; k = yumus(OMUZ(0) + .1, TAV, y); v[:, 1] = y - k * np.where(d > 0, yOn * (d / (.35 - yMer)) ** 2, yAr * (d / (ARZ + .35 - yMer)) ** 2); return v
def yuvarla(p, r, seg=4):
    o = [A(*p[0])]
    for i in range(1, len(p) - 1):
        a, b, c = A(*p[i - 1]), A(*p[i]), A(*p[i + 1]); u, w = birim(a - b), birim(c - b); d = min(r[i], np.linalg.norm(a - b) * .48, np.linalg.norm(c - b) * .48); s, e = b + u * d, b + w * d
        for k in range(seg + 1): t = k / seg; o.append(s * (1 - t)**2 + b * 2 * t * (1 - t) + e * t * t)
    return o + [A(*p[-1])]
# yan yüzün profili: (alttan omuza oran, dışa pay). Marşpiyel çıkıntısı, kapının içbükeyi, kapı kolu hizasındaki sert çizgi
YANP = [(0, -.012), (.1, .002), (.17, .003), (.27, -.004), (.42, -.003), (.56, .001), (.68, -.003), (.76, -.01), (.815, -.007), (.84, .006), (.9, .002), (1, -.016)] if not VAN else [(0, -.012), (.12, .0), (.3, .004), (.45, .002), (.52, -.006), (.7, -.004), (.84, .001), (.87, .004), (.93, -.002), (1, -.014)]
def kesit(z, d=0.):
    x, y1, y0 = float(EN(z)) - d, float(OMUZ(z)) - d, float(ALT(z)) + d; ust = float(KAPUT(z)); a = y0 + .075; cam = .013 * (math.exp(-((z - AKS) / .4)**2) + math.exp(-((z + AKS) / .4)**2)); q = [(0, y0), (x - .3, y0), (x - .12, y0), (x - .06, y0 + .012), (x - .03, y0 + .04)]
    for t, p in YANP: q.append((x + p + cam * math.sin(min(1, t * 1.15) * pi), a + (y1 - a) * t))
    q += [(x - .024, y1 + .012), (x - .04, y1 + .021 + ust * .02), (x - .07, y1 + .028 + ust * .08)]; X, Y = x - .115, y1 + .031 + ust * .16
    for t in np.linspace(1, 0, 9): q.append((X * t, Y + ust * .84 * (1 - t * t)))
    return np.array(q)
YT = 5 + len(YANP)
def ag(H, mat, uc=0):  # halkalardan katı; uçlar içe doğru küçülen halkalarla kapanır
    H = [np.array(h, float) for h in H]
    if uc: a, b = H[0], H[-1]; q = [1 - (i + 1) / (uc + 1) for i in range(uc)]; H = [a.mean(0) + (a - a.mean(0)) * t for t in q[::-1]] + H + [b.mean(0) + (b - b.mean(0)) * t for t in q]
    H = np.array(H); m, n = H.shape[:2]; V = [tuple(p) for h in H for p in h]; F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
    for i, t in ((0, 1), (m - 1, 0)): c = len(V); V.append(tuple(H[i].mean(0))); F += [((i * n + (k + 1) % n, i * n + k, c) if t else (i * n + k, i * n + (k + 1) % n, c)) for k in range(n)]
    hac = sum(np.dot(V[q[0]], np.cross(V[q[i]], V[q[i + 1]])) for q in F for i in range(1, len(q) - 1)); F = F if hac > 0 else [q[::-1] for q in F]
    me = bpy.data.meshes.new('k'); me.from_pydata(V, [], F); [me.materials.append(mats[q]) for q in MAL]; me.polygons.foreach_set('material_index', [IX[mat]] * len(F)); ob = bpy.data.objects.new('k', me); sc.collection.objects.link(ob); return ob
def govde(d=0., mat='boya'):
    U = ((0, .055), (.008, .028), (.024, .009), (.05, 0)); iz = sorted({round(float(q), 4) for a, b, n in ((ARZ + .085, -AKS - .4, 7), (-AKS - .36, -AKS + .36, 11), (-AKS + .42 if not KAMY else ARZ + .085, AKS - .42, 9), (AKS - .36, AKS + .36, 11), (AKS + .4, ONZ - .085, 9))[2 * KAMY:] for q in np.linspace(a, b, n)})
    Z = [(ARZ + d + a, e) for a, e in U] + [(z, 0) for z in iz] + [(ONZ - d - a, e) for a, e in U[::-1]]; H = []
    for z, e in Z: k = kesit(z, d + e); H.append([(x, y, z) for x, y in k] + [(-x, y, z) for x, y in k[-2:0:-1]])
    return ag(H, mat, 7)
ONK, ARK = (.2, .15) if not VAN else (.17, .05)  # camların önden ve arkadan bakıştaki kavsi
DAR = lambda z: 1 - dict(golf=.035, clio=.05, doblo=0, minibus=0, kamyonet=0)[AD] * (1 - yumus(ARZ + .1, -.4, z))
def halka(y, ic, d):
    w, f, r = float(W(y)) - ic - d, float(ZF(y)) - ic * 1.6 - d * 1.6, float(ZR(y)) + ic * 1.3 + d * 1.3; q = []; g = (f - ONK - .02) - (r + ARK + .02)
    xs = [0, .15, .3, .45, .6, .73, .83, .91, .965]; q += [(w * t, f - ONK * t ** 2.4) for t in xs]; q += [tuple(p) for p in yuvarla([(w * .965, f - ONK * .92), (w, f - ONK - .035), (w, f - ONK - .1)], [0, .05, 0], 3)[1:-1]]
    q += [(w, f - ONK - .1 - (g - .16) * t) for t in np.linspace(0, 1, 24)]; q += [tuple(p) for p in yuvarla([(w, r + ARK + .1), (w, r + ARK + .035), (w * .965, r + ARK * .92)], [0, .05, 0], 3)[1:-1]]; q += [(w * t, r + ARK * t ** 2.4) for t in xs[::-1]]
    q = np.array(q); q[:, 0] *= DAR(q[:, 1]); return [(x, z) for x, z in q] + [(-x, z) for x, z in q[-2:0:-1]]
KALT = float(OMUZ(0)) - .11
def kabin(d=0., mat='boya', alt=None):
    H = [[(x, y, z) for x, z in halka(y, 0, d)] for y in np.linspace(KALT if alt is None else alt, TAV - .06, 11)]
    for dy, ic in ((-.04, .004), (-.021, .014), (-.007, .03), (.003, .055)): H.append([(x, TAV + dy - d, z) for x, z in halka(TAV + dy, ic, d)])
    s = np.array(H[-1]); c = s.mean(0)
    for t in (.86, .68, .46, .22): q = c + (s - c) * t; q[:, 1] = TAV + .003 - d + S['KUBBE'] * .9 * (1 - t * t); H.append([tuple(p) for p in q])
    return ag(H, mat)
def prizma(p, eksen, a, b, mat, seg=4, r=.035):  # köşeleri yuvarlak prizma; eksen 'x': p=(z,y), 'z': p=(x,y), 'y': p=(x,z)
    n = len(p); q = []
    for i in range(n): q += yuvarla([p[i - 1], p[i], p[(i + 1) % n]], [0, r[i] if isinstance(r, (list, tuple)) else r, 0], seg)[1:-1]
    f = {'x': lambda u, v, t: (t, v, u), 'z': lambda u, v, t: (u, v, t), 'y': lambda u, v, t: (u, t, v)}[eksen]; return ag([[f(u, v, t) for u, v in q] for t in (a, b)], mat)
def yol(p, eksen, a, b, mat='siyah', g=.0055, kapali=False):  # çizgi boyunca ince kesici
    p = [A(*q) for q in p]; m = len(p); s, t = [], []
    if kapali: return mantik(prizma([tuple(q) for q in p], eksen, a, b, mat, 3, .02), prizma(genislet([tuple(q) for q in p], -g), eksen, a * .9, b * 1.1, mat, 3, .017))
    for i in range(m): d = birim(p[min(i + 1, m - 1)] - p[max(i - 1, 0)]); n = A(-d[1], d[0]) * g / 2; s.append(p[i] + n); t.append(p[i] - n)
    f = {'x': lambda u, v, k: (k, v, u), 'z': lambda u, v, k: (u, v, k), 'y': lambda u, v, k: (u, k, v)}[eksen]; q = s + t[::-1]; return ag([[f(u, v, k) for u, v in q] for k in (a, b)], mat)
def mantik(o, l, tur='DIFFERENCE'):
    l = l if isinstance(l, list) else [l]
    for c in ('MANIFOLD', 'EXACT'):
        for k in l: m = o.modifiers.new('b', 'BOOLEAN'); m.operation = tur; m.solver = c; m.object = k; m.material_mode = 'INDEX'
        dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); bm = bmesh.new(); bm.from_mesh(me); iyi = len(bm.faces) and all(e.is_manifold for e in bm.edges); bm.free()
        if iyi: break
        print('YEDEK', c, len(me.polygons), len(l))
    o.data = me
    for k in l: bpy.data.objects.remove(k)
    assert len(o.data.polygons), 'boş kesim'
    return o
def genislet(p, d):
    p = [A(*q) for q in p]; n = len(p); al = sum(p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1] for i in range(n)); o = []
    for i in range(n): a, b = birim(p[i] - p[i - 1]), birim(p[(i + 1) % n] - p[i]); s = 1 if al > 0 else -1; na, nb = A(a[1], -a[0]) * s, A(b[1], -b[0]) * s; m = birim(na + nb); o.append(tuple(p[i] + m * d / max(.35, m @ na)))
    return o
def esle(o): k = o.copy(); k.data = o.data.copy(); sc.collection.objects.link(k); return k
def esay(o):  # x'te aynası
    k = esle(o); v = koseler(k.data); v[:, 0] *= -1; k.data.vertices.foreach_set('co', v.ravel()); k.data.flip_normals(); k.data.update(); return k
def koseler(me): a = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', a); return a.reshape(-1, 3)
ayna = lambda p, s: [(q[0] * s, q[1]) for q in p]

YON = [('sol', 1), ('sag', -1)]; duz_g, duz_k = govde(), kabin(); G, KB = esle(duz_g), esle(duz_k); kes = []; KEM = TR + .052; KY = TR + .012; cam, kapi_g, kapi_k = [], {}, {}
for z in (AKS, -AKS)[:2 - KAMY]:
    for s in (-1, 1): kes.append(prizma([(z + KEM * math.cos(a), KY + KEM * math.sin(a)) for a in np.linspace(-.6, pi + .6, 30)], 'x', s * (.5 + KEMI), s * 1.1, 'siyah', 1, .001))
TABAN = .318 + DY; CX = KICI - .035
OA = ARZ + (.2 if not KAMY else .04); oda = prizma([(-CX, OA), (CX, OA), (CX, .9 + DZ), (-CX, .9 + DZ)], 'y', TABAN - .008, 1.6 if VAN else 1.25, 'ic', 3, .06)
mantik(oda, [prizma([(-AKS + (KEM + .03) * math.cos(a), KY + (KEM + .03) * math.sin(a)) for a in np.linspace(-.6, pi + .6, 24)], 'x', s * (.47 + KEMI), s * 1.1, 'ic', 1, .001) for s in (-1, 1)] + [prizma([(AKS + (KEM + .03) * math.cos(a), KY + (KEM + .03) * math.sin(a)) for a in np.linspace(-.6, pi + .6, 24)], 'x', s * (.47 + KEMI), s * 1.1, 'ic', 1, .001) for s in (-1, 1)]); kes.append(oda)
ACIK = {k: [(z, max(y, TABAN + .035)) for z, y in genislet(v, -.05)] for k, v in KAPI.items()}
KUSAK = [(.735, .258), (.2, .3), (-.27, .372), (-.62, .35), (-.83, .275), (-.82, .25)]
for k, c in KAPI.items():
    for ad, s in YON:
        x = esle(duz_g); AD == 'clio' and mantik(x, mantik(prizma(KUSAK, 'x', s * KICI, s * 1.1, 'plastik', 3, .02), govde(.004, 'plastik'))); mantik(x, prizma(genislet(c, -.0025), 'x', s * KICI, s * 1.1, 'boya', 2, .006), 'INTERSECT'); kapi_g[k + '_' + ad] = x
        kes += [prizma(genislet(c, .0025 if k == 'on' else .0018), 'x', s * KICI, s * 1.1, 'siyah', 2, .006), prizma(ACIK[k], 'x', s * .6, s * (.8 if not MINI else .9), 'siyah', 3, .05)]
YAK = dict(golf=.24, clio=.2, doblo=.18, minibus=.18, kamyonet=.18)[AD]  # stopun yandan sarma boyu
def oyuk(p, d, on=True, mat='siyah', r=.012, hedef=None, seg=3):  # ön ya da arka yüzde, yüzeyi izleyen sığ oyuk
    z = (ONZ - .45, ONZ + .1) if on else (ARZ + YAK, ARZ - .1); f = prizma(p, 'z', *z, mat, seg, r); (hedef if hedef is not None else kes).append(mantik(f, govde(d, mat)))
def derin(p, d, on=True, mat='siyah', r=.012): kes.append(prizma(p, 'z', ONZ - d if on else ARZ + d, ONZ + .1 if on else ARZ - .1, mat, 3, r))
def kabuk(p, d0, d1, mat, on=True, r=.012, f=None, parca='govde'):  # yüzeyi izleyen ince saydam kapak
    f = f or govde; z = (ONZ - .303, ONZ + .1) if on else (ARZ + YAK + .003, ARZ - .1); c = prizma(p, 'z', *z, mat, 3, r); mantik(c, f(d0, mat), 'INTERSECT'); mantik(c, f(d1, mat)); cam.append((c, parca))
for s in (-1,):  # far çukuru ve merceği, stoplar; sol yarı sağın aynasıdır
    k0, c0 = len(kes), len(cam); F_ = ayna(S['far'], s); kes.append(mantik(prizma(F_, 'z', ONZ - .3, ONZ + .1, 'parlak', 3, .012), govde(.05, 'parlak'))); kabuk(F_, .0005, .006, 'mercek')
    if not KAMY: T_ = ayna(S['stop'], s); oyuk(T_, .016, False, 'kirmizi'); kabuk(T_, .0005, .006, 'kmercek', False)
    kes += [esay(o) for o in kes[k0:]]; cam += [(esay(o), k) for o, k in cam[c0:]]

def hat(p, eksen, a, b, d=.009): kes.append(mantik(yol(p, eksen, a, b), govde(d, 'siyah')))
if AD == 'golf':
    derin([(-.405, .616), (.405, .616), (.405, .683), (-.405, .683)], .06, r=.006); derin([(-.5, .245), (.5, .245), (.55, .365), (-.55, .365)], .07)
    for s in (-1, 1): derin(ayna([(.6, .25), (.79, .275), (.79, .365), (.62, .375)], s), .16)
    for s in (-1, 1): hat([(s * .7, .95), (s * .695, 1.5), (s * .665, 1.85), (s * .64, 2.02)], 'y', .6, 1.2); hat([(s * .66, .97), (s * .665, .8), (s * .66, .735)], 'z', ARZ + .4, ARZ - .1); hat([(AKS + .33, .55), (ONZ - .3, .62)], 'x', s * .7, s * 1.); hat([(-AKS - .3, .59), (ARZ + .1, .73)], 'x', s * .7, s * 1.)
    hat([(-.66, 2.045), (.66, 2.045)], 'y', .6, 1.2); hat([(-.87, .735), (.87, .735)], 'z', ARZ + .4, ARZ - .1); oyuk([(-.58, .235), (.58, .235), (.54, .325), (-.54, .325)], .02, False)
elif AD == 'clio':
    derin([(-.44, .69), (-.17, .668), (-.08, .59), (.08, .59), (.17, .668), (.44, .69), (.44, .73), (.15, .728), (.09, .762), (-.09, .762), (-.15, .728), (-.44, .73)], .06, r=.012); derin([(-.6, .265), (.6, .265), (.73, .35), (.66, .455), (-.66, .455), (-.73, .35)], .07, r=.03)
    for s in (-1, 1): hat([(s * .69, .95), (s * .685, 1.45), (s * .655, 1.8), (s * .6, 2.03)], 'y', .6, 1.2); hat([(AKS + .33, .55), (ONZ - .3, .65)], 'x', s * .7, s * 1.); hat([(-AKS - .3, .58), (ARZ + .22, .745)], 'x', s * .7, s * 1.); hat([(s * .63, 1.0), (s * .6, .84), (s * .56, .7), (s * .5, .628)], 'z', ARZ + .4, ARZ - .1)
    hat([(-.605, 2.055), (.605, 2.055)], 'y', .6, 1.2); hat([(-.5, .628), (.5, .628)], 'z', ARZ + .4, ARZ - .1); oyuk([(-.6, .22), (.6, .22), (.74, .3), (.66, .455), (-.66, .455), (-.74, .3)], .012, False, r=.03)
elif MINI:
    kes.append(mantik(prizma([(-1.1, .2), (1.1, .2), (1.1, .6), (.62, .63), (-.62, .63), (-1.1, .6)], 'z', AKS + .2, ONZ + .1, 'plastik', 3, .02), govde(.004, 'plastik')))  # siyah alt tampon
    derin([(-.36, .575), (.36, .575), (.5, .74), (.42, .935), (-.42, .935), (-.5, .74)], .06, r=.03); derin([(-.62, .345), (.62, .345), (.66, .4), (-.66, .4)], .07, r=.015); oyuk([(-.34, .41), (.34, .41), (.34, .53), (-.34, .53)], .01, mat='plastik')
    for s in (-1, 1): derin(ayna([(.7, .36), (.86, .38), (.86, .5), (.72, .5)], s), .12)
    for s in (-1, 1): hat([(s * .8, 1.5), (s * .8, 2.1), (s * .75, 2.5), (s * .7, 2.74)], 'y', .8, 1.5); hat([(s * .83, 1.4), (s * .83, .62)], 'z', ARZ + .4, ARZ - .1); hat([(-.58, 1.13), (-2.98, 1.13)], 'x', s * .7, s * 1.1, .012); hat([(-AKS - .4, .62), (ARZ + .1, .62)], 'x', s * .7, s * 1.1)
    hat([(-.7, 2.74), (.7, 2.74)], 'y', .8, 1.5); hat([(-.99, .62), (.99, .62)], 'z', ARZ + .4, ARZ - .1); hat([(0, 1.4), (0, .62)], 'z', ARZ + .4, ARZ - .1); oyuk([(-.34, .94), (.34, .94), (.34, 1.11), (-.34, 1.11)], .015, False, 'boya', .02)
elif KAMY:
    kes.append(mantik(prizma([(-1.1, .2), (1.1, .2), (1.1, .585), (-1.1, .585)], 'z', AKS + .2, ONZ + .1, 'plastik', 3, .02), govde(.004, 'plastik')))  # koyu gri tampon
    derin([(-.4, .715), (.4, .715), (.43, .85), (-.43, .85)], .06, r=.02); derin([(-.52, .37), (.52, .37), (.48, .52), (-.48, .52)], .07, r=.02)
    for s in (-1, 1): derin(ayna([(.64, .38), (.8, .4), (.8, .5), (.67, .5)], s), .14)
    for s in (-1, 1): hat([(s * .76, 1.35), (s * .755, 1.75), (s * .71, 2.05), (s * .66, 2.24)], 'y', .7, 1.4)
    hat([(-.66, 2.25), (.66, 2.25)], 'y', .7, 1.4)
else:
    derin([(-.4, .715), (.4, .715), (.4, .79), (-.4, .79)], .06, r=.012); derin([(-.58, .34), (.58, .34), (.52, .51), (-.52, .51)], .07)
    for s in (-1, 1): derin(ayna([(.65, .35), (.8, .38), (.8, .47), (.68, .47)], s), .16)
    for s in (-1, 1): hat([(s * .76, 1.2), (s * .76, 1.6), (s * .72, 1.9), (s * .67, 2.1)], 'y', .7, 1.3); hat([(AKS + .33, .58), (ONZ - .3, .7)], 'x', s * .7, s * 1.); hat([(-AKS - .3, .6), (ARZ + .2, .672)], 'x', s * .7, s * 1.); hat([(s * .735, 1.2), (s * .735, .675)], 'z', ARZ + .4, ARZ - .1)
    hat([(-.67, 2.12), (.67, 2.12)], 'y', .7, 1.3); hat([(-.9, .675), (.9, .675)], 'z', ARZ + .4, ARZ - .1); oyuk([(-.34, .72), (.34, .72), (.34, .89), (-.34, .89)], .015, False, 'boya', .02)
    for s in (-1, 1): hat([(-1.26, .955), (-2.02, .955)], 'x', s * .7, s * 1.)  # sürgülü kapının rayı
if not KAMY: D0, D1, D2, D3 = (-1.42, -1.56, .785, .91) if AD == 'clio' else (-1.5, -1.66, .77, .9) if not MINI else (-2.5, -2.68, .8, .96); kes.append(mantik(yol([(D0, D2), (D0, D3), (D1, D3), (D1, D2)], 'x', -.7, -1.05, kapali=True), govde(.009, 'siyah')))  # yakıt kapağı
mantik(G, kes)

# ================= kabin: içi boşaltılır, camlar kesilir
mantik(KB, kabin(.036, 'tavan', KALT - .12)); kes = []
def pencere(p, eksen, a, b, parca='govde', cer=.014, r=.035):
    f = prizma(genislet(p, cer), eksen, a, b, 'parlak', 4, r + cer * .6); kes.append(mantik(f, kabin(.004, 'parlak', KALT - .12))); kes.append(prizma(p, eksen, a, b, 'siyah', 4, r))
    c = prizma(genislet(p, .004), eksen, a, b, 'siyah', 4, r); mantik(c, kabin(.007, 'cam', KALT - .12), 'INTERSECT'); mantik(c, kabin(.0115, 'cam', KALT - .2)); cam.append((c, parca))
for s in (-1, 1):
    for k, p in S['YAN']: pencere(p, 'x', s * .3, s * 1.05, k if k == 'govde' else f"kapi_{k}_{'sol' if s > 0 else 'sag'}")
    kes.append(mantik(prizma(S['DIREK'], 'x', s * .3, s * 1.05, 'parlak', 2, .004), kabin(.003, 'parlak', KALT - .12)))  # orta direk parlak siyah
    if AD == 'clio': kes.append(mantik(prizma([(-.944, 1.022), (-.944, 1.215), (-1.02, 1.18), (-1.215, 1.115), (-1.2, 1.08)], 'x', s * .3, s * 1.05, 'parlak', 2, .01), kabin(.003, 'parlak', KALT - .12)))
    for q in S.get('DIREK2', [[(-1.16, 1.07), (-1.16, 1.665), (-1.295, 1.665), (-1.295, 1.07)]]) if VAN else (): kes.append(mantik(prizma(q, 'x', s * .3, s * 1.05, 'parlak', 2, .004), kabin(.003, 'parlak', KALT - .12)))
pencere(S['ONCAM'], 'z', .1 if not MINI else 1., 1.5 if not MINI and not KAMY else 2.6, cer=.02, r=.06); pencere(S['ARCAM'], 'z', ARZ + (.6 if not KAMY else .2), -2.5 if not MINI else -3.4, cer=.022, r=.05)
def hatk(p, eksen, a, b): kes.append(mantik(yol(p, eksen, a, b), kabin(.008, 'siyah', KALT - .12)))
AR_ = (-1.5, -2.5) if not MINI else (-2.4, -3.4); ust = TAV - .035; wx = float(W(TAV - .06)) - .09
for s in (-1, 1) if not KAMY else (): hatk([(s * (float(W(KALT)) - (.17 if not VAN else .125)), KALT), (s * (float(W(1.05 if not MINI else 1.5)) - (.13 if not VAN else .118)), 1.05 if not MINI else 1.5), (s * wx, ust)], 'z', *AR_)
KAMY or hatk([(-wx, ust), (wx, ust)], 'z', *AR_); MINI and hatk([(0, KALT), (0, ust)], 'z', *AR_)
if VAN and not KAMY:
    for s in (-1, 1): T_ = ayna(S['stop'], s); kes.append(mantik(prizma(T_, 'z', ARZ + .18, ARZ - .1, 'kirmizi', 3, .012), kabin(.016, 'kirmizi', KALT - .12))); kabuk(T_, .0005, .006, 'kmercek', False, f=lambda d, m: kabin(d, m, KALT - .12))
mantik(KB, kes)
for k, c in KAPI.items():
    for ad, s in YON: x = esle(KB); mantik(x, prizma(genislet(c, -.0025), 'x', s * .3, s * 1.1, 'boya', 2, .006), 'INTERSECT'); kapi_k[k + '_' + ad] = x
mantik(KB, [prizma(genislet(c, .0025 if k == 'on' else .0018), 'x', s * .3, s * 1.1, 'siyah', 2, .006) for k, c in KAPI.items() for _, s in YON])

# ================= eklenen parçalar
PAR = {}
def bolum(ad, yer=(0, 0, 0)):
    global P
    if ad not in PAR: PAR[ad] = dict(P=Orgu(), top={k: dict(v=[], f=[], n=[], c=[], d=[]) for k in MAL}, yer=yer)
    P = PAR[ad]['P']
MZ = dict(on=max(q[0] for q in KAPI['on']) - .01) | ({} if KAMY else dict(arka=KAPI['arka'][0][0] - .012))
for k, z in MZ.items():
    for ad, s in YON: bolum(f'kapi_{k}_{ad}', (s * (float(EN(z)) - .015), 0, z))
bolum('govde'); C = lambda k: RENK[k]; ek = lambda ad, **q: dict(c=C(ad), mat=ad, **q)
def cizgi(p, r, ad, n=6, yassi=None, yukari=None, renk_=None): P.tup(p, r, renk_ or C(ad), ad, n, yassi=yassi, yukari=yukari)
def yatay(x0, x1, y, z, h, d, ad, n=13, renk_=None, seg=6):  # ön ya da arka yüz boyunca, kavisi izleyen çıta
    P.tup([(x, y, z) for x in np.linspace(x0, x1, n)], 1, renk_ or C(ad), ad, seg, yassi=(h / 2, d / 2), yukari=(0, 1, 0))
def yuzde(z, y):  # gövdenin yan yüzünün x'i
    k = kesit(z); return float(np.interp(y, k[3:YT + 1, 1], k[3:YT + 1, 0]))
Z0 = ONZ - .004
for s in (-1, 1):  # far içi: mercekli ana ışık, uzun far çanağı, gündüz ışığı şeridi, sinyal
    F_ = S['far']; yo = 1 if not VAN else 1.35 if not MINI else 1.6; (x0, y0), (x1, y1) = F_[0], F_[3]; ax = lambda t: x0 + .02 + (min(x1, float(EN(ONZ - .1))) - x0 - .06) * t; ay = lambda t: float(np.interp(ax(t), [q[0] for q in (F_[0], F_[5], F_[4])], [q[1] for q in (F_[0], F_[5], F_[4])])); uy = lambda t: float(np.interp(ax(t), [F_[1][0], F_[2][0], F_[3][0]], [F_[1][1], F_[2][1], F_[3][1]]))
    for t, r in ((.3, .031 * yo), (.62, .036 * yo)):
        o = (s * ax(t), (ay(t) + uy(t)) / 2, Z0 - .03); r = min(r, (uy(t) - ay(t)) * .44); P.torna([(r * .55, -.012), (r * .95, .004), (r * 1.04, .013), (r * 1.08, .008)], n=22, eksen='z', kay=o, **ek('krom')); P.torna([(r * .7, -.004), (r * .62, .008), (r * .35, .015), (0, .018)], n=18, eksen='z', kay=o, **ek('far'))
    q = [(s * ax(t), ay(t) + .009, Z0 - .012) for t in np.linspace(.0, .97, 14)]; cizgi(q, .0042, 'far'); cizgi([(s * ax(t), uy(t) - .008, Z0 - .014) for t in np.linspace(.05, .97, 12)], .003, 'krom'); cizgi([(s * ax(t), (ay(t) + uy(t)) / 2, Z0 - .02) for t in np.linspace(.82, .97, 5)], .011 * yo, 'turuncu')
    # stop içi: ışık şeritleri, geri vites ve sinyal bölmesi
    if KAMY: continue
    T_ = S['stop']; A0 = ARZ + .012
    if not VAN:
        g = lambda t, u: (s * (T_[0][0] + .02 + (float(EN(ARZ + .1)) - T_[0][0] - .05) * t), T_[0][1] + .008 + (T_[1][1] - T_[0][1] - .016) * u + .012 * t * (u - .3), A0)
        for u in (.12, .88): cizgi([g(t, u) for t in np.linspace(.0, .98, 14)], .0045, 'kirmizi', renk_='#ff4a3c')
        cizgi([g(0, u) for u in np.linspace(.12, .88, 5)], .0045, 'kirmizi', renk_='#ff4a3c'); cizgi([g(t, .5) for t in np.linspace(.1, .34, 5)], .017, 'far', yassi=(1, .3), yukari=(0, 1, 0)); cizgi([g(t, .5) for t in np.linspace(.44, .72, 6)], .017, 'turuncu', yassi=(1, .3), yukari=(0, 1, 0))
    else:
        SX, SY = (0, 0) if not MINI else (.095, .16)
        for a, b, m in ((.875, .97, 'kirmizi'), (.985, 1.02, 'far')): cizgi([(s * (x + SX), (a + b) / 2 + SY, A0) for x in (.77, .8, .83, .855)], (b - a) / 2, m, yassi=(1, .2), yukari=(0, 1, 0), renk_='#ff4a3c' if m == 'kirmizi' else None)
        A1 = lambda y: float(ZR(y)) + ARK * .8 + .012
        for a, b, m in ((1.06, 1.15, 'turuncu'), (1.18, 1.34, 'kirmizi')): cizgi([(s * (.8 + SX), y, A1(y)) for y in np.linspace(a + SY, b + SY, 4)], .024, m, yassi=(.25, 1), yukari=(0, 0, 1), renk_='#ff4a3c' if m == 'kirmizi' else None)
# ızgaralar
if AD == 'golf':
    for y in (.636, .653, .67): yatay(-.4, .4, y, ONZ - .022, .0055, .02, 'siyah', renk_='#232527')
    yatay(-.402, .402, .6215, ONZ - .006, .007, .012, 'krom'); [yatay(-.52, .52, y, ONZ - .03, .007, .024, 'plastik') for y in (.275, .305, .335)]
elif AD == 'clio':
    for y in (.702, .717): yatay(-.42, .42, y, ONZ - .03, .005, .018, 'siyah', renk_='#2a2c2e')
    for s in (-1, 1): cizgi([(s * .425, .686, ONZ - .004), (s * .17, .664, ONZ - .003), (s * .085, .588, ONZ - .003), (0, .584, ONZ - .003)], .0045, 'krom', yassi=(1, .8), yukari=(0, 0, 1)); cizgi([(s * (.18 + .24 * t), .709 + .004 * t, ONZ - .012) for t in np.linspace(0, 1, 5)], .008, 'krom', yassi=(.8, .5), yukari=(0, 1, 0))
    P.kutu((0, .672, ONZ - .03), (.12, .13, .05), **ek('parlak'), r=.02); [yatay(-.6, .6, y, ONZ - .03, .007, .024, 'plastik') for y in (.29, .32, .35, .38, .41, .44)]
elif MINI:
    IZ_ = lambda y: float(np.interp(y, [.575, .74, .935], [.36, .5, .42])) - .012
    for y in (.62, .665, .71, .755, .8, .845, .89): yatay(-IZ_(y), IZ_(y), y, ONZ - .026, .013, .022, 'siyah', renk_='#2a2c2f')
    q = [(-.36, .575), (.36, .575), (.5, .74), (.42, .935), (-.42, .935), (-.5, .74)]; P.tup([(x * (1 - t) + X * t, y * (1 - t) + Y * t, ONZ - .001) for (x, y), (X, Y) in zip(q, q[1:] + q[:1]) for t in np.linspace(0, 1, 9)[:-1]], .013, C('parlak'), 'parlak', 6, kapali=True); [yatay(-.6, .6, y, ONZ - .03, .009, .024, 'plastik') for y in (.36, .385)]
elif KAMY:
    for y in (.745, .782, .819): yatay(-.4, .4, y, ONZ - .022, .014, .022, 'siyah', renk_='#2a2c2f')
    [yatay(-.48, .48, y, ONZ - .03, .01, .024, 'plastik') for y in (.41, .445, .48)]
else:
    for y in (.737, .767): yatay(-.4, .4, y, ONZ - .02, .012, .02, 'siyah', renk_='#25272a')
    yatay(-.41, .41, .796, ONZ - .012, .01, .014, 'krom'); [yatay(-.56, .56, y, ONZ - .03, .009, .024, 'plastik') for y in (.375, .415, .455)]
for s in (-1, 1):  # sis farları
    x, y = dict(golf=(.7, .318), clio=(.655, .362), doblo=(.735, .415), minibus=(.79, .435), kamyonet=(.725, .445))[AD]; P.torna([(.02, -.01), (.03, .0), (.033, .006), (.035, 0)], n=20, eksen='z', kay=(s * x, y, ONZ - .045), **ek('krom')); P.torna([(.029, .002), (.02, .006), (0, .008)], n=18, eksen='z', kay=(s * x, y, ONZ - .045), **ek('far'))
    if AD == 'clio': P.torna([(.045, -.006), (.054, .0), (.056, .012), (.05, .014), (.044, .006)], n=26, eksen='z', kay=(s * x, y, ONZ - .035), **ek('krom'))
# plakalar
def yazi(y, z, s):
    cu = bpy.data.curves.new('y', 'FONT'); cu.body = '37 ABANA'; cu.size = .098; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.resolution_u = 2; o = bpy.data.objects.new('y', cu); sc.collection.objects.link(o); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); v = np.array([q.co[:] for q in me.vertices]); P.ekle(np.stack([(v[:, 0] * .98 + .015) * s, v[:, 1] + y, np.full(len(v), z)], 1), [tuple(p.vertices) for p in me.polygons], '#15161a', 'plaka'); bpy.data.objects.remove(o)
for y, z, s in ((S['plaka'][0], ONZ, 1), (S['plaka'][1], ARZ, -1)) if not KAMY else (): P.kutu((0, y, z + s * .004), (.535, .125, .016), **ek('siyah'), r=.004); P.kutu((0, y, z + s * .012), (.52, .112, .006), **ek('plaka'), r=.0015); P.kutu((-.243 * s, y, z + s * .0155), (.03, .106, .002), '#1c3f94', 'plaka', 0); yazi(y, z + s * .0162, s)
for s in (-1, 1) if not KAMY else (): P.cubuk((s * .27, S['plaka'][1] + .072, ARZ + .004), (s * .2, S['plaka'][1] + .072, ARZ + .004), .006, **ek('far'), n=6)
KAMY or yatay(-.24, .24, S['plaka'][1] + .078, ARZ + .004, .02, .02, 'siyah', 5)
if AD == 'clio': yatay(-.5, .5, .642, ARZ - .002, .014, .012, 'krom'); [yatay(s * .33, s * .6, y, ARZ + .004, .008, .012, 'siyah', 5) for s in (-1, 1) for y in (.33, .36, .39, .42)]
if VAN and not KAMY: yatay(-.42, .42, .925 if not MINI else 1.15, ARZ - .002, .035, .022, 'parlak')
if AD == 'golf': P.torna([(.045, .0), (.045, .01), (.036, .014), (0, .015)], n=24, eksen='z', kay=(0, .845, ARZ - .02 + .0), **ek('krom')) if False else P.kutu((0, .79, ARZ + .002), (.16, .026, .012), **ek('siyah'), r=.004)
for q in S['egzoz']: P.cubuk((-q, float(ALT(ARZ)) + .015, ARZ + .28), (-q, float(ALT(ARZ)) + .005, ARZ - .005), .026, '#8b8d8e', 'krom', 14); P.cubuk((-q, float(ALT(ARZ)) + .005, ARZ - .004), (-q, float(ALT(ARZ)) + .005, ARZ - .0065), .021, **ek('siyah'), n=14)
# yanlar: kapı kolları, aynalar, marşpiyel, kemer ağızları, cam altı fitili
for yn, s in YON:
    for k, z, y in (('on', KAPI['on'][-2][0] + .15, float(OMUZ(-.1)) - .115), *(() if KAMY else (('arka', (-.99 if not VAN else KAPI['arka'][0][0] - .14), float(OMUZ(-.9)) - .11),))):
        bolum(f'kapi_{k}_{yn}'); x = yuzde(z, y)
        if AD == 'clio' and k == 'arka': P.kutu((s * (float(W(1.12)) * float(DAR(-.985)) - .004), 1.12, -.985), (.014, .11, .03), **ek('siyah'), r=.006, M=don('z', s * .4))  # gizli kol
        else: P.kutu((s * (x + .003), y, z), (.012, .042, .17), **ek('siyah'), r=.005); P.tup([(s * (x + .004), y + .002, z + .1), (s * (x + .028), y + .006, z + .075), (s * (x + .032), y + .007, z), (s * (x + .028), y + .006, z - .075), (s * (x + .004), y + .002, z - .1)], .011, C('boya'), 'boya', 8, yassi=(1.25, .75), yukari=(0, 1, 0))
        ky = [q for q in S['YAN'] if q[0] == k][0][1]; a, b = max(q[0] for q in ky), min(q[0] for q in ky); yy = ky[0][1] - .016; P.tup([(s * (float(W(yy)) * float(DAR(z_)) - .002), yy, z_) for z_ in np.linspace(a, b, 9)], .0065, C('krom' if AD == 'clio' else 'parlak'), 'krom' if AD == 'clio' else 'parlak', 6)
        # kapı içi: döşeme, kolçak, iç kol, cam düğmeleri, hoparlör
        z0, z1 = max(q[0] for q in ACIK[k]) - .02, min(q[0] for q in ACIK[k] if q[1] > .6) + .03; m, u = (z0 + z1) / 2, z0 - z1; x = s * (KICI - .004); T0 = TABAN + .05; T1 = float(OMUZ(0)) - .03
        zk = lambda y: max(z1, -AKS + math.sqrt(max(0, (KEM + .08)**2 - max(0, y - KY)**2)) if k == 'arka' else z1)
        P.levha([(z0, T0), (z0, T1), (z1, T1), (zk(.7), .7), (zk(.55), .55), (zk(T0), T0)], x - .006, x + .006, C('ic'), 'ic'); P.kutu((x - s * .008, T1 - .13, m), (.014, .15, u - .1), **ek('doseme'), r=.006); P.kutu((x + s * .02, T1 + .012, m), (.055, .022, u), **ek('siyah'), r=.009)
        am = max(m, zk(TABAN + .33) + .2); P.kutu((x - s * .032, TABAN + .335, am), (.062, .05, min(.42, u - .2)), **ek('ic2'), r=.018); P.kutu((x - s * .034, TABAN + .364, am + .1), (.034, .008, .09), **ek('parlak'), r=.002); P.kutu((x - s * .014, T1 - .1, z0 - .15), (.012, .026, .085), **ek('krom'), r=.004)
        if k == 'on': P.torna([(.075, -.004), (.075, .004), (.06, .008), (0, .008)] if s < 0 else [(0, -.008), (.06, -.008), (.075, -.004), (.075, .004)], '#1a1b1d', 'ic', 22, 'x', (x - s * .008, TABAN + .16, z0 - .14))
    if AD == 'golf': bolum(f'kapi_arka_{yn}'); P.tup([(s * (float(W(q)) * float(DAR(-.95)) - .003), q, -.985 + .05 * (q - .98) / .34) for q in np.linspace(.96, 1.332, 7)], .016, **ek('parlak'), n=6, yassi=(.4, 1), yukari=(1, 0, 0))
    bolum(f'kapi_on_{yn}'); ky = S['YAN'][0][1]; by = ky[0][1]; bz = ky[0][0]; wx = float(W(by + .02)); my = by + .055; mz = bz - .015  # ayna: üçgen ayağı, boyalı kabuk, sinyal, ayna camı
    P.ekle([(s * (wx + .002), by - .01, bz + .11), (s * (wx - .004), by - .01, bz - .02), (s * (float(W(by + .085)) + .0), by + .085, bz - .045), (s * (wx - .03), by - .01, bz + .11), (s * (wx - .03), by - .01, bz - .02), (s * (float(W(by + .085)) - .03), by + .085, bz - .045)], [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)] if s < 0 else [(2, 1, 0), (3, 4, 5), (1, 4, 3, 0), (2, 5, 4, 1), (0, 3, 5, 2)], C('parlak'), 'parlak')
    P.tup([(s * (wx - .01), by + .02, mz), (s * (wx + .06), by + .03, mz + .005), (s * (wx + .1), my - .02, mz + .01)], .016, **ek('siyah'), n=8, yassi=(.7, 1.5), yukari=(0, 1, 0)); o = (s * (wx + .145), my + (.03 if VAN else .01), mz + .012); hb = (.112, .098 if VAN else .07, .066); AY = 'boya'
    if MINI: P.tup([(s * (wx - .01), by + .3, mz - .14), (s * (wx + .1), by + .27, mz - .05), (s * (wx + .15), by + .2, mz)], .014, **ek('siyah'), n=8, yassi=(.8, 1.5), yukari=(0, 1, 0)); o = (s * (wx + .19), my + .1, mz + .012); hb = (.12, .19, .075); AY = 'plastik'  # iki kollu, siyah, iri ayna
    P.kure(o, hb, C(AY), AY, 20, 12); Vm = P.v[-1]; h_ = (Vm - A(*o)) / A(*hb); h_ = np.sign(h_) * np.abs(h_) ** A(.72, .72, .9); Vm[:] = A(*o) + h_ * A(*hb) * A(.93, .93, 1); Vm[:, 2] = np.maximum(Vm[:, 2], o[2] - .028); P.torna([(1, 0), (0, .0)][::-1], '#c4ced2', 'krom', 20, 'z', (0, 0, 0)); Vm = P.v[-1]; Vm[:, 0] = Vm[:, 0] * hb[0] * .82 + o[0]; Vm[:, 1] = Vm[:, 1] * hb[1] * .82 + o[1]; Vm[:, 2] = o[2] - .0295; P.f[-20:] = [q[::-1] for q in P.f[-20:]] if False else P.f[-20:]
    cizgi([(o[0] + s * .0, o[1] - .014, o[2] + .0645), (o[0] + s * .05, o[1] - .012, o[2] + .059), (o[0] + s * .085, o[1] - .01, o[2] + .043), (o[0] + s * .103, o[1] - .008, o[2] + .016)], .006, 'turuncu')
    bolum('govde')
    for z in (AKS, -AKS)[:2 - KAMY]:  # kemer ağzı
        a = np.linspace(-.2, pi + .2, 34); zz = z + (KEM + .002) * np.cos(a); yy = KY + (KEM + .002) * np.sin(a); a_ = yy > np.array([float(ALT(q)) + .05 for q in zz]); zz, yy = zz[a_], yy[a_]; xx = [min(yuzde(q, y), float(EN(q)) + .02) for q, y in zip(zz, yy)]; P.tup([(s * (x - .003), y, q) for x, y, q in zip(xx, yy, zz)], .0095 if not VAN else .012 if not MINI else .026, C('boya' if not VAN else 'plastik'), 'boya' if not VAN else 'plastik', 6)
        P.torna([(KEM - .004, .5), (KEM - .004, .86)] if s < 0 else [(KEM - .004, .5), (KEM - .004, .86)], C('siyah'), 'siyah', 28, 'x', (0, KY, z)) if False else None
    if AD == 'clio':
        for k, a, c in (('on', .6, -.262), ('arka', -.278, -.7)): bolum(f'kapi_{k}_{yn}'); q = np.linspace(a, c, 7); P.tup([(s * (yuzde(z, h) + .001), h, z) for z, h in zip(q, np.interp(-q, [-.6, .27, .7], [.272, .305, .285]))], .011, **ek('krom'), n=6, yassi=(1, .4), yukari=(0, 1, 0))
        bolum('govde')
    if MINI:  # yan çıta: kapılarla birlikte hareket etsin diye parça parça
        for k, a, c in ((f'kapi_on_{yn}', 1.4, .56), (f'kapi_arka_{yn}', .54, -.54), ('govde', -.56, -1.42)): bolum(k); P.tup([(s * (yuzde(z, .7) + .003), .7, z) for z in np.linspace(a, c, 9)], .034, **ek('plastik'), n=8, yassi=(1, .4), yukari=(0, 1, 0))
        bolum('govde')
    elif VAN and not KAMY: P.tup([(s * (yuzde(z, .62) + .004), .62, z) for z in np.linspace(.78, -.94, 14)], .03, **ek('plastik'), n=8, yassi=(1, .4), yukari=(0, 1, 0))
    # kapı ağzı fitili ve orta direk
    XF = lambda y: KICI - .014 if y < float(OMUZ(0)) - .02 else float(W(y)) - .05
    for k, c in KAPI.items(): q = genislet(c, -.022); q = [(z, max(y, TABAN + .01)) for z, y in q]; q = [A(*a) * (1 - t) + A(*b) * t for a, b in zip(q, q[1:] + q[:1]) for t in np.linspace(0, 1, 5)[:-1]]; P.tup([(s * XF(y), y, z) for z, y in q], .011, C('siyah'), 'siyah', 6, kapali=True)
    zb = KAPI['on'][-1][0]; Y_ = np.linspace(TABAN, TAV - .03, 9); V_ = [(s * (min(KICI - .032, float(W(max(y, .8))) - .066) - dx), y, zb + dz) for y in Y_ for dx, dz in ((.0, -.05), (.0, .05), (.045, .036), (.045, -.036))]; F_ = [(i * 4 + a, i * 4 + (a + 1) % 4, i * 4 + 4 + (a + 1) % 4, i * 4 + 4 + a) for i in range(8) for a in range(4)]; P.ekle(V_, F_ if s < 0 else [q[::-1] for q in F_], C('tavan'), 'tavan')
# tavan: anten, rüzgârlık, üçüncü stop, raylar
P.kure((0, TAV + S['KUBBE'] * .55, ARZ + .62), (.018, .034, .075), C('boya' if not VAN else 'siyah'), 'boya' if not VAN else 'siyah', 10, 8)
y = TAV - (.018 if not VAN else .012); w = float(W(TAV - .06)) - .06; z = float(ZR(TAV)) + .02; xs = np.linspace(-1, 1, 15); pr = [(.12, .012), (.0, .018), (-.075, .006), (-.09, -.004), (-.07, -.016), (.03, -.02)] if not VAN else [(.1, .03), (.0, .03), (-.05, .02), (-.06, .008), (-.04, -.004), (.03, -.01)]
V_ = [(x * w, y + b - .012 * abs(x)**3, z + a + ARK * abs(x * .9)**2.4) for x in xs for a, b in pr]; n = len(pr); F_ = [(i * n + k, i * n + (k + 1) % n, i * n + n + (k + 1) % n, i * n + n + k) for i in range(len(xs) - 1) for k in range(n)] + [tuple(range(n))[::-1], tuple(range((len(xs) - 1) * n, len(xs) * n))]; hac = sum(np.dot(np.array(V_[q[0]]) - V_[0], np.cross(np.array(V_[q[1]]) - V_[0], np.array(V_[q[2]]) - V_[0])) for q in F_); KAMY or P.ekle(V_, F_ if hac > 0 else [q[::-1] for q in F_], C('boya'), 'boya')
KAMY or P.tup([(x, y + (-.004 if not VAN else .012), z - (.086 if not VAN else .058) + ARK * abs(x / w * .9)**2.4) for x in np.linspace(-.16, .16, 5)], .0065, '#7d0c0e', 'kirmizi', 6)
if AD == 'doblo':
    for s in (-1, 1): P.tup([(s * .62, TAV + .02, .3), (s * .625, TAV + .07, .2), (s * .63, TAV + .08, -.5), (s * .63, TAV + .078, -1.4), (s * .62, TAV + .065, -1.85), (s * .615, TAV + .01, -1.95)], .015, '#33363a', 'plastik', 8, yassi=(1.1, .8), yukari=(0, 1, 0))
# silecekler ve ön cam altı ızgarası
yb = S['ONCAM'][0][1]
kz = lambda x, y, d=.012: (x, y, float(ZF(y)) - ONK * abs(x / float(W(y)))**2.4 + d)
P.tup([kz(x, yb - .03, .03) for x in np.linspace(-.72, .72, 13)], .03, **ek('siyah'), n=6, yassi=(.5, 1.3), yukari=(0, 1, 0))
for x, L in ((-.08, .56), (.62, .5)): P.tup([kz(x, yb - .015, .03), kz(x - .1, yb + .02, .026), kz(x - L * .55, yb + .035, .018)], .0065, **ek('siyah'), n=6); P.tup([kz(x - .06 - L * t, yb + .028 + .02 * t, .011) for t in np.linspace(0, 1, 6)], .0055, **ek('siyah'), n=5)
y = S['ARCAM'][0][1]; rz = lambda x, y: (x, y, float(ZR(y)) + ARK * abs(x / float(W(y)))**2.4 - .012)
if not KAMY: P.tup([rz(0, y - .02), rz(.05, y + .02), rz(.3, y + .06)], .006, **ek('siyah'), n=6); P.torna([(.02, 0), (.018, .014), (0, .016)][::1], C('siyah'), 'siyah', 14, 'z', rz(0, y - .02))

# ================= iç mekân
def D(*p): return (p[0], p[1] + DY, p[2] + DZ)
gen = 2 * CX
P.kutu((0, TABAN, (.8 + DZ + ARZ + .22) / 2), (gen, .018, .8 + DZ - ARZ - .22), **ek('ic'), r=0)
TZ = -1.0 + DZ if not KAMY else ARZ + .06; P.levha([(TZ, TABAN), (TZ, TABAN + .1), (.42 + DZ, TABAN + .17), (.6 + DZ, TABAN + .34), (.75 + DZ, TABAN + .34), (.75 + DZ, TABAN)], -.115, .115, C('ic'), 'ic')  # orta tünel
# ön panel: x boyunca sürülen kesit; sürücü önünde gösterge siperi yükselir
cz1 = float(ZF(yb - .03)) - (.1 if not (MINI or KAMY) else .06) - DZ; YP = .045 if not (MINI or KAMY) else -.004; pan = [(.74, .62), (.585, .66), (.535, .74), (.525, .8), (.545, .845), (.6, .9), (.68, .925), (cz1 - .1, yb - YP - DY), (cz1, yb - YP - .015 - DY), (cz1, .62)]
xs = np.linspace(-1, 1, 25) * (CX - .005); V_ = []
for x in xs:
    si = math.exp(-((x - .36) / .15)**4); ge = ONK * .9 * abs(x / CX)**2.4
    for i, (z, y) in enumerate(pan): V_.append(D(x, y + (.045 * si if i in (5, 6) else .02 * si if i == 4 else 0), z - (.03 * si if i in (4, 5) else 0) - (ge if i >= 7 else ge * .25)))
n = len(pan); F_ = [(i * n + k, i * n + (k + 1) % n, i * n + n + (k + 1) % n, i * n + n + k) for i in range(len(xs) - 1) for k in range(n)]; hac = sum(np.dot(np.array(V_[q[0]]) - V_[0], np.cross(np.array(V_[q[1]]) - V_[0], np.array(V_[q[2]]) - V_[0])) for q in F_); P.ekle(V_, F_ if hac > 0 else [q[::-1] for q in F_], C('ic'), 'ic'); Vp = P.v[-1]; P.c[-1][:] = [renk('#1d1e20') if i % n >= 5 else renk('#2b2c30') if i % n in (2, 3, 4) else renk('#202124') for i in range(len(Vp))]
P.tup([D(x, .8 + .0, .5205 - ONK * .22 * abs(x / CX)**2.4 - (0)) for x in np.linspace(-CX + .02, CX - .02, 15)], .008, C('krom'), 'krom', 5, yassi=(1, .4), yukari=(0, 1, 0))
P.kutu(D(.36, .895, .506), (.31, .085, .012), **ek('parlak'), r=.006)
for x in (.285, .435):  # göstergeler
    P.torna([(.036, .004), (.0395, .0), (.037, -.004), (.035, .0)][::1], C('krom'), 'krom', 24, 'z', D(x, .897, .4985)); a = np.radians(np.linspace(-35, 215, 11)); [P.kutu(D(x + .029 * math.cos(q), .897 + .029 * math.sin(q), .4992), (.0065, .0018, .0008), '#e9eeee', 'plaka', 0, don('z', q)) for q in a]; P.cubuk(D(x, .897, .498), D(x - .017, .915, .498), .0016, '#f0541a', 'turuncu', 4)
P.kutu(D(.36, .9, .4992), (.045, .05, .001), '#2f6f8c', 'parlak', 0)
P.kutu(D(0, .86, .512), (.235, .135, .02), **ek('parlak'), r=.008); P.kutu(D(0, .864, .5012), (.2, .105, .001), '#17384a', 'parlak', 0); [P.kutu(D(x, .864 + dy, .5004), (.045, .03, .001), q, 'parlak', 0) for x, dy, q in ((-.06, .022, '#2e6d86'), (0, .022, '#3d7f5c'), (.06, .022, '#8a5a34'), (-.06, -.022, '#5a5f8a'), (0, -.022, '#7e3f4a'), (.06, -.022, '#3a6f8f'))]
for x in (-.62, -.165, .165, .63):  # havalandırma
    P.kutu(D(x, .845, .517 - (.03 if abs(x) > .5 else 0)), (.085, .06, .02), **ek('parlak'), r=.008); [P.kutu(D(x, .845 + q, .505 - (.03 if abs(x) > .5 else 0)), (.074, .004, .008), '#3a3c3f', 'siyah', 0) for q in (-.015, 0, .015)]
for x in (-.07, 0, .07): P.torna([(0, -.018), (.019, -.018), (.022, 0)], C('siyah'), 'siyah', 16, 'z', D(x, .745, .53)); P.torna([(.0225, -.002), (.0235, .002)], C('krom'), 'krom', 16, 'z', D(x, .745, .528))
P.kutu(D(-.4, .735, .535), (.42, .12, .012), '#202124', 'ic', .006); P.kutu(D(-.4, .775, .528), (.09, .015, .01), **ek('siyah'), r=.004)
P.kutu(D(0, .5, .2), (.15, .045, .26), **ek('parlak'), r=.015); P.torna([(.05, 0), (.045, .02), (.026, .05), (.013, .085), (0, .09)], C('ic'), 'ic', 14, 'y', D(0, .52, .2)); P.cubuk(D(0, .58, .2), D(0, .685, .2), .0065, **ek('krom'), n=8); P.kure(D(0, .715, .2), (.024, .034, .026), C('siyah'), 'siyah', 14, 10)  # vites
P.cubuk(D(.0, .47, -.16), D(.0, .555, .06), .014, **ek('siyah'), n=8); P.cubuk(D(0, .535, .0), D(0, .57, .1), .018, **ek('ic2'), n=10); [P.torna([(.036, .0), (.034, .004), (.032, -.03), (0, -.03)][::-1], C('siyah'), 'siyah', 16, 'y', D(x, .515, .06 if x > 0 else .06)) for x in ()]
P.kutu(D(0, .56, -.27), (.17, .16, .3), **ek('ic2'), r=.03)  # kol dayama
for x, w_ in ((.26, .05), (.36, .06), (.46, .055)): P.kutu(D(x, .43, .70), (w_, .07, .014), **ek('siyah'), r=.004, M=don('x', .5)); P.cubuk(D(x, .45, .71), D(x, .66, .76), .007, **ek('siyah'), n=6)
def koltuk(x, y, z, w, arka=False):  # oturak, yan destekler, sırt, başlık; (y, z) Toros'un alçak koltuğuyla aynı oturma yeri
    b, y_ = C('doseme'), '#2c2e31'; P.kutu((x, y - .075, z - .02), (w - .06, .13, .5), '#1d1e20', 'ic', .03, None, 2); P.kutu((x, y, z), (w - .1, .11, .52), b, 'doseme', .05, don('x', -.1), 2)
    for q in (-1, 1): P.kutu((x + q * (w / 2 - .045), y + .017, z - .01), (.09, .125, .5), y_, 'ic2', .043, don('x', -.1), 2); P.kutu((x + q * (w / 2 - .055), y + .3, z - .2), (.095, .5, .15), y_, 'ic2', .043, don('x', -.2), 2)
    P.kutu((x, y + .31, z - .34), (w - .11, .6, .12), b, 'doseme', .055, don('x', -.2), 2); P.kutu((x, y + .33, z - .4), (w - .04, .58, .07), '#1d1e20', 'ic', .03, don('x', -.2), 2); P.kutu((x, y + .685, z - .462), (.255, .165, .09), y_, 'ic2', .042, don('x', -.24), 2); [P.cubuk((x + q, y + .56, z - .42), (x + q, y + .64, z - .45), .0065, **ek('krom'), n=6) for q in (-.055, .055)]
    for q in (.11, .22): P.tup([(x + dx, y + .05 + .006, z + .0 + .25 - q * 1.6) for dx in np.linspace(-w / 2 + .1, w / 2 - .1, 5)], .004, '#1f2023', 'ic', 4)
for x in (-.36, .36): koltuk(x, .375 + DY, -.03 + DZ, .5)
for x, s in ((-.36, -1), (.36, 1)): P.tup([(s * (KICI - .06), 1.12 + DY * .8, zb + .02), (s * .57, .95 + DY, -.42 + DZ), (s * .585, .6 + DY, -.35 + DZ), (s * .59, .4 + DY, -.28 + DZ)], .022, '#121314', 'siyah', 6, yassi=(.12, 1), yukari=(1, 0, 0)); P.kutu((x - s * .23, .44 + DY, -.2 + DZ), (.03, .06, .05), '#7d1214', 'siyah', .008)
# arka sıra (üç başlıklı), arka raf ya da bagaj; minibüste arka arkaya ikişer koltuk
if MINI: [koltuk(x, .375 + DY, z, .54) for z in (S['DZR'] - .77, S['DZR'] - 1.6, S['DZR'] - 2.43, S['DZR'] - 3.2) for x in (-.36, .36)]
az = -.83 + DZ * .5 - (.03 if not VAN else .1); gb = CX * 2 - .1
if not MINI and not KAMY:
    P.kutu((0, .375 + DY, az + .06), (gb, .15, .5), **ek('doseme'), r=.055, seg=2); P.kutu((0, .72 + DY, az - .27), (gb, .62, .14), **ek('doseme'), r=.055, seg=2, M=don('x', -.26)); [P.kutu((x, .74 + DY, az - .2), (.012, .5, .02), '#1f2023', 'ic', .004, don('x', -.26)) for x in (-.22, .22)]
    for x in (-.42, 0, .42): P.kutu((x, 1.085 + DY, az - .37), (.24, .13, .08), '#2c2e31', 'ic2', .038, don('x', -.2), 2)
    zr = (az - .42 + ARZ + .2) / 2; u = az - .42 - ARZ - .3; P.kutu((0, .55 if not VAN else .62, ARZ + .28 + .2), (1.02, .02, .62), **ek('ic'), r=0); P.kutu((0, .93 if not VAN else 1.03, zr), (1.26, .022, u), **ek('ic'), r=.006) if u > .1 else None
# güneşlikler, iç ayna, tavan lambası, tutamaklar
yt = S['ONCAM'][2][1]
for x in (-.33, .33): P.kutu((x, yt + .008, float(ZF(yt)) - .27), (.36, .014, .17), C('tavan'), 'tavan', .006, don('x', .18), 2)
P.cubuk((0, yt - .02, float(ZF(yt)) - .05), (0, yt - .055, float(ZF(yt)) - .09), .008, **ek('siyah'), n=6); P.kutu((0, yt - .07, float(ZF(yt)) - .1), (.23, .065, .024), **ek('siyah'), r=.011, seg=2); P.kutu((0, yt - .07, float(ZF(yt)) - .1128), (.21, .05, .002), '#cfd8dc', 'krom', 0); P.kutu((0, TAV - .032 if not VAN else TAV - .03, .02 + DZ if not MINI else .2), (.16, .02, .1), **ek('tavan'), r=.008)
P.cubuk(D(.36, .83, .56), D(.36, .74, .72), .03, **ek('siyah'), n=10); [P.cubuk(D(.36 + s * .04, .84, .455), D(.36 + s * .175, .862, .42), .0075, **ek('siyah'), n=6) for s in (-1, 1)]
# altı: taban, aks, süspansiyon karaltısı
if not KAMY: P.kutu((0, float(ALT(0)) + .015, 0), (1.25, .05, AKS * 2 - .8), **ek('siyah'), r=0); P.kutu((0, float(ALT(ONZ)) + .05, AKS + .1), (.98, .08, .9), **ek('siyah'), r=0); P.kutu((0, float(ALT(ARZ)) + .05, -AKS - .1), (.98, .08, .9), **ek('siyah'), r=0); [P.cubuk((-.66, TR, z), (.66, TR, z), .035, **ek('siyah'), n=6) for z in (AKS, -AKS)]
else:  # şasi ve açık kasa
    K0, K1, KX, KT, KU = S['KASA']; KM, KL = (K0 + K1) / 2, K0 - K1; GRI = '#8b9094'; kp = lambda m, o, ad, r=.0, c=None, **q: P.kutu(m, o, c or C(ad), ad, r, **q)
    kp((0, float(ALT(0)) + .02, .55), (1.3, .05, 1.35), 'siyah'); kp((0, .36, AKS + .1), (.98, .08, .9), 'siyah')
    for s in (-1, 1):
        kp((s * .4, .55, -.85), (.07, .15, 3.7), 'siyah', .008); kp((s * .62, TR + .02, -AKS), (.07, .035, 1.15), 'siyah', .008); kp((s * .62, TR + .2, -AKS - .56), (.05, .34, .05), 'siyah'); kp((s * .62, TR + .2, -AKS + .56), (.05, .34, .05), 'siyah')
        a = np.linspace(.1, pi - .1, 19); P.levha([(-AKS + (TR + .075) * math.cos(q), TR + .01 + (TR + .075) * math.sin(q)) for q in a] + [(-AKS + (TR + .06) * math.cos(q), TR + .01 + (TR + .06) * math.sin(q)) for q in a[::-1]], *sorted((s * .66, s * .94)), C('plastik'), 'plastik')  # çamurluk
    for z in (-.45, -1.0, -2.1, -2.62): kp((0, .56, z), (.8, .09, .06), 'siyah')
    P.cubuk((-.68, TR, -AKS), (.68, TR, -AKS), .045, **ek('siyah'), n=10); P.kure((0, TR, -AKS), (.14, .13, .15), C('siyah'), 'siyah', 14, 10); P.cubuk((0, TR + .06, -AKS + .1), (0, .45, .2), .03, **ek('siyah'), n=8)
    kp((.68, .53, -.68), (.36, .3, .62), 'siyah', .03, seg=2); kp((-.7, .5, -.62), (.3, .24, .4), 'plastik', .02, seg=2); P.cubuk((-.55, .42, -1.0), (-.55, .4, -2.72), .026, '#8b8d8e', 'krom', 12)  # yakıt deposu, akü kutusu, egzoz
    for z in np.linspace(K0 - .08, K1 + .08, 7): kp((0, KT - .085, z), (KX * 2 - .1, .07, .05), 'siyah')
    kp((0, KT - .025, KM), (KX * 2 - .03, .05, KL - .02), 'siyah', c=GRI)  # kasa tabanı
    for x in np.linspace(-.8, .8, 9): kp((x, KT + .004, KM), (.035, .008, KL - .1), 'siyah', .003, c='#7d8286')
    h = KU - KT + .05; ym = KT - .05 + h / 2; t = .036
    def kapak(m, L, eksen, dis):  # sac kapak: dışı beyaz, içi gri; dışta iki yatay pres çizgisi, dikmeler ve menteşeler
        b = lambda u, y, w, a, y_, k: ((m[0] + a * 1. if eksen == 'z' else m[0] + u, y, m[1] + u if eksen == 'z' else m[1] + a), (k, y_, w) if eksen == 'z' else (w, y_, k))
        q = b(0, ym, L, 0, h, t); kp(*q, 'boya', .008, seg=2); q = b(0, ym + .02, L - .05, -dis * (t / 2 + .001), h - .06, .005); kp(*q, 'siyah', c=GRI)
        for y in (KT + .02, KU - .035): q = b(0, y, L - .02, dis * (t / 2 + .003), .045, .012); kp(*q, 'boya', .005)
        n = max(3, round(L / .42))
        for u in np.linspace(-L / 2 + .03, L / 2 - .03, n): q = b(u, ym, .045, dis * (t / 2 + .003), h - .02, .013); kp(*q, 'boya', .005)
        for u in np.linspace(-L / 2 + .22, L / 2 - .22, max(2, n - 3)): q = b(u, KT - .045, .09, dis * (t / 2 + .006), .06, .026); kp(*q, 'siyah', .006)
    for s in (-1, 1):
        kapak((s * (KX - t / 2), KM), KL - .09, 'z', s)
        for z in (K0 - .02, K1 + .02): kp((s * (KX - .024), ym + .005, z), (.05, h + .012, .05), 'boya', .008); kp((s * (KX + .004), KU - .09, z + (.045 if z < KM else -.045)), (.014, .05, .1), 'siyah', .005)  # köşe dikmesi ve mandal
    kapak((0, K1 + t / 2), KX * 2 - .1, 'x', -1); kapak((0, K0 - t / 2), KX * 2 - .1, 'x', 1)
    for x in (-.86, -.43, 0, .43, .86): kp((x, (KU + 1.72) / 2, K0 - .022), (.036, 1.72 - KU, .036), 'boya', .008)  # kabin arkası korkuluğu
    for y in (1.46, 1.72): kp((0, y, K0 - .022), (1.76, .04, .042), 'boya', .01)
    kp((0, .6, K1 + .02), (1.84, .15, .06), 'plastik', .02, seg=2); kp((0, .43, K1 + .09), (1.5, .09, .05), 'plastik', .012)  # arka tampon ve alt koruma
    for s in (-1, 1):
        kp((s * .5, .5, K1 + .08), (.05, .2, .05), 'siyah'); kp((s * .74, .725, K1 + .025), (.34, .13, .06), 'siyah', .012)
        for x, w, m in ((.835, .12, 'kirmizi'), (.735, .07, 'turuncu'), (.645, .075, 'far')): kp((s * x, .725, K1 - .008), (w, .1, .016), m, .006)
        kp((s * .78, .36, -AKS - .52), (.26, .34, .012), 'siyah', .004)  # paçalık

# ================= birleştirme
def duzgun(me, aci):
    me.vertices.foreach_set('co', buk(koseler(me)).ravel()); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(aci)); me.update(); me.calc_loop_triangles(); V = koseler(me); T_ = [(t.vertices[:], t.loops[:]) for t in me.loop_triangles]; N = np.array([n.vector[:] for n in me.corner_normals]); return BVHTree.FromPolygons([tuple(v) for v in V], [t[0] for t in T_]), V, T_, N
def normal(k, p):
    agac, V, T_, N = k; q = agac.find_nearest(Vector(p)); vi, li = T_[q[2]]; a, b, c = V[list(vi)]; h = np.array(q[0]); v0, v1, v2 = b - a, c - a, h - a; d00, d01, d11, d20, d21 = v0 @ v0, v0 @ v1, v1 @ v1, v2 @ v0, v2 @ v1; D_ = d00 * d11 - d01 * d01 or 1e-12; v = (d11 * d20 - d01 * d21) / D_; w = (d00 * d21 - d01 * d20) / D_
    return birim(N[li[0]] * (1 - v - w) + N[li[1]] * v + N[li[2]] * w)
def dok(o, yuzey, pr='govde', alt=False):
    top = PAR[pr]['top']; me = o.data
    if alt: bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, SINIR, 0), plane_no=(0, 1, 0), dist=1e-5); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4]); bm.to_mesh(me); bm.free()
    H = koseler(me); V = buk(H); me.vertices.foreach_set('co', V.ravel()); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(32)); me.update(); L = me.corner_normals; es = {k: {} for k in MAL}
    for p in me.polygons:
        k = MAL[p.material_index]; boya = k == 'boya'
        if boya and alt and np.mean([H[i][1] for i in p.vertices]) < SINIR: k = 'plastik'
        t = top[k]; f = []; ust = yuzey and (boya or k in CAMLAR)
        for i, l in zip(p.vertices, p.loop_indices):
            n = A(*L[l].vector); dis = 0
            if ust:
                m = normal(yuzey, V[i]); u = m @ A(*p.normal)
                if u > .6: n = m; dis = boya
                elif u < -.6 and not boya: n = -m
            a = (i, dis, *np.round(n, 2))
            if a not in es[k]: es[k][a] = len(t['v']); t['v'].append(V[i]); t['c'].append(renk(RENK[k])); t['d'].append(dis)
            f.append(es[k][a]); t['n'].append(n)
        t['f'].append(tuple(f))
import time; T0_ = time.time(); print('kesim', time.process_time())
yg, yk = duzgun(duz_g.data, 62), duzgun(duz_k.data, 62); dok(G, yg, 'govde', True); dok(KB, yk); [dok(c, yk if k != 'govde' or True else None, k) for c, k in cam]; [dok(o, yg, 'kapi_' + k, True) for k, o in kapi_g.items()]; [dok(o, yk, 'kapi_' + k) for k, o in kapi_k.items()]
for o in (duz_g, duz_k): bpy.data.objects.remove(o)
b = lambda p: (p[0], -p[2], p[1]); obs, camlar, DIS = [], [], {}
mats['opak'] = parca('_', Orgu().kutu((0, 0, 0), (1, 1, 1), '#ffffff', 'd.5', 0), 0).data.materials[0]; bpy.data.objects.remove(bpy.data.objects['_'])
mats['saydam'] = malzeme('cam', .04); bs = next(n for n in mats['saydam'].node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); vc = next(n for n in mats['saydam'].node_tree.nodes if n.type == 'VERTEX_COLOR'); mats['saydam'].node_tree.links.new(vc.outputs[1], bs.inputs['Alpha'])
try: mats['saydam'].surface_render_method = 'BLENDED'
except AttributeError: pass
def kur(ad, pr, anahtar, mal):
    top, P, y = pr['top'], pr['P'], A(*pr['yer']); Pv, Pc = (buk(np.vstack(P.v)), np.vstack(P.c)) if P.v else (None, None); v, f, c, n, dis = [], [], [], [], []
    toz = lambda k, C_, Y: C_ if k not in ('boya', 'plastik') else (lambda g: C_ * (1 - g) + renk('#a39a88') * g)((1 - yumus(.2, .6, Y))[:, None] * .16)
    for k in anahtar:
        t = top[k]
        if t['f']: h = len(v); dis += [i + h for i, q in enumerate(t['d']) if q]; v += list(t['v']); c += [(*q, KOD[k]) for q in toz(k, np.array(t['c']), np.array(t['v'])[:, 1])]; f += [tuple(i + h for i in q) for q in t['f']]; n += t['n']
    es = {}
    for q, m in zip(P.f, P.m):
        if m not in anahtar: continue
        l = []
        for i in q:
            if (i, m) not in es: es[i, m] = len(v); v.append(Pv[i]); c.append((*toz(m, Pc[i:i + 1], Pv[i:i + 1, 1])[0], KOD[m]))
            l.append(es[i, m])
        f.append(tuple(l))
    if not f: return None
    me = bpy.data.meshes.new(ad); me.from_pydata([b(A(*p) - y) for p in v], [], f); me.materials.append(mats[mal]); me.polygons.foreach_set('use_smooth', [True] * len(f)); me.set_sharp_from_angle(angle=math.radians(38)); me.update()
    N = [tuple(b(q)) for q in n]; N += [cn.vector[:] for cn in me.corner_normals][len(N):]; me.normals_split_custom_set([birim(A(*q)) for q in N])
    at = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.array(c, np.float32).ravel()); ob = bpy.data.objects.new(ad, me); ob.location = b(y); sc.collection.objects.link(ob); DIS[ad] = (dis, np.array(c)); return ob
from collections import Counter
for ad, pr in PAR.items():
    c_ = Counter()
    for f, m in zip(pr['P'].f, pr['P'].m): c_['p.' + m] += len(f) - 2
    for k in MAL: c_['y.' + k] = sum(len(f) - 2 for f in pr['top'][k]['f'])
    if ad in ('govde', 'kapi_on_sol'): print('DOKUM', ad, [q for q in c_.most_common(16)])
    o = kur(ad, pr, [k for k in MAL if k not in CAMLAR], 'opak'); obs.append(o); g = kur(ad + '_cam', pr, CAMLAR, 'saydam')
    if g: camlar.append(g)
for o in (G, KB, *[c for c, _ in cam], *kapi_g.values(), *kapi_k.values()): bpy.data.objects.remove(o)
golgele(obs, .3, .7, 14)
for o in obs:  # dış boyada karartma hafif kalır: kesik kenarlardaki uzun üçgenler leke yapmasın
    q, c = DIS[o.name]; k = o.data.color_attributes['Renk'].data
    for i in q: e = k[i].color; k[i].color = (*(np.array(e[:3]) * .12 + c[i][:3] * .88), c[i][3])
# uzak eş: yalnız dış yüzey, camlar koyu ve örtük; renk ve tür kodu asıl yüzeyden yüz yüz alınır
def topla(l, sec, ek_=None):
    V, F, CC = [], [], []
    for o in l:
        me = o.data; c = me.color_attributes['Renk'].data; h = len(V); V += [tuple(o.matrix_world @ q.co) for q in me.vertices]
        for p in me.polygons:
            e = c[p.vertices[0]].color[:]
            if sec(e, o, p): F.append(tuple(i + h for i in p.vertices)); CC.append(ek_(e) if ek_ else e)
    return V, F, CC
if MINI:  # yolcu bölümünün yan ve arka camları koyu
    for o in camlar:
        if 'kapi_on' in o.name: continue
        for v, q in zip(o.data.vertices, o.data.color_attributes['Renk'].data):
            if abs(q.color[3] - KOD['cam']) < .02 and -v.co.y + o.location.y * -1 < .6: q.color = (*q.color[:3], .72)
bpy.context.view_layer.update(); IC = [KOD[k] for k in ('ic', 'ic2', 'doseme', 'tavan')]; V1, F1, C1 = topla(obs, lambda e, o, p: min(abs(e[3] - q) for q in IC) > .004); V2, F2, C2 = topla(camlar, lambda e, o, p: True, lambda e: (*(renk('#10181a') if abs(e[3] - .46) < .02 or abs(e[3] - .72) < .02 else renk('#c9d2d6') if e[3] < .15 else renk('#8c0b0d')), KOD['parlak'] if e[3] != .42 else KOD['kirmizi'])); h = len(V1); V1 += V2; F1 += [tuple(i + h for i in f) for f in F2]; C1 += C2
def ucle(f):  # çokgeni aynı yönde üçgenlere böler
    v = [Vector(V1[i]) for i in f]; n = sum(((v[i] - v[0]).cross(v[(i + 1) % len(v)] - v[0]) for i in range(len(v))), Vector()); l = []
    if len(f) == 3 or len(f) == 4 and n.length < .02: return [f]  # ince parçaların küçük yüzleri bütün kalır
    for a, b, c in tessellate_polygon([v]): l.append((f[a], f[b], f[c]) if (v[b] - v[a]).cross(v[c] - v[a]).dot(n) > 0 else (f[a], f[c], f[b]))
    return l
if MINI or KAMY:  # görünürlük üçgen üçgen sınanır: pencere çevresindeki büyük yüzlerin ortası camın arkasına düşüp yüzü sildirmesin
    q = [(t, c) for f, c in zip(F1, C1) for t in ucle(f)]; F1, C1 = [a for a, _ in q], [c for _, c in q]
agac = BVHTree.FromPolygons([Vector(v) for v in V1], F1)
def gorunur(f):  # dışarıdan hiç görünmeyen yüzler atılır
    m = sum((Vector(V1[i]) for i in f), Vector()) / len(f); e = [Vector(V1[i]) for i in f[:3]]; n = (e[1] - e[0]).cross(e[2] - e[0]); n = n.normalized() if n.length > 1e-12 else Vector((0, 0, 1))
    if (MINI or KAMY) and n.length: ms = [m * .3 + Vector(V1[i]) * .7 for i in f] + [m * .3 + (Vector(V1[f[i]]) + Vector(V1[f[i - 1]])) * .35 for i in range(len(f))]  # bir köşesi açıkta kalan yüz de görünür
    else: ms = []
    if any(agac.ray_cast(q + n * .0015, n, 6)[0] is None for q in ms): return True
    for d in (n, *[(n + Vector(q)).normalized() for q in ((.8, 0, .3), (-.8, 0, .3), (0, .8, .3), (0, -.8, .3), (0, 0, .9))]):
        if d.dot(n) > .1 and agac.ray_cast(m + n * .0015, d, 6)[0] is None: return True
    return False
def sinirli(u, F, V, C_, birles):  # düz yüzleri renk sınırını bozmadan birleştirir; sınırdaki köşeler sadeleşmede en son gider
    me = u.data; kb = BVHTree.FromPolygons([Vector(v) for v in V], F); sf = lambda e: 0 if abs(e[3] - KOD['boya']) < .003 else 1 if max(e[:3]) < .12 else 2
    for _ in range(3): me.materials.append(mats['opak'])
    for p in me.polygons: p.material_index = sf(C_[kb.find_nearest(p.center)[2]])
    bm = bmesh.new(); bm.from_mesh(me)
    if birles: bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(4), use_dissolve_boundaries=False, verts=bm.verts, edges=bm.edges, delimit={'MATERIAL'}); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(me)
    g = u.vertex_groups.new(name='s'); bm.verts.ensure_lookup_table(); g.add([v.index for v in bm.verts if len({f.material_index for f in v.link_faces}) > 1], 1, 'REPLACE'); print('uzak birleşik', len(bm.faces)); bm.free()
def sade(ad, V, F, C_, n, sinir=0):  # sinir: 1 renk sınırları korunur, 2 düz yüzler de önce birleştirilir  # köşeleri kaynatıp n üçgene indirir; renk ve tür kodu asıl yüzeyden yüz yüz alınır
    me = bpy.data.meshes.new(ad); me.from_pydata(V, [], F); u = bpy.data.objects.new(ad, me); sc.collection.objects.link(u); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0015); bm.to_mesh(me); bm.free()
    if sinir: sinirli(u, F, V, C_, sinir > 1)
    m = u.modifiers.new('s', 'DECIMATE'); m.ratio = min(1, n / ucgen([u]))
    if sinir: m.vertex_group = 's'; m.invert_vertex_group = True; m.vertex_group_factor = 4
    me = bpy.data.meshes.new_from_object(u.evaluated_get(bpy.context.evaluated_depsgraph_get())); u.modifiers.clear(); u.data = me; me.validate(); me.materials.clear(); me.materials.append(mats['opak']); me.polygons.foreach_set('material_index', [0] * len(me.polygons)); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(40)); me.update()
    at = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'CORNER'); out = np.ones((len(me.loops), 4), np.float32); kb = BVHTree.FromPolygons([Vector(v) for v in V], F)
    for p in me.polygons: out[p.loop_start:p.loop_start + p.loop_total] = C_[kb.find_nearest(p.center)[2]]
    at.data.foreach_set('color', out.ravel()); return u
kal = [i for i, f in enumerate(F1) if gorunur(f)]; u = sade('u', V1, [F1[i] for i in kal], [C1[i] for i in kal], 2600 if not (MINI or KAMY) else 5000, 2 * (MINI or KAMY)); PL = lambda e: abs(e[3] - KOD['plaka']) < .001; orta = sade('o', *topla(obs, lambda e, o, p: not PL(e)), 12200 if not (MINI or KAMY) else (15500 if MINI else 18000), int(KAMY)); pk = topla(obs, lambda e, o, p: PL(e))
pl = sade('pl', *pk, 1e9); bpy.ops.object.select_all(action='DESELECT'); pl.select_set(True); orta.select_set(True); bpy.context.view_layer.objects.active = orta; bpy.ops.object.join()  # plaka ve gösterge çizgileri sadeleşmez
print('sure', round(time.time() - T0_, 1)); SAY = {o.name: ucgen([o]) for o in obs + camlar + [orta, u]}; print(AD, SAY, 'yakın toplam', sum(v for k, v in SAY.items() if k not in 'uo')); [setattr(o, 'name', AD + '_' + o.name) for o in obs + camlar + [orta, u]]; disa('oto_' + AD, obs + camlar + [orta, u], True)
if '--resim' in ARG:
    d = ARG[ARG.index('--resim') + 1]; bpy.data.objects.remove(bpy.data.objects.get('_')) if bpy.data.objects.get('_') else None; rb = dict(golf='#8f9aa3', clio='#b9a582', doblo='#e9e9e4', minibus='#f1f1ee', kamyonet='#f1f1ee')[AD]; BK = 1 if not VAN or AD == 'doblo' else 1.42 if MINI else 1.22; tur = 'kapak' if VAN else 'alasim'; ekl = []
    for z in (AKS, -AKS):
        for s in (-1, 1): q = Orgu(); q.birles(don_teker(tur), np.diag([s, 1, 1]).astype(float), A(s * IZ, TR, z)); ekl.append(parca('t', q, 0))
    q = Orgu(); q.birles(direksiyon(), don('x', EGIM), A(.36, .895 + DY, .36 + DZ)); ekl.append(parca('dir', q, 0))
    for o in obs + [orta, u]:
        a = o.data.color_attributes['Renk']; dd = np.empty(len(a.data) * 4, np.float32); a.data.foreach_get('color', dd); dd = dd.reshape(-1, 4); j = np.abs(dd[:, 3] - KOD['boya']) < .003; dd[j, :3] *= renk(rb); a.data.foreach_set('color', dd.ravel())
    hep = obs + camlar + ekl; H = .72 if not VAN else .9 if not MINI else 1.25; gor = lambda ad, l, g, bk, e=1500, by=860, m=58: goruntu(f'{d}/{AD}_{ad}.png', l, tuple(q * BK for q in g) if ad != '6' else g, bk, en=e, boy=by, mercek=m)
    bpy.data.materials['ortak'].node_tree.nodes; gor('1', hep, (4.4, 1.5, 5.2), (0, H - .08, .05)); gor('2', hep, (-4.4, 1.6, -5.4), (0, H - .05, -.1)); gor('3', hep, (8.6, .95, -.05), (0, H, -.05), 1500, 620, 62); gor('4', hep, (0, .95, 7.5), (0, H, 0), 1100, 800, 62); gor('5', hep, (0, .95, -7.5), (0, H, 0), 1100, 800, 62); gor('6', hep, (.36, 1.19 + DY, -.3 + DZ), (.15, .86 + DY, .8 + (0 if not MINI and not KAMY else DZ)), 1300, 860, 20)
    for o in obs + camlar:
        if 'kapi' in o.name: o.rotation_euler[2] = (-1 if 'sol' in o.name else 1) * 1.1
    gor('7', hep, (4.2, 1.7, -1.4), (.2, H, .0), 1500, 860, 50); gor('8', [u], (4.4, 1.5, 5.2), (0, H, 0), 1000, 580, 58); [o.rotation_euler.__setitem__(2, 0) for o in camlar]; gor('9', [orta] + camlar + ekl, (4.4, 1.5, 5.2), (0, H, 0), 1000, 580, 58)
