// Firebase konsolundaki "firebaseConfig" bölümü. Bu bilgiler gizli değildir; erişimi database.rules.json sınırlar.
// null iken çevrimiçi oyun kapalıdır; yalnızca bu bilgisayarda aynı tarayıcının sekmeleri birbirini görür.
export interface FirebaseAyar { apiKey: string; authDomain?: string; databaseURL: string; projectId: string; appId: string; [k: string]: string | undefined; }
export const AYAR: FirebaseAyar | null = {
  apiKey: 'AIzaSyDDQckZYW0EkItvOq7KLr_VqKcuIgDzIVM',
  authDomain: 'abana-simulasyonu.firebaseapp.com',
  databaseURL: 'https://abana-simulasyonu-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'abana-simulasyonu',
  storageBucket: 'abana-simulasyonu.firebasestorage.app',
  messagingSenderId: '548263870331',
  appId: '1:548263870331:web:0e93a907a2894eeebac7de',
};
