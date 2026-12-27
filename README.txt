PARTS HUB — MULTI PAGE FIREBASE

File halaman:
- login.html       : login Firebase Authentication
- register.html    : pendaftaran akun baru (role awal otomatis admin)
- register.js      : proses pendaftaran akun dan pembuatan profil users/{uid}
- index.html       : dashboard
- daftar-stock.html: daftar stok gabungan
- input-stock.html : admin input barang masuk/edit harga/koreksi stok; owner tandai barang terjual
- ringkasan.html   : ringkasan barang masuk, terjual, sisa
- keuangan.html    : saldo penjualan, permintaan penarikan, persetujuan owner
- firebase.js      : konfigurasi Firebase dan SDK
- common.js        : auth, role, listener Firestore
- styles.css       : gaya bersama

Setup:
1. Upload semua file ke hosting static (Firebase Hosting direkomendasikan). Jangan buka HTML langsung dari file:// karena module import Firebase perlu hosting/http(s).
2. Firebase Console > Authentication > Sign-in method > aktifkan Email/Password.
3. Buat Cloud Firestore.
4. Buat akun Owner dan Admin di Authentication.
5. Buat dokumen users/{UID_OWNER} berisi {"role":"owner"} secara manual.
6. Owner dapat menyiapkan dokumen users/{UID_ADMIN} berisi {"role":"admin"}.
7. Pasang firestore.rules yang disediakan secara terpisah.

Catatan:
- Halaman dan role sudah dipisahkan di sisi UI; Firestore Security Rules tetap wajib dipasang.
- Untuk produksi, disarankan memindahkan proses kritis (persetujuan/ledger saldo dan koreksi stok) ke Cloud Functions, membatasi edit stok dengan audit trail, dan menambahkan validasi saldo transaksional agar permintaan penarikan tidak dapat melewati saldo karena permintaan paralel.
- Data lama dari prototype localStorage tidak otomatis dipindahkan ke Firestore.

PENTING: Karena halaman register terbuka, siapa pun yang memiliki URL dapat membuat akun admin. Untuk produksi internal, batasi pendaftaran dengan invitation code / allowlist email atau nonaktifkan register setelah akun internal dibuat.
