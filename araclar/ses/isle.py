"""44,1 kHz oyun seslerini üretir. Kaynaklar ve kesim zamanları bu dosyadadır."""
import json
import math
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / 'araclar/ham/ses'
OUT = ROOT / 'public/ses'
FF = ROOT / 'node_modules/ffmpeg-static/ffmpeg.exe'
sys.path.insert(0, str(RAW / 'python'))

import numpy as np
from scipy import ndimage, signal

SR = 44100
P = SR // 4
files = {}


def samples(t):
    return round(t * SR)


def ff(*args, data=None):
    return subprocess.run([str(FF), '-nostdin', '-loglevel', 'error', *map(str, args)],
                          input=data, stdout=subprocess.PIPE, check=True).stdout


def read(path, ch, start=0, sec=500):
    raw = ff('-ss', start, '-i', path, '-t', sec, '-ar', SR, '-ac', ch, '-f', 'f32le', '-')
    return np.frombuffer(raw, '<f4').reshape(-1, ch).astype(float)


def filt(x, hz, kind='highpass', order=2):
    return signal.sosfiltfilt(signal.butter(order, hz, btype=kind, fs=SR, output='sos'), x, axis=0)


def clip(num, start, sec, lo=60, hi=15000, ch=1, speed=1):
    x = read(RAW / f'{num:04}.mp3', ch, start, sec * speed + .012)
    x = filt(filt(x, lo), hi, 'lowpass')
    return stretch(x, speed)[:samples(sec)]


def stretch(x, speed):
    if speed == 1:
        return x
    return signal.resample_poly(x, 1000, round(1000 * speed), axis=0)


def db(x):
    return 20 * np.log10(np.maximum(1e-10, x))


def rms(x):
    return np.sqrt(np.mean(x*x))


def unit(x):
    return x / rms(x)


def level(x, seconds=.18, amount=.75):
    # Yalnızca kaydın kendi zarfına göre yavaş düzey dengelemesi.
    power = ndimage.uniform_filter1d((x*x).mean(axis=1), samples(seconds))
    a = ndimage.gaussian_filter1d(np.sqrt(np.maximum(power, 1e-12))[::220], 8)
    env = np.interp(np.arange(len(x)) / 220, np.arange(len(a)), a)
    return x * (np.median(env) / np.maximum(env, .15*np.median(env)))[:, None] ** amount


def onset(x, threshold=-26, margin=.001):
    # Başta kayıt tabanından belirgin şekilde ayrılan ilk darbeye git.
    a = np.max(np.abs(x), axis=1)
    pos = np.flatnonzero(a > a.max() * 10**(threshold/20))[0]
    return x[max(0, pos - samples(margin)):]


