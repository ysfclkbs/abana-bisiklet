// Kare hızı düşünce çözünürlüğü kademeli azaltır, rahatlayınca geri açar.
// Azaltmak işe yaramıyorsa (tarayıcı 30 kareye kilitliyse ya da yavaşlatan işlemciyse) netliği boşuna bozmaz.
const HEDEF = 50, ALT = .7, COK_YAVAS = 27, EN_ALT = .55;
export class Cozunurluk {
  pr = 1; private once = 0; private oncePr = 1; private kilit = false; private rahat = 0; private deneme = 0; private yukseltti = false;
  /** Çözünürlük artık düşürülemiyor ya da düşürmek işe yaramadı */
  get dar() { return this.kilit || this.pr <= ALT + .001; }
  sifirla() { this.pr = 1; this.once = 0; this.kilit = false; this.rahat = this.deneme = 0; this.yukseltti = false; }
  // f: son birkaç saniyenin ortalama kare hızı. Çözünürlük değiştiyse true döner
  olc(f: number): boolean {
    const eski = this.pr;
    if (this.once) { const ise = f >= this.once * 1.05; this.once = 0; if (!ise && f >= COK_YAVAS) { this.pr = this.oncePr; this.kilit = true; return this.pr !== eski; } }
    if (f < HEDEF) { this.rahat = 0; if (this.yukseltti) { this.deneme++; this.yukseltti = false; } const alt = f < COK_YAVAS ? EN_ALT : ALT; if (this.pr > alt + .001 && (!this.kilit || f < COK_YAVAS)) { this.once = f; this.oncePr = this.pr; this.pr = Math.max(alt, this.pr * (f < COK_YAVAS ? .82 : .9)); } }
    else if (f > HEDEF + 6) { this.rahat++; if (this.yukseltti && this.rahat > 3) this.yukseltti = false; if (this.pr < 1 && this.rahat >= 8 && this.deneme < 2) { this.pr = Math.min(1, this.pr / .9); this.rahat = 0; this.yukseltti = true; } }
    return this.pr !== eski;
  }
}
