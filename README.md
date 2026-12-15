# Website Profil & CV — Ahmad Watsiq Maula

Website profil dengan dua pilihan tampilan yang membaca data yang sama
(`assets/js/data.js`):

- `index.html`: **halaman utama**, tampilan akademis satu kolom (tipografi serif seperti CV).
- `myresume.html`: tampilan lama MyResume dari BootstrapMade (cadangan, tidak ditautkan).

Data bagian CV (publikasi, riset, pengajaran, dan lain-lain) **diperbarui
otomatis** setiap kali Bapak mengunggah PDF CV versi web ke folder `cv/` di
GitHub (lihat bagian 3). Profil, bio, dan fokus riset diatur lewat halaman admin.

```
Web CV/
├── index.html                  ← halaman utama (tampilan akademis)
├── myresume.html               ← tampilan lama MyResume (cadangan)
├── admin.html                  ← halaman admin
├── cv/                         ← tempat unggah PDF CV versi web (cv-web.pdf)
├── scripts/cv_pdf_to_data.py   ← pembaca PDF CV, dijalankan otomatis oleh GitHub
├── .github/workflows/update-from-cv.yml  ← GitHub Action pembaruan otomatis (folder tersembunyi)
├── assets/
│   ├── css/main.css            ← CSS bawaan template (JANGAN diedit langsung)
│   ├── css/custom.css          ← override warna & gaya (boleh disesuaikan)
│   ├── css/admin.css           ← tampilan halaman admin
│   ├── css/academic.css        ← tampilan index.html
│   ├── js/data.js              ← ISI DATA CV (bisa diedit manual atau lewat admin.html)
│   ├── js/render.js            ← menggambar data.js ke myresume.html (tidak perlu diedit)
│   ├── js/academic.js          ← menggambar data.js ke index.html (tidak perlu diedit)
│   ├── js/vendor-init.js       ← interaksi template: menu, animasi, dll (tidak perlu diedit)
│   ├── js/admin.js             ← logika halaman admin (tidak perlu diedit)
│   ├── js/scholar-import.js    ← pembaca file ekspor Google Scholar (tidak perlu diedit)
│   ├── js/cv-import.js         ← pembaca cv_data.json dari proyek CV (tidak perlu diedit)
│   ├── img/logo-awm.svg        ← logo AWM di header kiri atas
│   └── img/profile.png         ← foto profil (ganti dengan foto asli)
├── vendors/                    ← library pihak ketiga (Bootstrap, ikon, dll), dipakai index & admin; jangan dihapus
└── README.md                   ← file ini
```

