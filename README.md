# LKPD Learning Hub

Website home base untuk mengelola dan menampilkan LKPD interaktif berbentuk **single-file HTML**.

## Isi paket

- `index.html` — halaman utama siswa dan Dashboard Guru.
- `firebase-config.js` — konfigurasi cloud dan akun guru.
- `lkpd/human-digestive-system.html` — LKPD starter.
- `lkpd/food-tests.html` — LKPD starter dengan Observation Table yang dapat diisi.
- `README.md` — petunjuk ini.

## Fitur

### Untuk siswa
- Melihat hanya LKPD berstatus **Published**.
- Mencari berdasarkan judul atau materi.
- Memfilter mata pelajaran dan kelas.
- Membuka LKPD pada tab baru.

### Untuk guru
- Login Dashboard Guru.
- Upload file HTML mandiri.
- Mengisi judul, mata pelajaran, kelas, dan deskripsi.
- Tombol **Publish / Hide**.
- Edit metadata.
- Hapus LKPD.
- Backup dan restore data pada mode lokal.

## Dua mode pemakaian

### 1. Local Demo Mode
Langsung buka `index.html`.

- PIN guru awal: `2102`.
- Upload dan status Publish/Hide disimpan di **IndexedDB browser**.
- Data hanya tersedia pada browser dan perangkat yang sama.
- Mode ini cocok untuk mencoba desain dan fungsi.

### 2. Firebase Cloud Mode
Gunakan mode ini agar guru dapat mengunggah LKPD dan siswa dapat melihatnya dari perangkat yang berbeda.

#### A. Buat proyek Firebase

1. Buka Firebase Console dan buat proyek.
2. Tambahkan **Web App**.
3. Aktifkan:
   - Authentication → Sign-in method → Email/Password.
   - Firestore Database.
   - Storage.
4. Authentication → Users → tambahkan akun guru.
5. Salin Firebase configuration ke `firebase-config.js`.
6. Ganti email pada `window.LKPD_TEACHER_EMAILS`.

#### B. Firestore Security Rules

Gunakan aturan berikut:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /lkpd/{documentId} {
      allow read: if resource.data.published == true || request.auth != null;
      allow create, update, delete: if request.auth != null;
    }
  }
}
```

#### C. Firebase Storage Security Rules

```text
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /lkpd/{allPaths=**} {
      allow read: if resource.metadata.published == 'true' || request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

Website membuka file menggunakan Firebase SDK `getBlob`, sehingga aturan Storage tetap diperiksa ketika file dibuka.


#### D. CORS untuk membuka file HTML dari Storage

Website menggunakan Firebase SDK untuk mengambil file sebagai Blob agar aturan Publish/Hide tetap diperiksa. Terapkan konfigurasi `cors.json` pada bucket Storage sesuai petunjuk Google Cloud/Firebase untuk bucket proyek Anda.

File `cors.json` sudah disertakan dalam paket.

#### E. Upload ke hosting

Paket dapat diunggah ke:

- GitHub Pages
- Firebase Hosting
- Netlify
- Vercel
- Hosting sekolah

Untuk GitHub Pages:

1. Buat repository baru.
2. Upload seluruh isi folder `LKPD_Hub_Website`, bukan file ZIP-nya.
3. Settings → Pages.
4. Pilih branch `main` dan folder `/root`.
5. Buka alamat Pages yang diberikan.

Setelah cloud aktif dan guru login, gunakan tombol **Tambahkan 2 LKPD Starter ke Cloud**. Setelah itu semua status Publish/Hide dapat dikelola dari Dashboard Guru.

## Ketentuan file LKPD yang diunggah

LKPD harus berupa satu file `.html` mandiri. CSS, JavaScript, gambar, dan pustaka sebaiknya:

- ditulis di dalam file HTML; atau
- menggunakan data URI / base64 untuk gambar.

File yang masih bergantung pada folder gambar lokal atau file CSS terpisah tidak akan berjalan sempurna setelah diunggah sebagai satu file.

## Menyesuaikan identitas situs

Edit bagian berikut dalam `firebase-config.js`:

```javascript
window.LKPD_SITE = {
  name: "Nama Portal Sekolah",
  subtitle: "Deskripsi portal pembelajaran."
};
```

Ubah juga PIN lokal sebelum situs dibagikan:

```javascript
window.LKPD_LOCAL_TEACHER_PIN = "PIN_BARU";
```

## Catatan keamanan

- Mode lokal bukan sistem multi-pengguna dan PIN tersimpan pada kode halaman.
- Untuk penggunaan sekolah secara nyata, gunakan Firebase Authentication.
- Akun guru sebaiknya tidak dibagikan kepada siswa.
- Terapkan aturan Firestore dan Storage sebelum melakukan upload.
