"""Dağıtılacak MP3'leri yeniden çöz, ses.ts ile aynı döngü noktalarını sına."""
from concurrent.futures import ThreadPoolExecutor
from collections import defaultdict
import hashlib
import re
import subprocess

from isle import FF, OUT, P, ROOT, SR, db, lufs, np, read, rms, samples, true_peak

TS = (ROOT / 'src/ses.ts').read_text(encoding='utf8')
TABLE = {ad: (float(t), int(r or 0)) for ad, t, r in
         re.findall(r"'([^']+)': \{ sure: ([.\d]+)(?:, devir: (\d+))? \}", TS)}
BANDS = {'rolanti': ((82, 97), 3), 'devir_orta': ((184, 220), 3), 'devir_yuksek': ((117, 139), 1)}


def rpm_track(y, band, order):
    # Dört zamanlı dört silindir: iki ateşleme/devir. 0,5 sn Hann, 0,1 sn adım.
    readings = []
    for i in range(0, len(y)-SR//2+1, SR//10):
        s = y[i:i+SR//2, 0] * np.hanning(SR//2)
        fft = np.abs(np.fft.rfft(s, n=SR*4))
        low, high = (int(edge*4) for edge in band)
        j = low + np.argmax(fft[low:high])
        a, b, c = np.log(fft[j-1:j+2])
        freq = (j + (a-c)/(2*(a-2*b+c)))/4
        readings.append(freq*30/order)
    return np.array(readings)


def check(path):
    ad = path.relative_to(OUT).with_suffix('').as_posix()
    size = path.stat().st_size
    info = subprocess.run([str(FF), '-hide_banner', '-i', str(path)], stderr=subprocess.PIPE).stderr
    ch = 2 if b'44100 Hz, stereo' in info else 1
    spec = re.search(rb'Audio: mp3[^,]*, (\d+) Hz, (stereo|mono), [^,]+, (\d+) kb/s', info)
    assert spec and int(spec[1]) == SR, (ad, info[:400])
    rate = int(spec[3])
    x = read(path, ch)
    peak, lu = true_peak(x), lufs(x)
    start = np.argmax(np.abs(x).max(axis=1) > np.max(abs(x))*.01)*1000/SR
    dc = np.max(abs(x.mean(axis=0)))
    errs = []
    if ad == 'cay':
        assert hashlib.sha256(path.read_bytes()).hexdigest() == '8429417ee4acb464fee3a199d79043021e2eac1a27c5b55ad5c6de5bd357b86e'
    else:
        stereo = ad in ('cevre/deniz', 'cevre/kasaba_gunduz')
        if (ch, rate) != ((2, 128) if stereo else (1, 96)):
            errs.append(f'{ad} kanal/veri hızı')
        if peak > -1 or dc > .001 or (ad not in TABLE and start > 5):
            errs.append(f'{ad} tepe {peak:.2f}, DC {dc:.6f}, başlangıç {start:.2f} ms')
    seam = rpm = None
    if ad in TABLE:
        length, expected = TABLE[ad]
        n = samples(length)
        assert abs(len(x) - n - 2*P) < 50, (ad, len(x), n)
        y = x[P:P+n]
        three = np.tile(y, (3, 1))
        normal = np.quantile(abs(np.diff(y, axis=0)), .99, axis=0)
        w = samples(.05)
        jumps, differences = [], []
        for i in [n, 2*n]:
            jumps.append(np.max(abs(three[i]-three[i-1]) / normal))
            differences.append(max(abs(db(rms(three[i-w:i,j])/rms(three[i:i+w,j]))) for j in range(ch)))
        seam = (length, max(jumps), max(differences))
        if seam[1] > 1 or seam[2] > 1:
            errs.append(f'{ad} ek yeri {seam}')
        if expected:
            r = rpm_track(y, *BANDS[path.stem])
            rpm = (np.median(r), r.min(), r.max(), expected)
            if round(rpm[0]) != expected or (r.max()-r.min()) > .04*expected:
                errs.append(f'{ad} devir {rpm}')
    return (ad, len(x)/SR, peak, lu, size, start, dc, ch, rate, seam, rpm, errs)


def report():
    with ThreadPoolExecutor(3) as pool:
        rows = list(pool.map(check, sorted(OUT.rglob('*.mp3'))))
    assert len(rows) == 48 and len(TABLE) == sum(r[9] is not None for r in rows) == 15
    total = sum(r[4] for r in rows)
    errors = []
    groups = defaultdict(list)
    lines = ['# Abana ses ölçümleri', '',
             f'{len(rows)-1} yeni MP3 ve özgün çay dosyası toplam **{total:,} bayt**. '
             f'Yeni MP3’ler {sum(r[4] for r in rows if r[0]!="cay"):,} bayt. Sınır 3.000.000 bayt.'.replace(',', '.'),
             '', 'Tüm ölçümler dağıtılan MP3’ler çözüldükten sonra alındı. Süre, döngülerde iki uca eklenen payları da içerir. '
             'Tümü 44,1 kHz. Tepe 4 kat üst örneklemeyle ölçüldü. LUFS-I için FFmpeg EBU R128 kullanıldı. '
             '400 ms’den kısa vuruşlarda ölçüm kopyasının sonuna tek bloğu tamamlayacak kadar sessizlik eklendi. '
             'Başlangıç ölçütü tepenin 40 dB altının ilk geçildiği andır. Çay sahibinin değiştirilmeyen dosyasıdır ve yeni seslerin sınırlarından muaftır.',
             '', '| Dosya | sn | dBTP | LUFS-I | Bayt | Başlangıç (ms) | Kanal · kb/sn |',
             '|---|---:|---:|---:|---:|---:|---:|']
    if total >= 3000000:
        errors.append('Paket sınırı aşıldı')
    for ad, sec, peak, lu, size, start, dc, ch, rate, seam, rpm, errs in rows:
        errors.extend(errs)
        if re.search(r'_\d+$', ad):
            groups[ad[:-2]].append(lu)
        onset = '—' if seam else f'{start:.2f}'
        lines.append(f'| {ad}.mp3 | {sec:.3f} | {peak:.2f} | {lu:.1f} | {size} | {onset} | {ch} · {rate} |')
    lines += ['', '## Üç tekrarlı döngü deneyi', '',
              'ses.ts tablosundaki sürenin 0,25 sn’den başlayan bölümü art arda üç kez birleştirildi. '
              'Tablo iki ek yerinin ve tüm kanalların en büyük değerini gösterir. Örnek farkı, aynı kanaldaki mutlak komşu örnek farklarının yüzde 99 değerine bölündü. '
              'Düzey, sınırın iki yanındaki 50 ms RMS pencerelerinde karşılaştırıldı. Kontrol eşikleri 1,0 ve 1 dB. Bu sınama dinleyici değerlendirmesinin yerini tutmaz.', '',
              '| Döngü | Net sn | Örnek farkı / P99 | RMS farkı (dB) |', '|---|---:|---:|---:|']
    for row in rows:
        if row[9]:
            t, jump, diff = row[9]
            lines.append(f'| {row[0]} | {t:.6f} | {jump:.3f} | {diff:.3f} |')
    lines += ['', '## Motor', '', 'Dört silindirli dört zamanlı motor varsayımıyla ateşleme Hz × 30. '
              'Yarım saniyelik Hann penceresi 100 ms kaydırıldı. Rölanti ile orta devirde üçüncü harmonik, yüksekte temel bileşen izlendi. '
              'Bunlar zaman ekseni işlendikten sonraki devir tahminleridir. Kaynak araçtan takometre verisi alınmadı.', '',
              '| Döngü | Ortanca dev/dk | En az | En çok | Oyundaki değer |', '|---|---:|---:|---:|---:|']
    for row in rows:
        if row[10]:
            med, lo, hi, game = row[10]
            lines.append(f'| {row[0]} | {med:.1f} | {lo:.1f} | {hi:.1f} | {game} |')
    lines += ['', '## Çeşitler', '']
    for name, values in groups.items():
        diff = max(values)-min(values)
        lines.append(f'- {name} grubunda {len(values)} ayrı vuruş arasındaki en büyük fark {diff:.1f} LU.')
        if diff > 1.5:
            errors.append(name)
    lines.append(f'- Yeni dosyalarda en büyük mutlak DC ortalaması {max(r[6] for r in rows if r[0]!="cay"):.6f}.')
    dest = ROOT / 'araclar/ses/OLCUMLER.md'
    dest.write_text('\n'.join(lines)+'\n', encoding='utf8')
    print(total, 'bayt', len(rows), 'dosya', len(TABLE), 'döngü')
    if errors:
        raise SystemExit('\n'.join(errors))


if __name__ == '__main__':
    report()
