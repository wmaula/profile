# Website Profil & CV — Ahmad Watsiq Maula

Website satu halaman (Home, About, Resume, Publications, Focus Areas, Contact)
berbasis template **MyResume** dari BootstrapMade, dengan seluruh isinya
diambil dari satu file data supaya mudah Bapak update sendiri tanpa perlu
paham HTML/CSS.

```
Web CV/
├── index.html                  ← halaman utama (jarang perlu diedit)
├── admin.html                  ← HALAMAN ADMIN, cara termudah update data
├── Ahmad Watsiq Maula_CV_20251219.pdf   ← file PDF yang bisa diunduh pengunjung
├── assets/
│   ├── css/main.css            ← CSS bawaan template (JANGAN diedit langsung)
│   ├── css/custom.css          ← override warna & gaya (boleh disesuaikan)
│   ├── css/admin.css           ← tampilan halaman admin
│   ├── js/data.js              ← ISI DATA CV (bisa diedit manual atau lewat admin.html)
│   ├── js/render.js            ← menggambar data.js ke halaman (tidak perlu diedit)
│   ├── js/vendor-init.js       ← interaksi template: menu, animasi, dll (tidak perlu diedit)
│   ├── js/admin.js             ← logika halaman admin (tidak perlu diedit)
│   ├── js/scholar-import.js    ← pembaca file ekspor Google Scholar (tidak perlu diedit)
│   ├── js/cv-import.js         ← pembaca cv_data.json dari proyek CV (tidak perlu diedit)
│   └── img/profile.jpg         ← foto profil (ganti dengan foto asli)
├── vendors/                    ← library pihak ketiga (Bootstrap, AOS, dll) — jangan dihapus/ubah
└── README.md                   ← file ini
```

