// Oyuncular arası taşıma: Firebase Realtime Database ya da aynı bilgisayardaki sekmeler
import type { FirebaseAyar } from './firebase-ayar';
import { GUNLUK, type FotoYolla } from './foto';
export interface Ileti { id: string; uid: string; ad: string; m: string; }
export interface Dinleyici { oyuncu(uid: string, d: { ad: string; p: string } | null): void; ileti(i: Ileti, yeni: boolean): void; iletiSil(id: string): void; durum(d: 'bagli' | 'koptu'): void; /** aynı anda en çok kaç kişi oynadı */ rekor?(n: number): void; /** sunucu saatinin bu cihazın saatinden farkı, ms */ saat?(fark: number): void; /** yönetici oyundan çıkardı; kalan: kaç ms giremeyeceği */ atildi?(kalan: number): void; /** yönetici Toros'u yerine getirtti */ torosGeldi?(): void; /** yöneticiye: indirilmeyi bekleyen fotoğraf sayısı */ fotoSayi?(n: number): void; }
export interface Tasima { uid: string; konum(p: string): void; yaz(m: string): Promise<void>; /** sunucuya gidip gelme: sunucu onaylayınca biter */ yokla?(): Promise<unknown>; /** rekoru birer birer yükseltir (kurallar yalnız +1'e izin verir) */ rekorYaz?(n: number): Promise<unknown>; /** yönetici girişi: parola yanlışsa kurallar reddeder */ yonetici?(parola: string): Promise<void>; /** oyuncuyu çıkarır, sure ms geri giremez */ at?(uid: string, sure: number): Promise<void>; /** yönetici: bütün sohbeti siler */ sohbetSil?(): Promise<void>; /** yönetici: Toros herkeste park yerine döner */ torosGetir?(): Promise<void>; /** gerçek Abana fotoğrafı gönderir */ fotoYolla?: FotoYolla; }

// Giriş kaydı: ad, IP ve saat (girisler/<gün>). Yalnız proje sahibi okuyabilir (araclar/girisler.mjs); oyuncular yazar ama okuyamaz. Tarayıcı kendi IP'sini bilmediği için dış servisten sorulur
const ipBul = async () => { for (const u of ['https://api64.ipify.org', 'https://www.cloudflare.com/cdn-cgi/trace']) try { const m = await (await fetch(u, { signal: AbortSignal.timeout(4000), referrerPolicy: 'no-referrer', credentials: 'omit', cache: 'no-store' })).text(), ip = (/^ip=(.+)$/m.exec(m)?.[1] || m).trim(); if (/^[0-9a-fA-F:.]{3,45}$/.test(ip)) return ip; } catch { /* sıradakine geç */ } return 'bilinmiyor'; };
async function girisYaz(B: typeof import('firebase/database'), db: any, uid: string, ad: string) {
  const ip = await ipBul(), gun = Math.floor(Date.now() / 864e5), t = B.serverTimestamp(), k = `girisler/${gun}/k/${uid}`; await B.update(B.ref(db), { [`girisler/${gun}/s`]: t, [k + '/son']: t, [`${k}/g/${B.push(B.ref(db, k + '/g')).key}`]: { ad, ip, t } });
  const eski: Record<string, null> = {}; for (let i = 32; i < 75; i++) eski['girisler/' + (gun - i)] = null; await B.update(B.ref(db), eski); // 30 günü dolanlar silinir
}

