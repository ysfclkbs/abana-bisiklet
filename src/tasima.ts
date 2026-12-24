// Oyuncular arası taşıma: Firebase Realtime Database ya da aynı bilgisayardaki sekmeler
import type { FirebaseAyar } from './firebase-ayar';
export interface Ileti { id: string; uid: string; ad: string; m: string; }
export interface Dinleyici { oyuncu(uid: string, d: { ad: string; p: string } | null): void; ileti(i: Ileti, yeni: boolean): void; iletiSil(id: string): void; durum(d: 'bagli' | 'koptu'): void; }
export interface Tasima { uid: string; konum(p: string): void; yaz(m: string): Promise<void>; }

export async function firebaseAc(ayar: FirebaseAyar, emulator: boolean, ad: string, p0: string, d: Dinleyici): Promise<Tasima> {
  const [{ initializeApp }, A, B] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/database')]);
  const app = initializeApp(ayar), auth = A.initializeAuth(app, { persistence: A.browserSessionPersistence }), db = B.getDatabase(app); // oturum sekmeye özeldir: iki sekme iki oyuncudur
  if (emulator) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); B.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
  await auth.authStateReady(); const uid = (auth.currentUser || (await A.signInAnonymously(auth)).user).uid, ben = B.ref(db, 'oyuncular/' + uid); let p = p0, var_ = false;
  // bağlantı her kurulduğunda kaydı yenile; koparsa sunucu kaydı siler
  B.onValue(B.ref(db, '.info/connected'), async s => { if (!s.val()) { if (var_) d.durum('koptu'); var_ = false; return; } try { await B.onDisconnect(ben).remove(); await B.set(ben, { ad, p }); var_ = true; d.durum('bagli'); } catch (e) { console.warn('Çevrimiçi kayıt olmadı', e); d.durum('koptu'); } });
  const oy = B.ref(db, 'oyuncular'), al = (s: any) => { if (s.key !== uid) d.oyuncu(s.key, s.val()); }, hata = () => d.durum('koptu'); B.onChildAdded(oy, al, hata); B.onChildChanged(oy, al, hata); B.onChildRemoved(oy, s => { if (s.key !== uid) d.oyuncu(s.key!, null); }, hata);
  const so = B.ref(db, 'sohbet'), q = B.query(so, B.orderByKey(), B.limitToLast(40)); let canli = false; B.onChildAdded(q, s => { const v = s.val(); d.ileti({ id: s.key!, uid: v.uid, ad: v.ad, m: v.m }, canli); }, hata); B.onChildRemoved(q, s => d.iletiSil(s.key!), hata); B.onValue(q, () => { canli = true; }, hata, { onlyOnce: true });
  // bir günden eski iletileri temizle (kurallar yalnızca eskileri sildirir)
  B.get(B.query(so, B.orderByKey(), B.limitToFirst(20))).then(s => s.forEach(c => { if (c.val().t < Date.now() - 90000000) B.remove(c.ref).catch(() => 0); })).catch(() => 0);
  return { uid, konum(y) { p = y; if (var_) B.set(B.child(ben, 'p'), y).catch(() => 0); }, async yaz(m) { if (!var_) throw new Error('bağlantı yok'); const id = B.push(so).key; await B.update(B.ref(db), { ['sohbet/' + id]: { uid, ad, m, t: B.serverTimestamp() }, ['son/' + uid]: B.serverTimestamp() }); } };
}

export function sekmeAc(ad: string, p0: string, d: Dinleyici): Tasima {
  const uid = 's' + Math.random().toString(36).slice(2, 10), k = new BroadcastChannel('abana'), yolla = (o: any) => k.postMessage({ ...o, uid, ad }); let p = p0, n = 0;
  k.onmessage = ({ data: o }) => { if (o.t === 'p') { d.oyuncu(o.uid, { ad: o.ad, p: o.p }); } else if (o.t === 'sor') { d.oyuncu(o.uid, { ad: o.ad, p: o.p }); yolla({ t: 'p', p }); } else if (o.t === 'cik') d.oyuncu(o.uid, null); else if (o.t === 'm') d.ileti({ id: o.uid + o.n, uid: o.uid, ad: o.ad, m: o.m }, true); };
  yolla({ t: 'sor', p }); addEventListener('pagehide', () => yolla({ t: 'cik' })); setTimeout(() => d.durum('bagli'));
  return { uid, konum(y) { p = y; yolla({ t: 'p', p }); }, async yaz(m) { n++; yolla({ t: 'm', m, n }); d.ileti({ id: uid + n, uid, ad, m }, true); } };
}
