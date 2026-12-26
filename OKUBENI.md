# Abana'da Bisiklet

Kastamonu'nun Abana ilçesinde geçen, three.js ile yapılmış 3D bisiklet oyunu.

## Açmak

`Baslat.bat` dosyasına çift tıkla (Node.js gerekir). Tarayıcıda `http://localhost:5173` açılır. `docs` klasöründeki derlenmiş oyunu çalıştırır.

## Tuşlar

| Tuş | İş |
| --- | --- |
| W A S D / oklar | Sür, dön, frenle, geri git |
| Shift / Boşluk | Hızlan, koş / fren, arabada el freni |
| F | Bisikletten ya da Toros'tan in, yürü, yeniden bin |
| C | Kamera: arkadan, yandan, gözünden, kuşbakışı |
| Fare | Etrafa bak, tekerlekle yaklaş |
| Enter | Sohbete yaz |
| H | Göstergeleri, sohbeti, balonları ve haritayı gizle / göster |
| E | Düzenleme modu (yalnızca bilgisayardaki oyunda) |
| M | Harita, dokunduğun yere ışınlan |
| T | Sabah, öğle, gün batımı |
| G | Google 3D karoları (kendi API anahtarın gerekir) |
| R / B / N | Yola dön / zil, arabada korna / ses |

## Görüntü kalitesi

Varsayılan ayar Otomatik'tir: oyun en yüksek düzeyde başlar, kare hızını ölçer, cihaz yetişemezse çözünürlüğü ve kaliteyi indirir, rahatlayınca geri çıkarır. Bulduğu düzeyi hatırlar. Menüden elle de seçilir. `Baslat.bat` oyunu güçlü ekran kartıyla, kendi Chrome/Edge profilinde açar.

## Telefon

Ekrandaki "Tam ekran" düğmesi oyunu tam ekran yapar. Tarayıcı buna izin vermiyorsa (iPhone) oyun ana ekrana eklenince tam ekran açılır.

## Modeller

Bisiklet, Toros, öbür araçlar, evler, camiler, dükkân cepheleri, yollar, bitkiler, meydandaki yapılar, sokak eşyaları, yayalar ve güvercinler `araclar/blender` içindeki betiklerle üretilir, çıktıları `public/model` ve `public/doku` klasöründedir. Betiklerin kaynak dokuları (`araclar/blender/kaynak`) büyük olduğu için depoya konmaz. Karakter Microsoft Rocketbox'tandır (MIT, `public/lisans`), fotoğraf dokuları Poly Haven'dandır (CC0).

## Düzenleme modu

E tuşu ya da Düzenle düğmesi. Bina ve yollara dokunup değiştir, sürükleyerek taşı, yeni bina koy, yol çiz, sil. Ctrl+Z geri alır.

- **Araziyi yükselt / alçalt:** fırçayla zemini yükselt, alçalt, düzle, yumuşat ya da ilk haline döndür. Yol, bina, ağaç ve lambalar yeni zemine oturur.
- **Alt kat ve zemin** (bina panelinde): binayı yükselt ya da alçalt; en alt katı pencereli, kapılı, dükkân, taş ya da düz duvar yap. Bütün duvarlar ya da yalnız dokunduğun duvar için seçilir.
- **Çatı ekle / Çatıyı kaldır** (bina panelinde).
- **Çit çiz:** ahşap çit, demir korkuluk, tel örgü, bahçe duvarı, çalı.

