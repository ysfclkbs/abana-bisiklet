# Yol üstü parçaları (public/model/yol.glb): rögar kapağı ve yağmur ızgarası. y=0 yol yüzü.
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); mats = {'mat': malzeme('mat', .6)}; DK, DK2 = '#4c4a47', '#3a3937'
o = Orgu(); o.torna([(0, .002), (.27, .002), (.275, -.004), (.285, -.004), (.29, .004), (.33, .004), (.335, -.02)][::-1], DK, 'mat', 28, 'y')
for i in range(-4, 5):
    for j in range(-4, 5):
        if math.hypot(i, j) * .055 < .235: o.ekle([((i + a) * .055, .006, (j + b) * .055) for a, b in ((-.33, 0), (0, .33), (.33, 0), (0, -.33))], [(0, 1, 2, 3)], '#6a6763' if (i + j) % 2 else '#5d5a56', 'mat')
rg = nesne('rogar', o, mats, keskin=35)
o = Orgu(); W, D = .52, .3; o.kutu((0, -.03, 0), (W, .01, D), '#0c0c0c', 'mat', 0)
for s in (-1, 1): o.kutu((0, -.008, s * D / 2), (W + .05, .03, .035), DK, 'mat', 0); o.kutu((s * W / 2, -.008, 0), (.035, .03, D), DK, 'mat', 0)
for x in np.linspace(-W / 2 + .05, W / 2 - .05, 10): o.kutu((x, -.008, 0), (.02, .026, D - .02), DK2, 'mat', 0)
iz = nesne('izgara', o, mats, keskin=35); print(ucgen([rg]), ucgen([iz])); disa('yol', [rg, iz])
