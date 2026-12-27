PARTS HUB — HALAMAN TERPISAH, CSS & JAVASCRIPT INLINE (V3)
Fitur Daftar Stok:
- Admin dapat mengedit nama barang, kategori, dan harga langsung dari tombol Edit.
- Owner dapat memasukkan jumlah terjual pada baris barang lalu klik Terjual.
- Pencarian dapat mencocokkan nama barang maupun kategori; dropdown filter kategori juga tersedia.
- Input Stok memiliki kolom kategori untuk produk baru / barang masuk.

File HTML:
login.html, register.html, index.html, daftar-stock.html, input-stock.html, ringkasan.html, keuangan.html
Semua CSS dan JavaScript tertanam di file HTML masing-masing. Tidak memerlukan file CSS atau JS lokal eksternal.
firestore.rules tetap harus dipasang di Firebase Console.

Deploy:
1. Upload/replace semua file HTML ke hosting dalam folder yang sama.
2. Pastikan Firebase Authentication Email/Password aktif.
3. Pastikan Firestore Rules sudah dipublish.
4. Akun baru default role admin; set akun pertama menjadi owner di users/{UID}.role.
