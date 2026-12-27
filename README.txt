PARTS HUB — HALAMAN TERPISAH, CSS & JAVASCRIPT INLINE (PERBAIKAN REGISTER)
Perbaikan register:
- Menyimpan profil users/{uid} dengan setDoc (merge), bukan transaksi.
- Tidak mengarahkan ke login ketika profil belum tersimpan.
- Jika akun Auth sudah tercipta tetapi profil Firestore gagal, halaman register dapat mencoba menyimpan profil lagi.
- Menampilkan kode error Firebase agar penyebab permission/config bisa diketahui.

Deploy:
1. Upload semua file HTML ke folder hosting yang sama, replace versi lama.
2. Firebase Console > Firestore Database > Rules: salin firestore.rules lalu klik Publish.
3. Pastikan Firebase Authentication Email/Password aktif.
4. Buka register.html, daftar ulang atau lanjutkan penyimpanan profil bila akun Auth sudah dibuat.
5. Akun pertama ubah users/{UID}.role menjadi owner di Firestore Console. Akun baru otomatis admin.

Jika masih gagal, lihat kode error yang muncul pada halaman Register. Error permission-denied berarti rules belum dipasang/terpublikasi atau project Firestore yang digunakan berbeda.
