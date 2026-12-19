# GYO Masası

Borsa İstanbul'daki 59 gayrimenkul yatırım ortaklığı (GYO) ve gayrimenkul şirketi için kapsamlı NAV iskontosu, PD/DD geçmişi, portföy haritası, kira/satış çarpanları ve KAP analiz platformu.

## Otomatik Güncelleme
- **Fiyatlar & USD/TRY:** GitHub Actions (`.github/workflows/update-prices.yml`) hafta içi her gün **13:05** ve **18:20 TSİ** saatlerinde `node update_prices.js` betiğini çalıştırarak 59 hissenin güncel BIST fiyatlarını, 52 haftalık istatistiklerini, `USD/TRY` kurunu ve tüm türetilmiş çarpanları (`PD/DD`, `FD/kira`, `FD/satış`, temettü verimi) otomatik olarak günceller ve GitHub Pages üzerinden yayınlar.
- **Manuel Tetikleme:** GitHub → *Actions* → *Günlük BIST Fiyat ve Kur Güncellemesi* → **Run workflow** ile istenilen anda anında güncellenebilir.
- **Yerel Kullanım:** `node server.js` (veya `baslat.bat`) ile `http://127.0.0.1:8765/` üzerinden çalıştırılabilir.
