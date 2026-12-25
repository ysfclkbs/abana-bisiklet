#!/bin/sh
# kaynak/ara'daki PNG'leri public/doku altına sıkıştırır. FF: ffmpeg yolu
cd "$(dirname "$0")/.." && mkdir -p public/doku; FF=${FF:-ffmpeg}
for f in duvar cephe kiremit asfalt parke beton kabuk kabukcam tasduvar tahta kaldirim bordur toprak yaprak; do for k in renk nr; do
  "$FF" -y -loglevel error -i "araclar/blender/kaynak/ara/${f}_$k.png" -pix_fmt yuvj444p -q:v 4 "public/doku/${f}_$k.jpg" & done; done; wait
