PARTS HUB — paket halaman terpisah

ISI:
- login.html, register.html, index.html
- daftar-stock.html, input-stock.html
- ringkasan.html, keuangan.html
- firestore.rules

PEMBARUAN DAFTAR STOK:
- Admin: tombol Edit untuk nama, kategori, dan harga.
- Owner: masukkan jumlah lalu tekan Terjual.
- Pencarian mencocokkan nama barang maupun kategori.
- Filter kategori tersedia di samping kolom pencarian.
- Ringkasan menampilkan estimasi nilai barang yang masih tersisa (sisa pcs × harga jual per pcs).

CARA MEMASANG DI GITHUB PAGES:
1. Ekstrak ZIP ini.
2. Buka repository GitHub yang menjadi sumber situs.
3. Unggah dan replace semua 7 file HTML di folder yang sama dengan file situs saat ini.
4. Buka Firebase Console > Firestore Database > Rules.
5. Ganti rules dengan isi file firestore.rules, lalu klik Publish.
6. Pastikan role akun di users/{UID} adalah admin atau owner sesuai kebutuhan.
7. Buka ulang halaman daftar-stock.html dengan Ctrl+Shift+R atau jendela Incognito.

CATATAN:
- Fitur Owner > Terjual memerlukan Firestore Rules terbaru dalam paket ini.
- Rules membatasi Owner agar hanya dapat menaikkan totalOut dan tidak melebihi totalIn.
- Jangan membagikan kredensial akun Firebase. Batasi akses repository dan akun internal.

Ringkasan keuangan:
- Nilai barang tersisa = sisa stok × harga jual saat ini.
- Nilai barang terjual = jumlah nilai transaksi penjualan yang tercatat pada aktivitas.
- Nilai sudah ditarik = total penarikan berstatus disetujui.
