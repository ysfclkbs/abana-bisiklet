// Telefonda yürürken kullanılan hareket çubuğu. Hafif itince yürür, iç halkanın dışına çıkınca koşar; yön kameraya göredir.
const BOS = 8, KOS = 30, GERI = 24, EN = 44; // px: ölü bölge, koşmanın başladığı ve bittiği uzaklık (arası titremeyi önler), topun gidebildiği yer
export interface Cubuk { /** sola +, ileri + */ sol: number; ileri: number; kos: boolean; birak(): void; }
export function cubukKur(el: HTMLElement): Cubuk {
  const top = el.querySelector('i') as HTMLElement; let id = -1;
  const q: Cubuk = { sol: 0, ileri: 0, kos: false, birak() { id = -1; q.sol = q.ileri = 0; q.kos = false; top.style.transform = ''; el.classList.remove('kos'); } };
  const it = (e: PointerEvent) => {
    const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, u = Math.hypot(x, y), k = u > EN ? EN / u : 1;
    q.kos = u > (q.kos ? GERI : KOS); q.sol = u > BOS ? -x / u : 0; q.ileri = u > BOS ? -y / u : 0; top.style.transform = `translate(${x * k}px,${y * k}px)`; el.classList.toggle('kos', q.kos);
  };
  el.onpointerdown = e => { e.preventDefault(); if (id !== -1) return; id = e.pointerId; el.setPointerCapture(id); it(e); };
  el.onpointermove = e => { if (e.pointerId === id) it(e); };
  el.onpointerup = el.onpointercancel = el.onlostpointercapture = e => { if (e.pointerId === id) q.birak(); };
  el.oncontextmenu = e => e.preventDefault(); return q;
}
