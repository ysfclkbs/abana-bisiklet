# Abana'da Bisiklet

Kastamonu'nun Abana ilçesinde geçen, three.js ile yapılmış 3D bisiklet oyunu.

## Açmak

`Baslat.bat` dosyasına çift tıkla (Node.js gerekir). Tarayıcıda `http://localhost:5173` açılır.

## Tuşlar

| Tuş | İş |
| --- | --- |
| W A S D / oklar | Sür, dön, frenle, geri git |
| Shift / Boşluk | Hızlan / fren |
| C | Kamera: arkadan, yandan, gözünden, kuşbakışı |
| Fare | Etrafa bak, tekerlekle yaklaş |
| M | Harita, dokunduğun yere ışınlan |
| T | Sabah, öğle, gün batımı |
| V | Bulunduğun yerin Google Street View görüntüsü |
| G | Google 3D karoları (kendi API anahtarın gerekir) |
| R / B / N | Yola dön / zil / ses |

## Ne gerçek, ne tahmin

- Gerçek: sokakların yeri ve adı, bina taban çizgileri, kıyı, dalgakıranlar, liman, çay, köprü, orman sınırları (OpenStreetMap) ve arazi yüksekliği (AWS Terrain Tiles).
- Tahmin: kat sayılarının çoğu, cephe ve çatı görünümü, dükkân tabelaları, ağaçların tek tek yeri, araçlar ve insanlar.

## Google

Google'ın kullanım koşulları 3D ve Street View verisini indirip oyuna gömmeye izin vermez. Bu yüzden Google verisi yalnızca canlı gösterilir ve oyunun haritası OpenStreetMap'ten kurulur.

- Anahtarsız: V tuşu Street View'ı yeni sekmede açar.
- Anahtarla: Menü > Google anahtarı. Street View penceresi için Maps Embed API, 3D karolar için Map Tiles API açık olmalı. Anahtarı Google Cloud'da `localhost` adresiyle sınırla.

## Veriyi yenilemek

`araclar/hazirla.mjs`, `araclar/ham` içindeki ham veriyi `veri` klasörüne çevirir (`npm i pngjs` gerekir).

Harita verisi © OpenStreetMap katkıda bulunanlar, ODbL 1.0.