def one(name, sources, note, x, sec, target=-22, tail=.055):
    n = samples(sec)
    x = x[:n].copy()
    x -= np.mean(x, axis=0)
    a = samples(.00045)
    x[:a] *= np.linspace(0, 1, a)[:, None]
    b = min(samples(tail), len(x)//2)
    x[-b:] *= np.cos(np.linspace(0, np.pi/2, b))[:, None] ** 2
    if len(x) < n:
        x = np.pad(x, ((0, n-len(x)), (0, 0)))
    files[name] = (sources, note, x, target, 0)


def overlap(a, b, n):
    # İlişkili motor periyotlarında çapraz geçişte düzeyin şişmesini önle.
    t = np.linspace(0, np.pi/2, n)[:, None]
    k = np.clip((a[-n:] * b[:n]).mean() / (rms(a[-n:])*rms(b[:n])), -.4, 1)
    return (a[-n:]*np.cos(t) + b[:n]*np.sin(t)) / np.sqrt(1+k*np.sin(2*t))


def loop(name, sources, note, x, sec, cross=.4, target=-21):
    n, k = samples(sec), samples(cross)
    assert len(x) >= n+k, (name, len(x)/SR)
    x = x[:n+k]
    y = np.vstack((overlap(x, x, k), x[k:n]))
    y -= np.mean(y, axis=0)
    # Birleşimi döngünün içine al. Oynatıcının atlama noktası sesin kesintisiz
    # bir bölümünde, ortak kanallarda küçük örnek ve RMS farkı olan yerde.
    a = np.abs(np.diff(y, axis=0)).max(axis=1)
    w = samples(.05)
    power = np.cumsum(y*y, axis=0)
    idx = np.arange(max(k+P, n//4), n-P, 3)
    cost = a[idx-1]/np.mean(a)
    for span in [w, w//5, w*2]:
        ratio = (power[idx]-power[idx-span]) / (power[idx+span]-power[idx])
        cost += np.max(abs(np.log(ratio)), axis=1) * (4 if span == w else 1)
    y = np.roll(y, -int(idx[cost.argmin()]), axis=0)
    files[name] = (sources, note, np.vstack((y[-P:], y, y[:P])), target, sec)


def motor_piece(start, end, freq):
    # Hızlanan gerçek motordaki baskın ateşleme sırasının fazını izle.
    # Bu fazı zaman ekseni yaparak kaydın devir değişimini gider.
    x = clip(677, start, end-start, 35, 8200)
    band = filt(x[:, 0], (60, 97), 'bandpass', 4)
    phase = np.unwrap(np.angle(signal.hilbert(band))) / (2*np.pi)
    phase = ndimage.gaussian_filter1d(phase[::44], 14)
    first, last = math.ceil(phase[65]), math.floor(phase[-65])
    grid = first + np.arange(int((last-first)*SR/freq)) * freq/SR
    y = np.interp(np.interp(grid, phase, np.arange(len(phase))*44), np.arange(len(x)), x[:, 0])
    return unit(level(y[:, None], .12, .92))


def engines():
    # Üç ayrı yüklenmenin aynı fazdaki gerçek çevrimlerini birleştir.
    hz = 128
    x = motor_piece(9.0, 12.28, hz)
    k = samples(12/hz)
    for start, end in [(6.46, 7.85), (47.96, 49.4)]:
        y = motor_piece(start, end, hz)
        x = np.vstack((x[:-k], overlap(x, y, k), y[k:]))
    # Tizlerde ardışık yüklenmelerin tını farkını azalt, temel frekansı koru.
    hi = filt(x, 550)
    x = x - .57*hi + .37*level(hi, .18)
    loop('araba/devir_yuksek', [677], 'Üç hızlanma, ateşleme fazına göre sabitleme, perde ayarı ve birleştirme', x, 3.125, 12/hz)
    x = clip(678, 18.35, 4.4, 40, 9000, speed=1.076)
    loop('araba/devir_orta', [678], 'Sabit sürüş, 18,35 sn’den kesim ve %7,6 hızlandırma', level(x), 4, .26)
    x = clip(678, 41.95, 4.75, 26, 7200, speed=.96)
    loop('araba/rolanti', [678], 'Durmuş aracın rölantisi, 41,95 sn’den kesim ve %4 yavaşlatma', level(x), 4.1, .28)


def car():
    engines()
    x = onset(clip(189, 0, 2.2, 38, 9500, speed=.96), -28)
    one('araba/mars', [189], 'Marş, tutuş ve ilk rölanti, %4 yavaşlatma', x, 1.73, -20, .28)
    x = onset(clip(1524, 0, .97, 75, 11000, speed=1.11))
    one('araba/kapi_ac', [1524], 'Mandal ve açılış, hafif sıkıştırılmış süre', x, .69, -24)
    x = onset(clip(1526, 3.25, .65, 42, 9500, speed=.88), -31)
    one('araba/kapi_kapa', [1526], 'Metal kapının kapanışı, gövde tonu pesleştirildi', x, .53, -24)
    # Eski araçtan iki farklı gerçek korna perdesi.
    a = onset(clip(255, 0, .68, 150, 6800, speed=.93))
    b = onset(clip(260, 0, .68, 155, 6500, speed=.86))
    n = min(len(a), len(b))
    one('araba/korna', [255, 260], 'İki otomobil kornası, birlikte başlayacak biçimde kesim ve perde ayarı', unit(a[:n]) + .64*unit(b[:n]), .55, -18, .06)
    loop('araba/lastik_yol', [1286], '26. saniyeden sabit asfalt uğultusu, alt frekans temizliği', clip(1286, 26, 6, 110, 9800), 5.2)
    x = clip(2368, .22, 2.04, 320, 4600, speed=.85)
    loop('araba/lastik_kayma', [2368], 'Lastik gıcırtısı, tiz azaltma ve yavaşlatma', level(x), 1.65, .26, -23)
    x = clip(2994, 12, 5.6, 70, 10000)
    loop('araba/gecis', [2994], '50 km/sa dış geçişin yaklaşma bölümü, mesafe değişimi için kayıt zarfı dengelendi', level(x, .32, .98), 4.8, .58)


def bike():
    x = onset(clip(1102, .05, 1.6, 450, 12500), -30)
    one('bisiklet/zil', [1102], 'Gerçek çift vuruş, uzun metal kuyruğunu yumuşatarak kesim', x, 1.2, -20, .28)
    x = clip(1282, 22, 6, 380, 5400)
    x = level(x + .64*clip(1282, 30, 6, 410, 5100), .075, .82)
    loop('bisiklet/lastik_asfalt', [1282], 'Sürüşün sabit kısmı, 22 ve 30. saniyelerden iki kesit', x, 5.4)
    # Sert zemin için gerçek lastik darbelerini kullan, elektronik darbe üretme.
    body = clip(1282, 12, 5.6, 80, 3700)
    bumps = clip(1285, 5, 5.6, 90, 1400)
    y = unit(body) + .78*unit(bumps)
    # Taş aralıkları. Vurgulanan sinyalin tamamı iki bisiklet kaydından.
    cuts = np.arange(0, len(y), samples(.116))
    indices = np.sort(np.r_[cuts, cuts+samples(.024), cuts+samples(.095)])
    y *= np.interp(np.arange(len(y)), indices, np.tile([1.34, .82, .8], len(cuts)))[:, None]
    loop('bisiklet/lastik_parke', [1282, 1285], 'Asfalt ve çakıl sürüşlerindeki tok darbeler, derz ritmine göre düzey vurgusu', y, 5.104)
    x = clip(1284, 8, 5.7, 110, 11500)
    loop('bisiklet/lastik_toprak', [1284], 'Çakıllı yolda 8. saniyeden kesim ve dengeleme', level(x), 5.1)
    x = clip(615, .2, 4.1, 1200, 9000)
    y = clip(615, 3.6, 4.1, 950, 6600, speed=.88)
    loop('bisiklet/zincir', [615], 'Küçük metal zincirin iki farklı kesiti, düzey dengesi ve tiz süzme', level(unit(x)+unit(y), .09), 3.6, .34, -24)
    x = clip(140, 17.8, 3.1, 550, 11900)
    loop('bisiklet/disli', [140], 'Boşta dönen arka göbek, 17,8. saniyeden kesim', x, 2.5, .19, -23)


def outdoor():
    for name, src, start, sec, lo, hi, ch, note in [
        ('deniz', 1445, 48, 24, 55, 12800, 2, 'Küçük kayalara vuran dalgalar'),
        ('ruzgar', 908, 17, 13, 85, 7100, 1, 'Uzun otların arasından geçen rüzgâr'),
        ('kasaba_gunduz', 1346, 7, 28, 115, 10000, 2, 'Köy merkezi, kuşlar ve uzak yol'),
        ('gece', 1880, 19, 23, 220, 8400, 1, 'Çayırda cırcır böcekleri')]:
        x = clip(src, start, sec+1.3, lo, hi, ch)
        loop('cevre/'+name, [src], f'{note}, {start}. saniyeden kesim', x, sec, 1.2, -23)
    for i, start in enumerate([.93, 2.45, 4.30, 5.8], 1):
        x = clip(2573, start-.045, 1.25, 480, 6000)
        x = onset(x, -19, .0015)
        x *= np.interp(np.arange(len(x))/SR, [0, .24, .43, .88], [1, 1, .24, .06])[:, None]
        one(f'cevre/marti_{i}', [2573], f'Limandaki ayrı ötüş, {start:g} sn, arka plan azaltıldı', x, 1.07, -23, .27)
    for i, (a, b) in enumerate([(1.4, 7.9), (9.98, 13.95)], 1):
        x = onset(clip(840, 0, 2.1, 145, 11000, speed=[1, .94][i-1]), -30)
        mix = np.zeros((samples(2), 1))
        mix[:len(x[:len(mix)])] = unit(x[:len(mix)])
        for t, pos in [(.055, a), (.18, b)]:
            y = clip(841, pos, 1.64, 160, 10500)
            y *= np.sin(np.linspace(0, np.pi, len(y)))[:, None] ** .65
            mix[samples(t):samples(t)+len(y)] += .68 * unit(y)
        one(f'cevre/guvercin_{i}', [840, 841], f'Kalkışa iki ayrı kanat çırpışı eklendi ({a:g} ve {b:g} sn)', mix, 1.95, -22, .34)


def notice():
    # Kısa özgün bildirim. Çarpma, gövde ve farklı hızlarda sönen üst tonlar.
    t = np.arange(samples(1.12))/SR
    out = np.zeros_like(t)
    for start, hz, vol in [(0, 587.33, .68), (.105, 880, .5), (.21, 1174.66, .47)]:
        u = np.maximum(0, t-start)
        for k, a, decay in [(1, 1, .21), (2.008, .31, .116), (3.17, .11, .065), (.5, .29, .19)]:
            out += vol*a*(1-np.exp(-u/.002))*np.exp(-u/decay)*np.sin(2*np.pi*hz*k*u)
    for delay, amp in [(.032, .13), (.058, .09), (.094, .045)]:
        n = samples(delay)
        out[n:] += amp*out[:-n].copy()
    one('olay/durak', [], 'Sönümlü üst tonlar ve üç kısa yansıma, çevrimdışı üretim', out[:, None], 1.12, -21, .12)


def events():
    for mode, times in [('yuru', [1.54, 2.24, 2.94, 3.64, 4.36, 5.08]),
                        ('kos', [1.12, 2.52, 3.24, 6.82, 7.54, 8.26])]:
        walk = mode == 'yuru'
        for i, t in enumerate(times, 1):
            x = clip(514, t-.105, .41, 74 if walk else 60, 6700 if walk else 10200, speed=.91 if walk else 1)
            x = onset(x, -25)
            one(f'adim/{mode}_{i}', [514], f'Betonda spor ayakkabı, {t:g} sn, '+('yumuşak basış yavaşlatıldı' if walk else 'sert basış'),
                x, .278 if walk else .218, -28 if walk else -26, .05)
    for i, t in enumerate([.4, .8, 1.18, 1.94, 2.32], 1):
        x = onset(clip(1767, t-.075, .29, 160, 12200), -30)
        one(f'olay/alkis_{i}', [1767], f'Tek kişinin vuruşu ({t:g} sn), oda kuyruğu kısaltıldı', x, .166, -29, .07)
    for i, (src, start) in enumerate([(655, .19), (119, 0)], 1):
        x = onset(clip(src, start, .56, 42, 2200, speed=.84), -28)
        one(f'olay/carpma_{i}', [src], 'Sac gövde darbesi, mekanizma tizleri süzüldü ve pesleştirildi', x, .42, -24, .1)
    x = onset(clip(49, .03, .87, 240, 13400), -32)
    one('olay/cakmak', [49], 'İlk çakış ve kısa alev sesi', x, .67, -27)
    notice()


def prepare():
    car()
    bike()
    outdoor()
    events()


def lufs(x):
    # BS.1770. 400 ms'den kısa tek vuruşlarda sadece ölçüm kopyasını uzat.
    if len(x) < samples(.4):
        x = np.pad(x, ((0, samples(.4)-len(x)), (0, 0)))
    fmt = ['-f', 'f32le', '-ar', str(SR), '-ac', str(x.shape[1])]
    result = subprocess.run([str(FF), '-hide_banner', '-nostats', *fmt, '-i', '-',
                             '-af', 'ebur128=framelog=verbose', '-f', 'null', '-'],
                            input=x.astype('<f4').tobytes(), stderr=subprocess.PIPE, check=True)
    return float(re.findall(rb'I:\s*(-?[\d.]+) LUFS', result.stderr)[-1])


def true_peak(x):
    return db(np.max(abs(signal.resample_poly(x, 4, 1, axis=0))))


def encode(path, x):
    ch = x.shape[1]
    path.parent.mkdir(parents=True, exist_ok=True)
    ff('-y', '-f', 'f32le', '-ar', SR, '-ac', ch, '-i', '-', '-map_metadata', '-1',
       '-codec:a', 'libmp3lame', '-b:a', '128k' if ch == 2 else '96k', '-write_xing', 1,
       path, data=x.astype('<f4').tobytes())


def master(name):
    _, _, x, target, sec = files[name]
    path = OUT / (name+'.mp3')
    x = unit(x)*.06
    x *= 10**((target-lufs(x))/20)
    # Tepe kazancını her iki kanalda birlikte, darbeyi kesmeden yumuşat.
    for _ in range(3):
        a = np.max(abs(x), axis=1)
        if a.max() < .68:
            break
        peak = ndimage.maximum_filter1d(a, samples(.005))
        g = ndimage.gaussian_filter1d(.61 / np.maximum(.61, peak), samples(.00085))
        x *= g[:, None]
        x *= 10**((target-lufs(x))/20)
    for _ in range(4):
        encode(path, x)
        y = read(path, x.shape[1])
        peak, lu = true_peak(y), lufs(y)
        if peak <= -1.3 and abs(lu-target) < .35:
            break
        delta = min(-1.75-peak, target-lu)
        if abs(delta) < .05:
            break
        x *= 10**(delta/20)
    print(f'{name:26} {peak:5.1f} dBTP {lu:5.1f} LUFS  {path.stat().st_size:6} B', flush=True)


def document():
    out = ['# Abana oyun sesleri', '',
           'Kaynak sütunundaki her bağlantı o sesin kendi lisans ve yazar sayfasını açar. '
           'BigSoundBank kayıtları [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.tr) kapsamındadır. '
           'İndirme betiği bu beyanı her sayfada ayrı denetler.', '',
           'Tüm yeni sesler 44,1 kHz MP3. Kesimden sonra frekans süzme, DC giderme, düzey ayarı ve tepe denetimi yapıldı. '
           'Tek vuruşların sonu yumuşatıldı. Döngülerde çapraz geçiş ve her iki uçta aynı döngüden 250 ms pay var.', '',
           '| Dosya | Kayıt | Yapan | Lisans | Özel işlem |', '|---|---|---|---|---|']
    for name, (nums, note, *_) in sorted(files.items()):
        records = [json.loads((RAW / f'{n:04}.json').read_text(encoding='utf8')) for n in nums]
        links = ' + '.join(f'[{r["title"]}]({r["url"]})' for r in records) or 'araclar/ses/isle.py · notice()'
        by = ' + '.join(dict.fromkeys(r['author'] for r in records)) or 'Bu proje için Codex'
        license = 'CC0' if nums else 'Özgün, dış kayıt yok'
        note = re.sub(r'(?<=\d)\.(?=\d)', ',', note)
        out.append(f'| {name}.mp3 | {links} | {by} | {license} | {note} |')
    out += ['| cay.mp3 | Oyun sahibinin mevcut dosyası | Belirtilmemiş | Beyan yok | Değiştirilmedi |', '',
            '## Kayıt sınırları', '',
            'Kıyı ve kasaba için başka yerlerde çekilmiş alan kayıtları, Toros için çeşitli otomobiller kullanıldı. '
            'Yüksek devir tabanı gerçek motorun hızlanan kesitlerinden, zaman ekseni düzeltilerek hazırlandı. '
            'Devirler dört silindirli, dört zamanlı motor varsayımıyla sesten ölçülür. '
            'Yürüme ve koşma aynı beton kaydındaki farklı basışlardır. Alkış stüdyo kaydıdır. '
            'Parke, zincir, sürü ve çarpma, tabloda belirtilen fiziksel seslerin işlenmiş yorumlarıdır.', '',
            '## Birebir kayıt bulunamadı', '',
            'Kilit parke ve bisiklet zinciri için hesap gerektiren iki adayı indirmedim. '
            'Adaylar [kilit taşında bisiklet](https://freesound.org/people/klankbeeld/sounds/392354/) '
            've [pedal çevirme](https://freesound.org/people/Rudmer_Rotteveel/sounds/719482/). '
            'Freesound dosyaları pakette kullanılmadı.']
    (OUT / 'KAYNAKLAR.md').write_text('\n'.join(out)+'\n', encoding='utf8')


if __name__ == '__main__':
    from concurrent.futures import ThreadPoolExecutor
    from kaynak import SOURCES, check
    for slug in SOURCES:
        num = re.search(r'-s(\d+)\.html$', slug)[1]
        check(slug, (RAW / (num + '.mp3')).read_bytes())
    prepare()
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(master, sys.argv[1:] or files))
    document()



