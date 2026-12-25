// Otomatik kalite: en yüksekten başlar, ölçülen kare hızına göre iner ya da çıkar. Düzeyler: -1 en düşük, 0 düşük, 1 orta, 2 yüksek
export type Duzey = -1 | 0 | 1 | 2;
/** Oyun her cihazda en yüksekten başlar, yetişemezse ölçüme göre iner. guclu: ağır doku süzmesini ve yumuşak gölgeyi de kaldırır (bunlar oyun sürerken donma olmadan değiştirilemez) */
export function cihazTahmini(kart: string): { bas: Duzey; tavan: Duzey; guclu: boolean } {
  if (/SwiftShader|llvmpipe|Basic Render|Software/i.test(kart)) return { bas: -1, tavan: 0, guclu: false }; // ekran kartı yok
  return { bas: 2, tavan: 2, guclu: /\bRTX|GTX (10[678]0|16)|Radeon RX [5-9]\d{3}|\bRX [5-9]\d{3}|Arc\W+\w?[57]\d\d|Apple M\d/i.test(kart) };
}
export class OtoKalite {
  duzey: Duzey; private iyi = 0; private yavas = 0; private yeni = false; private kilit = false;
  constructor(bas: Duzey, private tavan: Duzey) { this.duzey = Math.min(bas, tavan) as Duzey; }
  /** f: son saniyelerin kare hızı; dar: çözünürlük artık düşürülemiyor ya da düşürmek işe yaramadı; tam: çözünürlük tam. Düzey değiştiyse true */
  olc(f: number, dar: boolean, tam: boolean): boolean {
    this.yavas = f < 40 ? this.yavas + 1 : 0; // iki ölçüm üst üste 40'ın altındaysa çözünürlük denemelerini beklemez
    if (f < 28 || this.yavas > 1 || f < 48 && (dar || this.yeni)) { this.iyi = this.yavas = 0; if (this.yeni) this.kilit = true; this.yeni = false; if (this.duzey > -1) { this.duzey--; return true; } return false; }
    // yarım dakika boyunca rahatsa bir üst düzeyi dener; kaldıramazsa geri iner ve bir daha denemez
    if (f > 56 && tam) { if (++this.iyi >= 4) this.yeni = false; if (this.iyi >= 12 && !this.kilit && this.duzey < this.tavan) { this.iyi = 0; this.yeni = true; this.duzey++; return true; } } else this.iyi = 0; return false;
  }
}
