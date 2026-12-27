PARTS HUB — VERSI 8

Isi paket: login.html, register.html, index.html, daftar-stock.html,
input-stock.html, ringkasan.html, keuangan.html, firestore.rules.

Perubahan:
- Aktivitas terbaru menampilkan email akun yang melakukan tindakan.
- Jenis aktivitas dibedakan: input produk, tambah stok, koreksi stok,
  edit harga, edit produk, dan barang terjual.
- Aktivitas baru menyimpan byName dan byUid. Aktivitas lama yang belum
  memiliki byName ditampilkan sebagai akun lama (nama tidak tersimpan).

Pemasangan:
1. Ekstrak ZIP dan unggah/timpa 7 file HTML ke repository GitHub Pages.
2. Buka Firebase Console > Firestore Database > Rules.
3. Ganti rules dengan isi firestore.rules lalu klik Publish.
4. Refresh situs dengan Ctrl+Shift+R.

Catatan: aktivitas yang sudah tersimpan sebelum pembaruan dan tidak memiliki
byName tidak dapat diketahui nama akunnya secara retroaktif. Nama akun baru
akan tercatat untuk aktivitas yang dilakukan setelah versi ini dipasang.
