// Yönetici paneli: sohbete /admin <parola> yazınca açılır; parolasız yazılırsa panel sorar. Yetkiyi bu sayfa değil sunucudaki kurallar verir (database.rules.json): parola yanlışsa atma isteği reddedilir.
const $ = (i: string): any => document.getElementById(i);
export const ATMA_SURE = 10 * 60e3;
export interface YonetimAg { /** kendisi dışındaki oyuncular */ kisiler(): { uid: string; ad: string }[]; gir(parola: string): Promise<void>; at(uid: string, sure: number): Promise<void>; }

export class Yonetim {
  private girdi = false; private imza = ''; private emin = ''; private eminT = 0;
  constructor(private ag: YonetimAg) {
    $('yform').onsubmit = (e: Event) => { e.preventDefault(); this.dene($('yparola').value.trim()); };
    $('yliste').onclick = async (e: any) => {
      const u = e.target.dataset?.at; if (!u) return; const ad = e.target.dataset.ad;
      if (this.emin !== u) { this.emin = u; clearTimeout(this.eminT); this.eminT = window.setTimeout(() => { this.emin = ''; this.ciz(true); }, 4000); return this.ciz(true); }
      this.emin = ''; try { await ag.at(u, ATMA_SURE); this.yaz(`${ad} oyundan çıkarıldı, 10 dakika giremez.`); } catch { this.yaz(`${ad} çıkarılamadı. Bağlantını kontrol edip yeniden dene.`); } this.ciz(true);
    };
  }
  private async dene(p: string) {
    if (!p) return; const g = $('yparola'); $('ygir').disabled = true; this.yaz('Deneniyor');
    try { await this.ag.gir(p); this.girdi = true; this.yaz(''); } catch { this.yaz('Parola yanlış ya da bağlantı yok.'); } g.value = ''; $('ygir').disabled = false; this.ciz(true); if (!this.girdi) g.focus();
  }
  private yaz(m: string) { $('ydurum').textContent = m; }
  /** Panel açılınca ve açıkken oyuncular değiştikçe */
  ciz(zorla = false) {
    if ($('yonetim').hidden) return; $('yform').hidden = this.girdi; $('yliste').hidden = !this.girdi; if (!this.girdi) return;
    const l = this.ag.kisiler().sort((a, b) => a.ad.localeCompare(b.ad, 'tr')), im = this.emin + '|' + l.map(k => k.uid + k.ad).join('|'); if (!zorla && im === this.imza) return; this.imza = im;
    const L = $('yliste'); L.replaceChildren(); if (!l.length) { const e = document.createElement('li'); e.textContent = 'Senden başka oyuncu yok.'; L.append(e); }
    for (const k of l) { const e = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button'), em = this.emin === k.uid; s.textContent = k.ad; b.textContent = em ? 'Eminim, çıkar' : 'Oyundan çıkar'; b.dataset.at = k.uid; b.dataset.ad = k.ad; b.classList.toggle('emin', em); b.setAttribute('aria-label', `${k.ad}: ${b.textContent}`); e.append(s, b); L.append(e); }
  }
  /** Panel açılınca: parola komutla geldiyse hemen denenir, gelmediyse yazı kutusu hazır olur */
  acildi(parola: string) { this.yaz(''); this.emin = ''; this.ciz(true); if (this.girdi) return; if (parola) this.dene(parola); else $('yparola').focus(); }
}

/** Atılan oyuncu: süre dolana dek giriş düğmesi kapalı durur */
export function atildiBak(bitis: number) {
  const b = $('basla'), y = $('atildi'), bak = () => { const k = Math.ceil((bitis - Date.now()) / 60e3); if (k <= 0) { y.hidden = true; b.disabled = false; return clearInterval(z); } y.hidden = false; b.disabled = true; y.textContent = `Yönetici seni oyundan çıkardı. ${k} dakika sonra yeniden girebilirsin.`; }, z = setInterval(bak, 5000); bak();
}
