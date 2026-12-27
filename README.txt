PARTS HUB — HALAMAN TERPISAH, CSS & JAVASCRIPT INLINE
Setiap halaman mempunyai HTML sendiri dan CSS serta JavaScript sudah ditanam di dalam file HTML tersebut. Tidak ada styles.css, common.js, firebase.js, atau file JS eksternal lokal.
File:
login.html, register.html, index.html, daftar-stock.html, input-stock.html, ringkasan.html, keuangan.html, firestore.rules

Deploy:
1. Upload semua file HTML ke folder hosting yang sama.
2. Aktifkan Firebase Authentication Email/Password.
3. Deploy firestore.rules ke Cloud Firestore.
4. Daftarkan akun pertama lalu ubah users/{UID}.role menjadi owner dari Firestore Console.
5. Akun yang daftar berikutnya otomatis admin.
Pendaftaran masih terbuka bagi pemegang URL; batasi pendaftaran internal sebelum penggunaan produksi.