**Tentang template:** situs ini dibangun dari template gratis **MyResume**
oleh [BootstrapMade](https://bootstrapmade.com/free-html-bootstrap-template-my-resume/).
Lisensi gratisnya mengharuskan baris "Designed by BootstrapMade" tetap ada di
footer paling bawah halaman — jangan dihapus selama memakai versi gratis ini
(pemakaian personal seperti CV pribadi diperbolehkan; kalau suatu saat perlu
menghapus kredit tersebut, BootstrapMade menjual lisensi Pro).

---

## 1. Update Isi Website

Cara paling mudah adalah lewat **halaman admin** (lihat bagian 3 di bawah).
Kalau lebih suka edit filenya langsung, buka `assets/js/data.js` dengan text
editor apa saja (TextEdit, Notepad, VS Code, atau editor teks langsung di
GitHub, lihat bagian 4). Setiap bagian sudah diberi komentar penjelasan
dalam bahasa Indonesia:

- `profile` → nama, gelar, jabatan, email, telepon, alamat, link download CV,
  kata-kata efek ketik di Home (`typedRoles`), link Google Scholar/LinkedIn/dst
- `about` → bio singkat, info personal, topik/kartu Focus Areas
- `education`, `experience`, `teaching`, `training`, `membership`, `awards`
- `skills` → teknis, software, bahasa
- `publications` → daftar publikasi

Angka-angka di bagian "Stats" (jumlah publikasi, jumlah proyek riset, tahun
mengajar, jumlah mitra funder) **dihitung otomatis** dari data di atas, jadi
tidak ada yang perlu diisi manual di situ.

Untuk menambah entri baru (misalnya publikasi baru), cukup **copy satu blok
`{ ... }`** yang sudah ada di dalam list yang sesuai, tempel di atas atau di
bawahnya, lalu ganti isinya. Pastikan setiap blok dipisahkan koma.

Setelah edit, simpan file, lalu buka `index.html` langsung di browser
(double-click) untuk melihat hasilnya sebelum di-upload ke internet.

### Ganti Foto Profil
Ganti file `assets/img/profile.jpg` dengan foto asli Bapak (nama file harus
tetap `profile.jpg`, atau ubah namanya juga di `data.js` pada field `photo`).
Sebaiknya foto persegi (rasio 1:1) agar tidak terpotong aneh.

### Ganti File CV (PDF)
Timpa file `Ahmad Watsiq Maula_CV_20251219.pdf` dengan versi terbaru (nama
file boleh beda, asal field `cvFile` di `data.js` disesuaikan).

---

## 2. Cara Deploy ke GitHub Pages (dari nol)

Ini cara termudah, semuanya lewat browser, tanpa install apa pun.

### Langkah 1 — Buat akun GitHub (kalau belum punya)
Daftar gratis di [github.com](https://github.com).

### Langkah 2 — Buat repository baru
1. Klik tombol **+** di kanan atas → **New repository**.
2. Nama repository, contoh: `web-cv` (boleh nama lain, huruf kecil, tanpa spasi).
3. Set ke **Public**.
4. Jangan centang "Add a README file" (kita sudah punya).
5. Klik **Create repository**.

### Langkah 3 — Upload semua file
1. Di halaman repository yang baru dibuat, klik **uploading an existing file**
   (atau menu **Add file → Upload files**).
2. Buka folder `Web CV` di komputer Bapak, **seret semua isi folder**
   (index.html, README.md, file PDF, folder `assets`, dan folder `vendors`
   beserta isinya) ke area upload di browser.
3. Scroll ke bawah, klik **Commit changes**.

> Catatan: pastikan struktur foldernya tetap sama (folder `assets` dan
> `vendors` ada di dalam repo, bukan file-filenya diupload lepas tanpa
> folder). Folder `vendors` wajib ikut ter-upload, karena situs tidak akan
> tampil benar tanpa itu (berisi Bootstrap, ikon, dan animasi).

### Langkah 4 — Aktifkan GitHub Pages
1. Di halaman repository, klik tab **Settings**.
2. Di sidebar kiri, klik **Pages**.
3. Di bagian **Build and deployment → Source**, pilih **Deploy from a branch**.
4. Di **Branch**, pilih `main` dan folder `/ (root)`, klik **Save**.
5. Tunggu 1–2 menit. Refresh halaman Settings → Pages, akan muncul link:
   `https://<username-anda>.github.io/web-cv/`

Itu link website Bapak yang bisa dibagikan ke siapa saja.

---

## 3. Halaman Admin — Cara Termudah Update Data

Setelah website online (bagian 2 sudah selesai), Bapak **tidak perlu lagi
edit file `data.js` secara manual**. Buka halaman admin di:

```
https://<username-anda>.github.io/web-cv/admin.html
```

Halaman ini punya form untuk mengisi/mengubah semua data (profil, pendidikan,
pengalaman, publikasi, dll) dengan tombol tambah/hapus/pindah urutan, dan
tombol **Simpan ke Website** yang langsung meng-update website Bapak.

### Langkah 1 — Buat Personal Access Token (sekali saja)

Token ini semacam "kata sandi khusus" yang mengizinkan halaman admin menulis
perubahan ke repository Bapak, tanpa perlu mengetik username/password GitHub
di halaman admin.

1. Buka [github.com/settings/personal-access-tokens/new](https://github.com/settings/personal-access-tokens/new)
   (harus sudah login GitHub).
2. **Token name**: isi bebas, misalnya `admin-web-cv`.
3. **Expiration**: pilih sesuka Bapak (mis. 1 tahun; kalau habis nanti tinggal
   buat token baru).
4. **Repository access**: pilih **Only select repositories**, lalu pilih
   repository `web-cv` (atau nama repo Bapak).
5. **Permissions**: klik **Repository permissions**, cari **Contents**, ubah
   ke **Read and write**. Permission lain biarkan default (No access).
6. Klik **Generate token** di bawah.
7. **Salin token yang muncul** (hanya ditampilkan sekali, diawali `github_pat_`
   atau `ghp_`). Simpan sementara di tempat aman (nanti ditempel di halaman
   admin, bukan disimpan di file di repo).

### Langkah 2 — Hubungkan Halaman Admin

1. Buka `admin.html` di browser (lewat link GitHub Pages di atas).
2. Isi **Username GitHub**, **Nama Repository** (`web-cv`), **Branch**
   (`main`), dan tempel **Personal Access Token** dari Langkah 1.
3. Klik **Simpan & Muat Data**. Data CV Bapak akan muncul sebagai form.

Pengaturan ini (kecuali token perlu diisi ulang kalau Bapak ganti perangkat/
browser) tersimpan otomatis, jadi kunjungan berikutnya tinggal buka
`admin.html` dan datanya sudah termuat.

### Langkah 3 — Edit dan Simpan

- Klik judul tiap bagian (Profil, Pendidikan, Publikasi, dst) untuk buka/
  tutup.
- Tombol **+ Tambah** menambah entri baru, ikon tempat sampah menghapus,
  panah atas/bawah mengubah urutan.
- Setelah selesai edit, klik **Simpan ke Website** (di pojok kanan atas atau
  di bagian paling bawah). Tunggu 30–60 detik, lalu refresh website untuk
  melihat hasilnya.

### Memperbarui Publikasi dari CV Builder (cara utama)

Daftar publikasi website mengikuti daftar di proyek **CV Ahmad Watsiq Maula**
(folder `cv-builder`), yang sudah diperbarui berkala setiap 1 Maret dan
1 Oktober dari ORCID, Crossref, dan PDDIKTI dengan aturan yang sama: hanya
jurnal internasional bereputasi dengan DOI terverifikasi. Jadi website tidak
perlu menarik data sendiri, cukup membaca hasil akhir CV:

1. Selesaikan dulu pembaruan CV seperti biasa sampai `cv_data.json` terbaru.
2. Di halaman admin, buka bagian **Publikasi**, lalu unggah `cv_data.json` di
   kotak **Impor dari CV Builder**.
3. Muncul pratinjau perubahan: yang **ditambahkan**, **diperbarui**, **tidak
   berubah**, dan yang **akan dihapus** dari website karena tidak ada di CV.
4. Pilih mode. **Ganti seluruh daftar** (disarankan) membuat website sama
   persis dengan CV. **Gabungkan** menambah yang baru dan melengkapi detail
   yang cocok, tetapi mempertahankan entri website yang tidak ada di CV.
5. Klik **Terapkan**, periksa baris yang ditandai hijau, lalu klik **Simpan ke
   Website**. Kalau ragu, klik **Muat Ulang** untuk membatalkan sebelum
   menyimpan.

Pencocokan entri memakai DOI, atau judul bila DOI tidak ada. Tiap publikasi
tampil dalam sitasi Vancouver seperti di CV (maksimal 6 penulis lalu *et al*,
nama Bapak dicetak tebal, judul dan DOI menaut ke artikel). Field tambahan per
publikasi (penulis, singkatan jurnal, volume, nomor, halaman, DOI) juga bisa
diisi atau diubah manual di form.

Catatan: PDDIKTI memuat datanya lewat browser, sehingga tidak bisa ditarik
langsung oleh situs statis ini. Untuk publikasi hal itu tidak menjadi masalah,
karena item PDDIKTI tanpa DOI memang dikeluarkan oleh aturan CV.

### Mengimpor Publikasi dari Google Scholar (cadangan)

Google Scholar tidak punya API resmi, jadi daftar publikasi tidak bisa ditarik
otomatis. Sebagai gantinya, Bapak bisa mengekspor dari profil Scholar lalu
mengunggah filenya di halaman admin:

1. Buka profil Google Scholar Bapak. Klik **Show more** di bawah tabel sampai
   semua artikel tampil (kalau tidak, hanya sekitar 20 artikel pertama yang
   ikut terekspor).
2. Centang kotak di kiri atas tabel untuk memilih semua artikel, lalu klik
   **Export** dan pilih **CSV** (paling mudah). File `citations.csv` akan
   terunduh. BibTeX, RefMan (.ris), dan EndNote (.enw) juga didukung.
3. Di halaman admin, buka bagian **Publikasi**, lalu unggah file tersebut di
   kotak **Impor dari Google Scholar**. Khusus BibTeX, Google menampilkan
   teksnya di tab baru dan tidak mengunduh file. Salin semua teksnya, lalu
   tempel di kotak "Tempel teks" lalu klik **Baca teks**.
4. Muncul daftar review. Entri baru tercentang otomatis, entri yang judulnya
   sudah ada di daftar Bapak ditandai **Sudah ada** dan tidak tercentang.
   Hilangkan centang pada entri yang tidak ingin ditambahkan.
5. Klik **Tambahkan yang dipilih**. Entri baru muncul di Daftar Publikasi
   (berwarna hijau) dan daftar otomatis diurutkan dari tahun terbaru. Periksa
   sekali lagi, lalu klik **Simpan ke Website**.

Catatan: file ekspor Scholar umumnya tidak memuat link atau DOI artikel. Kalau
ingin menampilkan link, isi kolom **Link (opsional)** pada entri yang
bersangkutan. Nama penulis hanya ditampilkan di layar review untuk membantu
Bapak mengenali entri, dan tidak disimpan ke website.

### Catatan Keamanan

- Token **hanya tersimpan di browser perangkat ini** (localStorage), tidak
  pernah dikirim ke tempat lain selain langsung ke GitHub.
- **Jangan** buka/isi `admin.html` di komputer publik atau yang dipakai
  bersama orang lain. Kalau terpaksa, klik **Lupakan token di perangkat ini**
  setelah selesai.
- Karena `admin.html` ikut ter-upload ke GitHub Pages, siapa pun yang tahu
  URL-nya bisa MEMBUKA halamannya — tapi tanpa token milik Bapak, mereka
  tidak bisa menyimpan perubahan apa pun (GitHub akan menolak). Tidak perlu
  ditautkan di menu navigasi situs; cukup simpan link-nya sendiri (bookmark).
- Kalau token pernah bocor/hilang kendali, buka
  [github.com/settings/tokens](https://github.com/settings/tokens) dan hapus
  token itu, lalu buat yang baru.

---

## 4. Update Manual Lewat GitHub (tanpa halaman admin)

Kalau suatu saat halaman admin tidak bisa dipakai (mis. token kedaluwarsa),
data tetap bisa diedit manual seperti biasa:

1. Buka repository di github.com, masuk ke folder `assets/js/`, klik `data.js`.
2. Klik ikon pensil (**Edit this file**) di kanan atas.
3. Edit langsung di kotak teks browser, sesuai panduan di bagian 1.
4. Scroll ke bawah, klik **Commit changes**.
5. Tunggu sekitar 30–60 detik, lalu buka/refresh link website Bapak.
   Perubahan otomatis tampil, tidak perlu langkah lain.

Foto profil atau file PDF juga bisa diganti dengan cara yang sama: masuk ke
folder yang sesuai, klik **Add file → Upload files**, upload file baru dengan
nama yang sama untuk menimpa file lama.

---

## 5. (Opsional) Update Lewat Komputer dengan Git

Kalau nanti Bapak lebih terbiasa dengan Git di Terminal:

```bash
git clone https://github.com/<username-anda>/web-cv.git
cd web-cv
# edit assets/js/data.js dengan editor apa saja
git add .
git commit -m "Update data CV"
git push
```

Beberapa menit kemudian perubahan otomatis muncul di website.
