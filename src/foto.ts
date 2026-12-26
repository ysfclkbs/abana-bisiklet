// Telefondan gerçek Abana fotoğrafı gönderme: seç, küçült, yolla. Fotoğraflar veritabanında `foto` altında bekler, yalnız proje sahibi indirir (araclar/fotograflar.mjs)
const $ = (i: string): any => document.getElementById(i);
export const GUNLUK = 10, EN_COK = 9e5; // kişi başı gün, base64 uzunluğu: ikisi de database.rules.json'da denetlenir
export interface Foto { veri: string; n: string; /** enlem, boylam, yanılma payı (m) */ yer: [number, number, number] | null; }
export type FotoYolla = (f: Foto, ilerle: (oran: number) => void) => Promise<void>;

/** Uzun kenarı 1600 piksele indirir, JPEG yapar. Yeniden çizildiği için fotoğrafın içindeki gizli bilgiler (konum, telefon modeli) kalmaz */
async function kucult(f: File): Promise<string> {
  const u = URL.createObjectURL(f), im = new Image(); try { im.src = u; await im.decode(); } finally { URL.revokeObjectURL(u); }
  const t = document.createElement('canvas'), c = t.getContext('2d')!;
  try { for (const [en, k] of [[1600, .82], [1600, .68], [1280, .7], [1024, .6]]) {
    const o = Math.min(1, en / Math.max(im.naturalWidth, im.naturalHeight)); t.width = Math.max(1, Math.round(im.naturalWidth * o)); t.height = Math.max(1, Math.round(im.naturalHeight * o)); c.fillStyle = '#fff'; c.fillRect(0, 0, t.width, t.height); c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, 0, t.width, t.height);
    const v = t.toDataURL('image/jpeg', k).split(',')[1] || ''; if (v.startsWith('/9j/') && v.length <= EN_COK) return v;
  } } finally { t.width = t.height = 1; } // iPhone tuval belleğini geç boşaltır
  throw new Error('küçültülemedi');
}

export class FotoGonder {
  private veri = ''; private yer: Foto['yer'] = null; private is = false; private no = 0;
  constructor(private yolla: FotoYolla) {
    for (const i of ['fcek', 'fgal']) { $(i + 'b').onclick = () => $(i).click(); $(i).onchange = (e: any) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) this.sec(f); }; }
    $('fkonum').onchange = () => this.konum(); $('fonay').onchange = () => this.ciz();
    $('fform').onsubmit = (e: Event) => { e.preventDefault(); this.gonder(); }; this.ciz();
  }
  private yaz(m: string, kotu = false) { $('fdurum').textContent = m; $('fdurum').classList.toggle('kotu', kotu); }
  private ciz() { $('fform').hidden = $('fresim').hidden = !this.veri; $('fipucu').hidden = !!this.veri; $('fgon').disabled = this.is || !$('fonay').checked; $('fcekb').disabled = $('fgalb').disabled = $('fnot').disabled = $('fkonum').disabled = $('fonay').disabled = this.is; $('fcubuk').hidden = !this.is; }
  private async sec(f: File) {
    const no = ++this.no; this.yaz('Fotoğraf hazırlanıyor'); try { const v = await kucult(f); if (no !== this.no) return; this.veri = v; $('fresim').src = 'data:image/jpeg;base64,' + v; this.yaz(''); this.ciz(); }
    catch { if (no === this.no) this.yaz('Bu fotoğraf açılamadı. Başka bir fotoğraf seç.', true); }
  }
  private konum() {
    const y = $('fkonumy'), k = $('fkonum'); this.yer = null; if (!k.checked) { y.textContent = 'Konumumu da ekle'; return; } y.textContent = 'Konum alınıyor';
    const olmadi = () => { k.checked = false; y.textContent = 'Konum alınamadı, fotoğraf konumsuz gider'; }; if (!navigator.geolocation) return olmadi();
    navigator.geolocation.getCurrentPosition(p => { if (!k.checked) return; const m = Math.min(99999, Math.round(p.coords.accuracy)); this.yer = [+p.coords.latitude.toFixed(6), +p.coords.longitude.toFixed(6), m]; y.textContent = `Konum eklendi (yaklaşık ${m} m)`; }, olmadi, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  }
  private async gonder() {
    if (this.is || !this.veri || !$('fonay').checked) return; this.is = true; const cubuk = $('fcubuk'); cubuk.value = 0; this.yaz('Gönderiliyor'); this.ciz();
    try {
      await this.yolla({ veri: this.veri, n: $('fnot').value.replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ').trim().slice(0, 140), yer: this.yer }, o => { cubuk.value = o; this.yaz(o < 1 ? `Gönderiliyor, %${Math.round(o * 100)}` : 'Kaydediliyor'); });
      this.veri = ''; $('fresim').removeAttribute('src'); $('fnot').value = ''; $('fkonum').checked = false; this.konum(); this.yaz('Ulaştı, teşekkürler! İstersen bir tane daha gönderebilirsin.');
    } catch (e: any) { this.yaz(e?.message === 'gunluk' ? `Bugünlük ${GUNLUK} fotoğraf hakkın doldu. Yarın yine gönderebilirsin.` : e?.message === 'dolu' ? 'Bekleyen fotoğraf çok, şu an yeni fotoğraf alınamıyor. Birkaç gün sonra yeniden dene.' : 'Gönderilemedi. İnternetini kontrol edip yeniden dene, fotoğrafın duruyor.', true); }
    this.is = false; this.ciz();
  }
}
