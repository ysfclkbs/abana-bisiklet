// Sağ alttaki tam ekran simgesi. Tarayıcı izin vermiyorsa (iPhone) oyunu ana ekrana eklemek anlatılır: oradan açılınca tam ekrandır (manifest.webmanifest)
export function tamEkranKur(b: HTMLElement, anlat: () => void) {
  const D = document as any, K = D.documentElement; addEventListener('beforeinstallprompt', e => e.preventDefault()); // tarayıcının kendi yükleme çubuğu oyunun üstüne çıkmasın
  const iste = K.requestFullscreen || K.webkitRequestFullscreen, izin = iste && (D.fullscreenEnabled || D.webkitFullscreenEnabled);
  if (!izin && !matchMedia('(pointer:coarse)').matches || matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches || (navigator as any).standalone) return;
  const acik = () => !!(D.fullscreenElement || D.webkitFullscreenElement), yaz = () => { const a = acik(); b.classList.toggle('acik', a); b.title = a ? 'Tam ekrandan çık' : 'Tam ekran'; b.setAttribute('aria-label', b.title); };
  b.hidden = false; D.body.classList.add('tamvar'); yaz(); D.addEventListener('fullscreenchange', yaz); D.addEventListener('webkitfullscreenchange', yaz);
  b.onclick = async () => { b.blur(); if (!izin) return anlat(); try { await (acik() ? (D.exitFullscreen || D.webkitExitFullscreen).call(D) : iste.call(K, { navigationUI: 'hide' })); } catch { anlat(); } };
}