export async function firebaseAc(ayar: FirebaseAyar, emulator: boolean, ad: string, p0: string, d: Dinleyici): Promise<Tasima> {
  const [{ initializeApp }, A, B] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/database')]);
  const app = initializeApp(ayar), auth = A.initializeAuth(app, { persistence: A.browserSessionPersistence }), db = B.getDatabase(app); // oturum sekmeye özeldir: iki sekme iki oyuncudur
  if (emulator) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); B.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
  await auth.authStateReady(); const uid = (auth.currentUser || (await A.signInAnonymously(auth)).user).uid, ben = B.ref(db, 'oyuncular/' + uid); let p = p0, var_ = false, yonP = '', fark = 0, yazildi = emulator ? false : /^(localhost|127\.|\[::1\])/.test(location.hostname); // kendi bilgisayarındaki denemeler kaydedilmez
  // yöneticilik bağlantı koparsa silinir, yeniden bağlanınca kendiliğinden geri gelir
  const yo = B.ref(db, 'yonetici/' + uid), yoneticiYaz = async (s: string) => { await B.onDisconnect(yo).remove(); await B.set(yo, s); };
  B.onValue(B.ref(db, 'atilan/' + uid), s => { const k = (s.val() || 0) - Date.now() - fark; if (k > 0) d.atildi?.(k); }, () => 0);
  // bağlantı her kurulduğunda kaydı yenile; koparsa sunucu kaydı siler
  B.onValue(B.ref(db, '.info/connected'), async s => { if (!s.val()) { if (var_) d.durum('koptu'); var_ = false; return; } try { await B.onDisconnect(ben).remove(); await B.set(ben, { ad, p }); var_ = true; if (yonP) yoneticiYaz(yonP).catch(() => 0); d.durum('bagli'); if (!yazildi) { yazildi = true; girisYaz(B, db, uid, ad).catch(e => console.warn('Giriş kaydı yazılamadı', e)); } } catch (e) { console.warn('Çevrimiçi kayıt olmadı', e); d.durum('koptu'); } });
  const oy = B.ref(db, 'oyuncular'), al = (s: any) => { if (s.key !== uid) d.oyuncu(s.key, s.val()); }, hata = () => d.durum('koptu'); B.onChildAdded(oy, al, hata); B.onChildChanged(oy, al, hata); B.onChildRemoved(oy, s => { if (s.key !== uid) d.oyuncu(s.key!, null); }, hata);
  B.onValue(B.ref(db, '.info/serverTimeOffset'), s => { fark = s.val() || 0; d.saat?.(fark); }, () => 0);
  const re = B.ref(db, 'rekor'); B.onValue(re, s => d.rekor?.(s.val() || 0), () => 0);
  // ilk gelen değer eski bir çağrıdır, yalnız sonraki değişiklikler işlenir
  const to = B.ref(db, 'toros'); let toS: number | undefined; B.onValue(to, s => { const y = s.val() || 0; if (toS !== undefined && y !== toS && Math.abs(y - toS) > 1500) d.torosGeldi?.(); toS = y; }, () => 0);
  const so = B.ref(db, 'sohbet'), q = B.query(so, B.orderByKey(), B.limitToLast(40)); let canli = false; B.onChildAdded(q, s => { const v = s.val(); d.ileti({ id: s.key!, uid: v.uid, ad: v.ad, m: v.m }, canli); }, hata); B.onChildRemoved(q, s => d.iletiSil(s.key!), hata); B.onValue(q, () => { canli = true; }, hata, { onlyOnce: true });
  // bir günden eski iletileri temizle (kurallar yalnızca eskileri sildirir)
  B.get(B.query(so, B.orderByKey(), B.limitToFirst(20))).then(s => s.forEach(c => { if (c.val().t < Date.now() - 90000000) B.remove(c.ref).catch(() => 0); })).catch(() => 0);
  const sayR = B.ref(db, 'foto/sayi'); let sayD = false;
  // Fotoğraf, oyunun açık bağlantısından değil ayrı bir istekle gider: hem ilerlemesi görünür hem de büyük veri konum paketlerini bekletmez
  const fotoYolla: FotoYolla = async (f, ilerle) => {
    if (!var_ || !auth.currentUser) throw new Error('bağlantı yok'); const kr = B.ref(db, 'foto/kisi/' + uid), g = Math.floor((Date.now() + fark) / 864e5), [ks, ss, j] = await Promise.all([B.get(kr), B.get(sayR), auth.currentUser.getIdToken()]), o = ks.val(), n = o?.g === g ? o.n + 1 : 1; if (n > GUNLUK) throw new Error('gunluk'); if ((ss.val() || 0) >= 500) throw new Error('dolu');
    const id = `${uid}_${g}_${n}`, t = B.serverTimestamp(), u = new URL(ayar.databaseURL), ns = u.searchParams.get('ns'), k: any = { uid, ad, n: f.n, t }; if (f.yer) [k.la, k.lo, k.m] = f.yer;
    const govde = JSON.stringify({ ['foto/k/' + id]: k, ['foto/v/' + id]: f.veri, ['foto/kisi/' + uid]: { g, n, t }, 'foto/sayi': B.increment(1) });
    try { await new Promise<void>((tamam, ret) => { const x = new XMLHttpRequest(); x.open('PATCH', `${u.origin}/.json?print=silent&auth=${encodeURIComponent(j)}${ns ? '&ns=' + ns : ''}`); x.timeout = 180000; x.upload.onprogress = e => { if (e.lengthComputable) ilerle(e.loaded / e.total); }; x.onload = () => x.status >= 200 && x.status < 300 ? tamam() : ret(new Error('sunucu ' + x.status)); x.onerror = x.ontimeout = x.onabort = () => ret(new Error('ağ')); x.send(govde); }); }
    catch (e) { const s = (await B.get(kr)).val(); if (s?.g !== g || s.n !== n) throw e; } // yanıt yolda kaybolduysa fotoğraf yine de ulaşmıştır
  };
  return { uid, fotoYolla, async yonetici(s) { if (!var_) throw new Error('bağlantı yok'); await yoneticiYaz(s); yonP = s; if (!sayD) { sayD = true; B.onValue(sayR, q => d.fotoSayi?.(q.val() || 0), () => 0); } }, async at(u, sure) { await B.update(B.ref(db), { ['atilan/' + u]: Math.round(Date.now() + fark + sure), ['oyuncular/' + u]: null }); }, sohbetSil: () => B.remove(so), torosGetir: () => B.set(to, B.serverTimestamp()), rekorYaz: n => var_ ? B.set(re, n) : Promise.reject(), yokla: () => var_ ? B.set(B.child(ben, 'p'), p) : Promise.reject(), konum(y) { p = y; if (var_) B.set(B.child(ben, 'p'), y).catch(() => 0); }, async yaz(m) { if (!var_) throw new Error('bağlantı yok'); const id = B.push(so).key; await B.update(B.ref(db), { ['sohbet/' + id]: { uid, ad, m, t: B.serverTimestamp() }, ['son/' + uid]: B.serverTimestamp() }); } };
}

export function sekmeAc(ad: string, p0: string, d: Dinleyici): Tasima {
  const uid = 's' + Math.random().toString(36).slice(2, 10), k = new BroadcastChannel('abana'), yolla = (o: any) => k.postMessage({ ...o, uid, ad }); let p = p0, n = 0;
  k.onmessage = ({ data: o }) => { if (o.t === 'p') { d.oyuncu(o.uid, { ad: o.ad, p: o.p }); } else if (o.t === 'sor') { d.oyuncu(o.uid, { ad: o.ad, p: o.p }); yolla({ t: 'p', p }); } else if (o.t === 'cik') d.oyuncu(o.uid, null); else if (o.t === 'm') d.ileti({ id: o.uid + o.n, uid: o.uid, ad: o.ad, m: o.m }, true); };
  yolla({ t: 'sor', p }); addEventListener('pagehide', () => yolla({ t: 'cik' })); setTimeout(() => d.durum('bagli'));
  return { uid, konum(y) { p = y; yolla({ t: 'p', p }); }, async yaz(m) { n++; yolla({ t: 'm', m, n }); d.ileti({ id: uid + n, uid, ad, m }, true); } };
}