- Bir dükkâna dokununca tabela yazısı, rengi, tentesi ve tente yazısı panelde açılır. Çelikbaş ve kıraathane vitrinleri `src/celikbas.ts` ve `src/kahve.ts` içindedir; yerleri `src/tabela.ts` dosyasındaki `OZEL_YER` ile belirlenir.
- `Baslat.bat` ile açtığında düzenlemeler oyunun dosyasına yazılır: `public/veri/duzen.json` ve `docs/veri/duzen.json`.
- İnternetteki sitede düzenleme kapalıdır; site `docs/veri/duzen.json` dosyasındaki haritayı gösterir. Yeni düzenlemeler siteye GitHub'a gönderilince geçer.
- Hasan Doğan Meydanı'nın kendisi (heykel, park, havuz, döşeme) bu moddan değişmez; `src/meydan.ts` içindedir. Köprülerin şekli de değişmez.
- Çarşıdaki küçük meydan (`src/meydancik.ts`) ve çevresindeki dükkân cepheleri (`src/carsi.ts`) `n22` ve `n13` binalarına ve `n16` yoluna bağlıdır. Yol ya da bina değişince döşeme yeniden kurulur; biri silinirse meydan kalkar, geri alınca döner.

## Çevrimiçi oyun ve sohbet

Firebase Realtime Database ve anonim giriş kullanır. Proje bilgisi `src/firebase-ayar.ts` dosyasına yazılır; orası `null` iken yalnızca bu bilgisayarda aynı tarayıcının sekmeleri birbirini görür.

- Güvenlik kuralları: `database.rules.json`. Yayınlamak için `firebase deploy --only database --project PROJE_KIMLIGI`.
- Kuralları denemek: `firebase emulators:exec --project demo-abana --only auth,database "node araclar/kural-dene.mjs"`.
- Oyunu yerel benzetimle açmak: emülatör çalışırken adresin sonuna `?emulator`.
- Abana fotoğrafları: telefonda menüden gönderilir, `foto` altında bekler. Oyuncular birbirininkini göremez; `Fotograflar.bat` proje sahibinin Firebase oturumuyla `gelen-fotograflar` klasörüne indirir ve veritabanından siler. Kişi başı günde 10, toplam 500 bekleyen fotoğraf sınırı vardır. Klasör depoya girmez.
- Giriş kaydı: sitede oyuna her girişte ad, IP ve saat `girisler` altına yazılır. Oyuncular okuyamaz; `Girisler.bat` proje sahibinin Firebase oturumuyla listeler. 30 günü dolanlar silinir. Bilgisayardaki oyundan girişler kaydedilmez.
- Bir iletiyi gönderenin adına dokunmak onu yalnızca sende sessize alır.

## Film

Adresin sonuna `?film` ekle ya da girişteki bağlantıya bas. Sahne yalnızca `t`'ye (saniye) bağlıdır: `window.DURATION = 10`, `window.renderAt(t)`. `npm run video` filmi 1920x1080, 60 kare/sn `output.mp4` yapar. Planlar `src/film.ts` içindedir.

## Geliştirme

Vite + TypeScript. İlk sefer `npm install`, sonra:

- `npm run dev`: geliştirme sunucusu
- `npm run build`: tür denetimi ve `docs` klasörüne derleme

GitHub Pages `main` dalının `/docs` klasöründen yayımlanmalı.

## Ne gerçek, ne tahmin

- Gerçek: sokakların yeri ve adı, bina taban çizgileri, kıyı, dalgakıranlar, liman, çay, köprü, orman sınırları (OpenStreetMap) ve arazi yüksekliği (AWS Terrain Tiles).
- Tahmin: kat sayılarının çoğu, cephe ve çatı görünümü, dükkân tabelaları, ağaçların tek tek yeri, araçlar ve insanlar.

## Google

Google'ın kullanım koşulları 3D verisini indirip oyuna gömmeye izin vermez. Bu yüzden Google verisi yalnızca canlı gösterilir ve oyunun haritası OpenStreetMap'ten kurulur.

- 3D karolar için: Menü > Google anahtarı. Map Tiles API açık olmalı. Anahtarı Google Cloud'da `localhost` adresiyle sınırla.

## Veriyi yenilemek

`araclar/hazirla.mjs`, `araclar/ham` içindeki ham veriyi `public/veri` klasörüne çevirir (`npm i pngjs` gerekir).

Harita verisi © OpenStreetMap katkıda bulunanlar, ODbL 1.0.
