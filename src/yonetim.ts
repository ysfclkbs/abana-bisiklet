// Yönetici paneli: sohbete /admin <parola> yazınca açılır; parolasız yazılırsa panel sorar. Yetkiyi bu sayfa değil sunucudaki kurallar verir (database.rules.json): parola yanlışsa atma isteği reddedilir.
const $ = (i: string): any => document.getElementById(i);
/** Yasak değil: çıkarma haberinin oyuncuya ulaşması için gereken süre */
export const ATMA_SURE = 8e3;
export interface YonetimAg { /** indirilmeyi bekleyen fotoğraf sayısı */ foto(): number; /** kendisi dışındaki oyuncular */ kisiler(): { uid: string; ad: string }[]; gir(parola: string): Promise<void>; at(uid: string, sure: number): Promise<void>; sohbetSil(): Promise<void>; torosGetir(): Promise<void>; }

export class Yonetim {
  private girdi = false; private imza = ''; private emin = ''; private eminT = 0;
  constructor(private ag: YonetimAg) {
    $('yform').onsubmit = (e: Event) => { e.preventDefault(); this.dene($('yparola').value.trim()); };
    $('ytoros').onclick = () => this.is(ag.torosGetir(), 'Toros yerine getirildi.');
    // geri alınamaz: ikinci basışta silinir
    let sil = 0; const silY = (a: boolean) => { const b = $('ysohbet'); b.textContent = a ? 'Eminim, hepsini sil' : 'Sohbeti temizle'; b.classList.toggle('emin', a); clearTimeout(sil); sil = a ? window.setTimeout(() => silY(false), 4000) : 0; }; $('ysohbet').onclick = () => { if (!sil) return silY(true); silY(false); this.is(ag.sohbetSil(), 'Sohbet herkeste temizlendi.'); };
    $('yliste').onclick = async (e: any) => {
      const u = e.target.dataset?.at; if (!u) return; const ad = e.target.dataset.ad;
      if (this.emin !== u) { this.emin = u; clearTimeout(this.eminT); this.eminT = window.setTimeout(() => { this.emin = ''; this.ciz(true); }, 4000); return this.ciz(true); }
      this.emin = ''; try { await ag.at(u, ATMA_SURE); this.yaz(`${ad} oyundan çıkarıldı.`); } catch { this.yaz(`${ad} çıkarılamadı. Bağlantını kontrol edip yeniden dene.`); } this.ciz(true);
    };
  }
  private async dene(p: string) {
    if (!p) return; const g = $('yparola'); $('ygir').disabled = true; this.yaz('Deneniyor');
    try { await this.ag.gir(p); this.girdi = true; this.yaz(''); } catch { this.yaz('Parola yanlış ya da bağlantı yok.'); } g.value = ''; $('ygir').disabled = false; this.ciz(true); if (!this.girdi) g.focus();
  }
  private is(p: Promise<void>, m: string) { p.then(() => this.yaz(m), () => this.yaz('Olmadı. Bağlantını kontrol edip yeniden dene.')); }
  private yaz(m: string) { $('ydurum').textContent = m; }
  /** Panel açılınca ve açıkken oyuncular değiştikçe */
  ciz(zorla = false) {
    if ($('yonetim').hidden) return; $('yform').hidden = this.girdi; $('yliste').hidden = $('yisler').hidden = $('yfoto').hidden = !this.girdi; if (!this.girdi) return; { const n = this.ag.foto(), m = n ? `${n} yeni fotoğraf var. Bilgisayarında Fotograflar.bat ile indir.` : 'Yeni fotoğraf yok.'; if ($('yfoto').textContent !== m) $('yfoto').textContent = m; }
    const l = this.ag.kisiler().sort((a, b) => a.ad.localeCompare(b.ad, 'tr')), im = this.emin + '|' + l.map(k => k.uid + k.ad).join('|'); if (!zorla && im === this.imza) return; this.imza = im;
    const L = $('yliste'); L.replaceChildren(); if (!l.length) { const e = document.createElement('li'); e.textContent = 'Senden başka oyuncu yok.'; L.append(e); }
    for (const k of l) { const e = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button'), em = this.emin === k.uid; s.textContent = k.ad; b.textContent = em ? 'Eminim, çıkar' : 'Oyundan çıkar'; b.dataset.at = k.uid; b.dataset.ad = k.ad; b.classList.toggle('emin', em); b.setAttribute('aria-label', `${k.ad}: ${b.textContent}`); e.append(s, b); L.append(e); }
  }
  /** Panel açılınca: parola komutla geldiyse hemen denenir, gelmediyse yazı kutusu hazır olur */
  acildi(parola: string) { this.yaz(''); this.emin = ''; this.ciz(true); if (this.girdi) return; if (parola) this.dene(parola); else $('yparola').focus(); }
}

/** Çıkarılan oyuncu ne olduğunu girişte okur. Yasak yoktur: düğme yalnızca sunucudaki birkaç saniyelik kayıt dolana dek kapalı kalır */
export function atildiBak(bitis: number) {
  const b = $('basla'), y = $('atildi'), bak = () => { const k = bitis > Date.now(); b.disabled = k; y.textContent = 'Yönetici seni oyundan çıkardı. ' + (k ? 'Birkaç saniye sonra yeniden girebilirsin.' : 'İstersen yeniden girebilirsin.'); if (!k) clearInterval(z); }, z = window.setInterval(bak, 300); y.hidden = false; bak();
}