**Tentang template:** halaman cadangan `myresume.html` dibangun dari template gratis **MyResume**
oleh [BootstrapMade](https://bootstrapmade.com/free-html-bootstrap-template-my-resume/).
Lisensi gratisnya mengharuskan baris "Designed by BootstrapMade" tetap ada di
footer paling bawah halaman — jangan dihapus selama memakai versi gratis ini
(pemakaian personal seperti CV pribadi diperbolehkan; kalau suatu saat perlu
menghapus kredit tersebut, BootstrapMade menjual lisensi Pro).

---

## 1. Update Isi Website

Cara paling mudah adalah lewat **halaman admin** (lihat bagian 5 di bawah).
Kalau lebih suka edit filenya langsung, buka `assets/js/data.js` dengan text
editor apa saja (TextEdit, Notepad, VS Code, atau editor teks langsung di
GitHub, lihat bagian 6). Isinya berupa objek JavaScript dengan kunci berikut:

- `profile` → nama, gelar, jabatan, email, alamat, link download CV,
  kata-kata efek ketik di Home (`typedRoles`), link Google Scholar/LinkedIn/dst
- `about` → bio singkat, info personal, topik/kartu Focus Areas
- `education`, `experience`, `communityService`, `teaching`,
  `intellectualProperty`, `training`, `membership`, `awards`, `skills`,
  `publications` → diperbarui otomatis dari PDF CV (bagian 3); edit manual di
  sini akan tertimpa saat PDF baru diunggah

Angka-angka di bagian "Stats" (jumlah publikasi, jumlah proyek riset, tahun
mengajar, jumlah mitra funder) **dihitung otomatis** dari data di atas, jadi
tidak ada yang perlu diisi manual di situ.

Untuk menambah entri baru (misalnya publikasi baru), cukup **copy satu blok
`{ ... }`** yang sudah ada di dalam list yang sesuai, tempel di atas atau di
bawahnya, lalu ganti isinya. Pastikan setiap blok dipisahkan koma.

Setelah edit, simpan file, lalu buka `index.html` langsung di browser
(double-click) untuk melihat hasilnya sebelum di-upload ke internet.

### Ganti Foto Profil
Ganti file `assets/img/profile.png` dengan foto asli Bapak (nama file harus
tetap `profile.png`, atau ubah namanya juga di `data.js` pada field `photo`).
Sebaiknya foto persegi (rasio 1:1) agar tidak terpotong aneh.

### Ganti File CV (PDF)
Unggah `cv-web.pdf` terbaru ke folder `cv/` (bagian 3). Tombol unduh CV dan
seluruh data CV di website ikut diperbarui otomatis.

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
   (`index.html`, `myresume.html`, `admin.html`, `README.md`, folder `assets`,
   `vendors`, `scripts`, dan `cv`) ke area upload di browser. **Jangan** ikut
   upload file PDF CV mana pun yang ada di folder utama (misalnya
   `Ahmad_Watsiq_Maula_CV_20261015.pdf`), karena memuat nomor HP. Folder `.github` tersembunyi,
   lihat persiapan di bagian 3.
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

## 3. Pembaruan Otomatis dari PDF CV (cara utama)

Setiap selesai memperbarui CV di proyek **CV Ahmad Watsiq Maula**
(`python3 build_cv.py`), folder `cv-builder/out/` berisi dua PDF:

- `cv.pdf`: CV lengkap dengan nomor HP, untuk keperluan pribadi.
- `cv-web.pdf`: sama persis **tanpa nomor HP**, untuk website.

**Unggah hanya `cv-web.pdf`** ke folder `cv/` di repo GitHub (Add file → Upload
files, lalu masuk ke folder `cv`, atau seret filenya dan tulis `cv/` di depan
nama). Beberapa saat kemudian GitHub Action otomatis membaca PDF itu dan
memperbarui `data.js`: pendidikan, publikasi (lengkap dengan DOI), riset dan
konsultasi, pengabdian, pengajaran, HKI, pelatihan, keanggotaan, penghargaan,
keahlian, ORCID, dan tombol **Download CV (PDF)**. Website tampil baru sekitar
1 sampai 2 menit setelahnya.

Hasilnya bisa dicek di tab **Actions** repo: centang hijau berarti berhasil,
dan ringkasannya menampilkan jumlah entri per bagian.

**Pengaman nomor HP.** Repo ini publik. Kalau PDF yang diunggah masih memuat
nomor telepon (misalnya `cv.pdf` yang salah terunggah), Action **gagal dengan
pesan jelas dan tidak mengubah website**. Tetapi file itu sudah terlanjur
publik di repo: segera hapus file tersebut dan unggah `cv-web.pdf`. Nomor itu
tetap tercatat di riwayat commit GitHub, jadi sebaiknya hindari sejak awal.

**Persiapan sekali saja:**
1. Folder `.github` bersifat tersembunyi di Finder, sehingga tidak ikut
   terseret saat upload. Tampilkan dulu dengan menekan **Cmd + Shift + .**
   di Finder lalu seret ikut, atau di GitHub klik **Add file → Create new
   file**, ketik nama `.github/workflows/update-from-cv.yml`, lalu tempel isi
   file tersebut.
2. Pastikan folder `scripts` ikut ter-upload.
3. Kalau Action gagal di langkah "Simpan perubahan data.js" karena izin, buka
   **Settings → Actions → General → Workflow permissions**, pilih **Read and
   write permissions**, lalu klik **Save**.
4. Jangan upload PDF CV lama (`Ahmad Watsiq Maula_CV_20251219.pdf`) ke repo,
   karena PDF itu memuat nomor HP.

Action juga bisa dijalankan manual dari tab **Actions → Perbarui data dari CV
(PDF) → Run workflow**.

---

## 4. Tampilan Akademis (halaman utama)

Tampilan satu kolom dengan font EB Garamond seperti CV: About dan fokus riset,
Publications (sitasi Vancouver bernomor, judul dan DOI menaut ke artikel),
Research and Consultation, Teaching (dengan daftar mata kuliah), Education,
Community Service, HKI, Training, Membership, Awards, Skills, dan Contact.
Tidak ada animasi, efek ketik, maupun kredit BootstrapMade.

Tampilan ini sudah menjadi halaman utama (`index.html`). Tampilan MyResume
lama tetap tersedia di `myresume.html` dan bisa dihapus kalau tidak dipakai.

---

## 5. Halaman Admin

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

## 6. Update Manual Lewat GitHub (tanpa halaman admin)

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

## 7. (Opsional) Update Lewat Komputer dengan Git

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
