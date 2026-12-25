// Telefonda tam ekran düğmesi. Tarayıcı izin vermiyorsa (iPhone) oyunu ana ekrana eklemek anlatılır: oradan açılınca tam ekrandır (manifest.webmanifest)
export function tamEkranKur(b: HTMLElement, anlat: () => void) {
  const D = document as any, K = D.documentElement; addEventListener('beforeinstallprompt', e => e.preventDefault()); // tarayıcının kendi yükleme çubuğu oyunun üstüne çıkmasın
  if (!matchMedia('(pointer:coarse)').matches || matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches || (navigator as any).standalone) return;
  const acik = () => !!(D.fullscreenElement || D.webkitFullscreenElement), yaz = () => { b.textContent = acik() ? 'Küçült' : 'Tam ekran'; }, iste = K.requestFullscreen || K.webkitRequestFullscreen, izin = iste && (D.fullscreenEnabled || D.webkitFullscreenEnabled);
  b.hidden = false; yaz(); D.addEventListener('fullscreenchange', yaz); D.addEventListener('webkitfullscreenchange', yaz);
  b.onclick = async () => { b.blur(); if (!izin) return anlat(); try { await (acik() ? (D.exitFullscreen || D.webkitExitFullscreen).call(D) : iste.call(K, { navigationUI: 'hide' })); } catch { anlat(); } };
}
