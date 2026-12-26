"""BigSoundBank kayıtlarının her birinin kendi sayfasını ve dosya özetini denetler.

Proje kökünde Python 3.12 ile ilk kurulum ve yeniden üretim
    python -m pip install --target araclar/ham/ses/python requests beautifulsoup4 numpy==2.2.6 scipy==1.15.3
    python -X utf8 araclar/ses/kaynak.py --indir
    python -X utf8 araclar/ses/isle.py
    python -X utf8 araclar/ses/olc.py
    npx tsc --noEmit

Dinleme ve yerel tarayıcı denemesi (portu gerekirse değiştir)
    npm run dev -- --host 127.0.0.1 --port 5186
    node araclar/ses/dene.mjs 5186
    http://127.0.0.1:5186/araclar/ses/dinle.html
"""
import hashlib
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / 'araclar/ham/ses'
SITE = 'https://bigsoundbank.com/'
sys.path.insert(0, str(RAW / 'python'))

import requests
from bs4 import BeautifulSoup

# Kayıt internette değişirse aynı zaman kesitlerini otomatik kullanma.
SOURCES = {
    'applause-3-s1767.html': '76bd7926de62c27f6f47ee861f2774f29b00f5c3363256cc639df8e862a7f553',
    'bell-bike-5-s1102.html': '379fc1ed853f9d0a526853f6597cab5d0e375b15aa99f77d5ac8a6291e0c3e14',
    'bicycle-rear-wheel-s0140.html': '06f401beee22463184fe44c2388623eeac468c632985c27f7b32577f4007ba99',
    'bike-on-a-road-mtb-s1282.html': 'a6ec58263d3111b2b2a65d3545da900718b3effb9e1493af39a022831c2f5da1',
    'bike-on-gravel-mtb-1-s1284.html': 'ac75ab77297209c018e966bace9d34e8a27101d88b2d53cf7bfa8d3bfa8671ba',
    'bike-on-gravel-mtb-2-s1285.html': '18d11b94eaa3dd804c1452f5aa37e898b036b95e3a041bce17cb68239e32f986',
    'campaign-at-night-4-s1880.html': '50e070dc217e3e49d3e18da62144aadc92996763fa52743f7888ce6e4ad5fe3e',
    'car-door-3-s1524.html': 'e6400beebf2ea4da770d6345d63d1a49cdaae1f460615b68812455b4c0d54b9c',
    'car-door-4-s1526.html': '6215ef3d3e6185a561cd0d8112471da556874f9b69c08c2a49f675a33e5dbe79',
    'car-door-s0655.html': '87b7b9755d67ef390b356e11f6f469d16ba4e8c7139eef1c4c1bf89f95b71ad3',
    'car-hood-closing-s0119.html': '4bea5dab3f92e8cd298bf32cbdcd0f4685afb040990d1f0658fac5ac4e3662ef',
    'car-horn-4-s0260.html': 'f1f86c2e63c331e5f6c191fb97881f8f6c202c1e26119176c40254dd7fc47750',
    'car-on-a-road-s1286.html': 'b7e0e45b264c2a5fa0a38f06d5f03872deee09c0487286e701d391c66172e2c6',
    'car-passing-50km-h-10-s2994.html': '0dffb1d9125d75702316303da944de9834d9f0f0c7c6060b9074524ca9f5b0df',
    'car-starting-and-departure-s0189.html': '5c2cb80e518c1757911f22f85ef0bc92e455478280b63ed7fa9fbe9db0c37a0a',
    'damaged-muffler-2-moving-car-s0677.html': '81705457a679c6068644f08b6848c57056cc91f50443f6ba5f8605fa731d6c15',
    'damaged-muffler-3-moving-car-s0678.html': '294cb34b83bb7888ae2245154686b0d59f446946d37da381564d6d57c3549886',
    'flight-of-a-pigeon-s0840.html': '67c57bb0f5062136a4488c404e416f39a434dc94ffee550996a3446d7664935e',
    'footsteps-shoe-on-concrete-s0514.html': 'a1ef81474981815bf31ec022cb8a338a454c0b5d40f3364ec0a2c662eb5f2bed',
    'gulls-on-the-harbor-s2573.html': '1b8ba09dfc1460422d01843b6c0bdef7ce078a238cca650041e592393502f0cf',
    'lighter-s0049.html': '4221b6c421f23a8a0808a0187d4921fb562372c82a083cf3b782b1b3e7d1b2e4',
    'old-car-horn-2-s0255.html': '039de09eb825664a81084fdf18380ba2c79b1ec21f64610fb81ea5864f02e900',
    'pigeons-fighting-s0841.html': '1d5aed05a3c2df8724c2e7aa36b1b69d098cba909abadd9400db0f5249b1511e',
    'screeching-tires-1-s2368.html': '27acdf2db9b9d28dd2ed21adba1f98bc62cb64eb3a23299154efdcf0d430e25f',
    'small-chain-5-s0615.html': '22dc19c90c9595f421272649b96961b60b41eefbd77ccc06ac42417b6bfc2414',
    'small-waves-rocks-and-beach-s1445.html': '9fa3e495fb27f6ec9caeee69825666b3963bb6a3fd7a2673fd13bd8d2a7a0e68',
    'village-city-center-1-s1346.html': '5b0c66b46a3973eb25db7ee40e16a93a6afbd275b767a579bd6715b71109d771',
    'wind-in-tall-grass-s0908.html': '153ec87a4b9889efa6c7fa3c9f7115d24a234f25d3178de0056d8cf7f30cd6c1',
}


def page(slug):
    num = re.search(r'-s(\d+)\.html$', slug)[1]
    local = RAW / f'{num}.html'
    if not local.exists():
        r = requests.get(SITE + slug, timeout=30)
        r.raise_for_status()
        local.write_bytes(r.content)
    doc = BeautifulSoup(local.read_bytes(), 'html.parser')
    text = ' '.join(' '.join(doc.stripped_strings).split())
    if not re.search(r'License CC0 \(public domain\)', text):
        raise ValueError(f'{slug} CC0 doğrulanamadı')
    author = re.search(r'Author\s*: (.+?) Sound number\s*: ([\d,]+)', text)
    if not author or int(author[2].replace(',', '')) != int(num):
        raise ValueError(f'{slug} kayıt no veya yazar doğrulanamadı')
    link = urljoin(SITE, doc.select_one('audio source[type="audio/mpeg"]')['src'])
    if not link.startswith(SITE) or '/' + num + '.mp3' not in link:
        raise ValueError(link)
    title = ' '.join(doc.h1.stripped_strings)
    return dict(no=num, url=SITE+slug, author=author[1], link=link, title=title)


def fetch(slug):
    d = page(slug)
    num = d['no']
    path = RAW / (num + '.mp3')
    if '--indir' in sys.argv and not path.exists():
        r = requests.get(d['link'], timeout=90)
        r.raise_for_status()
        check(slug, r.content)
        path.write_bytes(r.content)
    if path.exists():
        check(slug, path.read_bytes())
    (RAW / (num + '.json')).write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding='utf8')
    print(num, d['author'], d['title'], 'CC0', flush=True)


def check(slug, data):
    if hashlib.sha256(data).hexdigest() != SOURCES[slug]:
        raise ValueError(f'{slug} ham kayıt değişti, yeniden kontrol edin')


if __name__ == '__main__':
    RAW.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(fetch, SOURCES))
