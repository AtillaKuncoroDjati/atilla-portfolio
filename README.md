# Atilla — Portfolio

Portofolio pribadi Atilla Kuncoro Djati, dengan daftar karya publik yang diambil dari GitHub. Tampilan merah, hitam, dan putih mengambil inspirasi dari bahasa visual Persona 5: tipografi tebal, komposisi poster, bentuk miring, serta tekstur komik. Bidang merah diagonal berlanjut dari halaman pembuka ke karya, profil, toolkit, rekam jejak, dan aktivitas GitHub.

**Website:** [atillakuncorodjati.vercel.app](https://atillakuncorodjati.vercel.app)

## Isi website

- Profil, foto, pendidikan, pengalaman magang, dan kontak berdasarkan CV Atilla.
- Foto pada halaman pembuka berupa kartu yang dapat dibalik. Pilihan Web/UI/UX/Data memperkenalkan fokus dan mengarahkan ke karya atau pengalaman terkait.
- Pilihan bahasa Indonesia/Inggris dan tema gelap/terang tersimpan pada perangkat pengunjung.
- Animasi masuk saat menggulir, kartu foto bergerak, pita teks berjalan, logo teknologi saat disorot, dan indikator progres membaca. Animasi mengikuti pengaturan pengurangan gerakan pada perangkat tanpa tombol tambahan di halaman.
- Layar pembuka dengan logo AKD, lingkaran merah/putih yang bergerak, tagline “WELCOME TO MY WORLD”, dan transisi layar terangkat ke Home. Tampil sekali per sesi, dapat dilewati melalui “Masuk sekarang”, dan langsung dilewati untuk reduced motion. Hanya menunggu font judul dan foto awal; batas waktu menjaga halaman bisa digunakan dalam kurang dari dua detik, tanpa menunggu GitHub atau gambar di bagian bawah.
- Gambar pratinjau tautan berukuran 1200 × 630 piksel, dengan judul dan deskripsi untuk Discord serta platform yang membaca Open Graph atau Twitter Cards.
- Kartu proyek dengan screenshot, potongan sudut, serta panah yang selalu terlihat. Seluruh kartu dapat diketuk atau dibuka menggunakan keyboard; filter, pencarian, dan detail proyek tetap tersedia.
- Repository APK KOZETOON ditampilkan sebagai proyek Android; repository kode sumber KOZETOON, KOZENIME, dan Anime Scrapper Indonesia tetap disembunyikan. Bening Studio ditampilkan sebagai karya biasa tanpa bagian featured releases.
- Daftar proyek web, mobile, desktop, dan data dari repositori publik.
- Filter kategori dan pencarian berdasarkan nama, deskripsi, serta teknologi.
- Detail proyek berisi tujuan, fitur, teknologi, dan tautan dokumentasi. Tautan seperti `/#proyek/Bening-Studio` dapat dibagikan langsung.
- Toolkit berisi Programming, Frontend, Backend, Database, AI & ML, Tools, dan Dev Tools. Programming mencakup JavaScript, Python, PHP, C#, dan C++; Frontend mencakup HTML, CSS, Bootstrap, dan React. AI & ML mencakup Claude, Claude Code, DeepSeek, Gemini, ChatGPT, Codex, Python, NumPy, dan Jupyter Notebook. Tools berisi Figma, VS Code, Canva, Word, Excel, dan PowerPoint. Setiap item memiliki logo berukuran besar, tanpa tombol tambahan pada kartu.
- Panel GitHub berisi commit publik, stars, repositori, proporsi bahasa, kalender kontribusi interaktif, dan streak dari data asli.
- Kartu kontak email, Instagram, LinkedIn, dan GitHub. Klik nomor telepon langsung membuka WhatsApp. Formulir menyiapkan email dengan subjek “Pesan dari [nama]” atau “Message from [name]” sesuai bahasa halaman melalui aplikasi email pengunjung.
- Tata letak responsif untuk desktop dan ponsel.
- Menu ponsel, dialog dengan dukungan keyboard, serta pengurangan animasi mengikuti preferensi perangkat.
- Data tersimpan sebagai cadangan saat GitHub tidak tersedia.
- Unduh CV asli serta tujuh kartu sertifikat/prestasi dengan filter kategori, pratinjau, PDF asli, dan tautan verifikasi penerbit jika tersedia.
- Screenshot KOZETOON, EduSkill, Dentist Appointment, Restaurant Booking, Dashboard Penjualan, Manajemen Sepak Bola, dan Eksplorasi Data Banjir Jakarta pada kartu dan detail proyek.

## Menjalankan secara lokal

Gunakan Node.js 24, kemudian:

```sh
npm ci
npm run build
npm run dev
```

Buka `http://127.0.0.1:4173`. Motion dibundel secara lokal dengan esbuild, sehingga animasi tidak memerlukan CDN saat halaman dibuka. `npm run dev` otomatis membuat bundel yang diperlukan. Gunakan variabel lingkungan `PORT` jika port 4173 sudah terpakai. `npm test` menjalankan pemeriksaan penyaringan data publik, penanganan kegagalan, cache, pencarian, kategori, statistik, dan validasi tautan.

### Animasi dan navigasi

Animasi masuk dimulai setelah loading, disertai filter kategori toolkit, transisi kartu, dan aksen foto yang mengikuti kursor. Header desktop menampilkan navigasi lengkap dan tombol LET’S TALK; pada layar kecil, tombol MENU membuka navigasi layar penuh dengan dukungan Escape dan keyboard. Penanda menu aktif mengikuti bagian halaman yang sedang dibaca. Pita teks tetap bergerak saat terkena kursor. Konten, identitas Persona 5, tema terang/gelap, dan kedua bahasa dipertahankan. Pengaturan reduced motion di perangkat menonaktifkan gerakan. Website menggunakan HTML, CSS, dan JavaScript modules dengan Motion untuk animasi.

Implementasi animasi berada di `public/motion-ui.js` dan `public/motion.css`. `scripts/build-motion.mjs` menghasilkan `public/vendor/motion.js` dari dependensi yang dikunci pada `package-lock.json`. Berkas bundel tidak perlu disunting. Menjalankan build atau preview lokal tidak memublikasikan website; publikasi dilakukan melalui branch `main` sesuai alur di bawah.

Latar halaman dan tampilan kartu berada di `public/portfolio-scenes.css`. Bentuk kartu mengambil inspirasi visual dari [Notched Project Card oleh Maud Benaddi](https://21st.dev/@maudbenaddi/components/notched-project-card), dengan implementasi HTML/CSS/JavaScript yang ditulis untuk portfolio ini dari pratinjau publik. Kode komponen yang memerlukan login tidak disalin. Tidak ada dependensi baru. Screenshot tetap menampilkan antarmuka asli, dan perubahan mengikuti pilihan tema serta pengurangan gerakan perangkat.

Loading awal di `public/opener.css` dan `public/loader.js` mengadaptasi gradient-ring [Loader Kokonut UI yang tersedia di 21st.dev](https://21st.dev/@kokonutd/components/loader) dari [sumber publik pembuatnya](https://kokonutui.com/r/loader.json). Implementasi disesuaikan ke HTML/CSS tanpa menambah React atau library baru; pemberitahuan MIT asli disertakan di `public/licenses/kokonut-ui.txt`. Animasi tidak memakai persentase buatan atau pesan pemeriksaan GitHub.

## Publikasi ke Vercel

Repositori ini terhubung ke proyek `atilla-portfolio` di Vercel. Push ke branch `main` memicu build dan penerbitan otomatis ke [website publik](https://atillakuncorodjati.vercel.app).

Untuk memakai proyek ini di akun lain, import repositorinya ke Vercel. Konfigurasi sudah tersedia di `vercel.json`:

- Framework preset: Other.
- Build command: `npm run build`.
- Output directory: `public`.
- Node.js: 24.x.
- Fungsi server: `/api/github` dan `/api/activity`.

Status build dapat diperiksa melalui daftar deployment di Vercel atau pemeriksaan commit di GitHub. Sinkronisasi data repositori melalui `/api/github` berjalan terpisah dari penerbitan perubahan kode website.

`GITHUB_TOKEN` bersifat opsional untuk menambah kuota permintaan GitHub. Jika digunakan, simpan hanya sebagai environment variable server di Vercel atau lingkungan lokal. Gunakan akses minimum untuk membaca data publik. Jangan masukkan token ke JavaScript browser, commit, atau berkas dalam `public`.

## Pratinjau saat membagikan tautan

Metadata Open Graph dan Twitter Card berada langsung di `<head>` pada `public/index.html`, sehingga pembaca pratinjau dapat mengaksesnya tanpa menjalankan JavaScript. Gambar PNG tersedia secara publik di `/assets/social/atilla-portfolio-v2.png` menggunakan URL HTTPS absolut pada metadata.

Desain yang dapat disunting tersedia di `design/social-preview.svg`. Ekspor sebagai PNG berukuran 1200 × 630 piksel setelah mengubah desain; desain memakai font Impact dan Arial serta foto asli dari `public/assets/profile/atilla-kuncoro-djati.png`. Pertahankan tautan relatif foto atau sematkan gambarnya saat mengekspor SVG. PNG hasil ekspor sudah disertakan dalam repositori sehingga build tidak memerlukan font atau alat gambar tambahan. Ketika mengganti gambar, gunakan nama versi baru dan perbarui alamat pada metadata agar cache gambar lama tidak terus digunakan.

Untuk memeriksa hasil, bagikan URL website sebagai pesan baru dengan pratinjau tautan aktif. Pesan lama atau pratinjau yang masih tersimpan pada platform mungkin belum langsung berubah.

## Cara sinkronisasi

Halaman lebih dahulu memuat `public/data.json`, yang dibuat dari `data/github-snapshot.json` saat build. Setelah itu, halaman meminta data terkini melalui `/api/github`.

Fungsi membaca profil publik dan hingga 100 repositori terbaru milik Atilla. Repositori privat, fork, dan arsip tidak ditampilkan. Repositori profil serta kode website ini disembunyikan dari daftar karya. Repository kode sumber KOZETOON, KOZENIME, dan Anime Scrapper Indonesia juga disembunyikan melalui aturan bersama di `public/project-visibility.js`, baik pada respons API, salinan statis, maupun daftar serta pencarian proyek. Repository `kozetoon-releases` ditampilkan sebagai proyek aplikasi Android. Panel featured release dan pemeriksaan rilis KOZETOON/Bening Studio tidak ditampilkan. Bening Studio tetap tersedia sebagai kartu proyek biasa.

Hasil disimpan sementara selama 15 menit. CDN dapat menyajikan hasil sebelumnya sambil memperbarui cache. Jika permintaan GitHub gagal, website memakai salinan tersimpan dan menandainya pada halaman. Tidak diperlukan database.

Nama tampilan, kategori, dan cerita proyek berada di `public/projects.js`, dirangkum dari dokumentasi repositori dan CV Atilla. Proyek baru yang belum memiliki cerita khusus tetap ditampilkan menggunakan data GitHub. Teks profil, kontak, dan foto berada di `public/index.html`; CV serta rekam jejak berada di `public/profile.json`. Lokasi dari `profile.json` diprioritaskan atas lokasi GitHub. Memperbarui bio atau kontak di README profil GitHub tidak otomatis mengganti teks editorial di website.

Jumlah bahasa pada bagian GitHub menghitung bahasa utama yang berbeda di repositori karya, bukan tingkat penguasaan. Tahun pada kartu adalah tahun pembaruan repositori, bukan klaim tahun penyelesaian proyek.

### Aktivitas GitHub

`/api/activity` memuat tiga sumber publik secara terpisah. Kalender dan jumlah kontribusi harian berasal dari kalender profil GitHub; commit publik berasal dari pencarian commit GitHub dengan `author:AtillaKuncoroDjati`; proporsi bahasa berasal dari jumlah byte kode pada repositori milik sendiri yang publik, aktif, dan bukan fork (maksimum 100 repositori).

Commit publik adalah hasil terindeks sepanjang waktu, sedangkan kontribusi mengikuti aktivitas yang dihitung GitHub dalam rentang tanggal grafik. Angka keduanya tidak harus sama. Streak terpanjang dibatasi periode grafik; streak berjalan tetap menyambung dari kemarin apabila hari ini belum ada aktivitas. Data yang belum tercatat oleh GitHub baru muncul setelah sumbernya diperbarui.

Grafik bahasa menampilkan delapan bahasa terbesar, berdasarkan byte kode, bukan persentase kemampuan. Ringkasan bahasa utama di kartu profil menghitung bahasa utama yang berbeda pada proyek pilihan. Repositori profil dan website ikut dalam statistik aktivitas, tetapi tidak dalam daftar karya pilihan.

Hasil aktivitas disimpan satu jam. Jika salah satu sumber gagal, bagian tersebut memakai `data/activity-snapshot.json` dengan tanggalnya dan halaman menampilkan penanda salinan tersimpan; cache kegagalan berlangsung lima menit. Build menyalin snapshot ke `public/activity.json`, sehingga panel dapat muncul sebelum permintaan server selesai. Parser kalender menolak data yang tidak lengkap dan memakai snapshot apabila format HTML GitHub berubah. Token tidak dikirim ke browser maupun permintaan kalender HTML.

Kalender mendukung klik/ketuk, sorotan kursor, dan keyboard: panah kiri/kanan berpindah minggu, atas/bawah berpindah hari, serta Home/End menuju awal/akhir. Pada ponsel, kalender dapat digeser mendatar di dalam panel.

### Bahasa, tema, dan animasi

`public/translations.js` menyimpan pasangan teks Indonesia/Inggris untuk isi editorial, proyek, dan rekam jejak. Tambahkan terjemahan ketika menambah cerita atau sertifikat; deskripsi repositori baru yang belum dikurasi tetap memakai teks GitHub asli. PDF asli tidak diterjemahkan.

`public/i18n.js` mengelola pergantian bahasa dan tema, `public/preferences.js` menerapkan preferensi sebelum halaman tampil, dan `public/interactions.js` mengelola gerakan serta kartu profil. Pengaturan hanya disimpan melalui localStorage pada browser pengunjung, tanpa akun atau database tambahan. Teknologi aplikasi tetap HTML, CSS, dan JavaScript modules dengan fungsi Node.js di Vercel.

## Menambahkan CV dan rekam jejak

Perbarui `public/profile.json` untuk mengelola bahan pribadi. Tombol CV dan bagian rekam jejak hanya muncul ketika ada data.

- `resume`: alamat PDF, saat ini `/documents/atilla-kuncoro-djati-cv.pdf`.
- `location`: lokasi yang ditampilkan pada bagian pembuka.
- `experience`: daftar pengalaman dengan `title`, `organization`, `period`, `kind`, `description`, dan `highlights` (daftar poin opsional).
- `education`: daftar pendidikan dengan field yang sama.
- `certificates`: daftar sertifikat/prestasi dengan `title`, `organization`, `period`, `kind`, `description`, `image`, `imageWidth`, `imageHeight`, serta `url` untuk PDF asli. `verificationUrl` digunakan untuk tautan verifikasi penerbit.

Contoh format satu entri sertifikat (ganti seluruh isinya dengan data sebenarnya):

```json
{
  "title": "Nama sertifikat",
  "organization": "Nama penerbit",
  "period": "Bulan dan tahun terbit",
  "description": "Ringkasan kompetensi yang dipelajari",
  "image": "/assets/certificates/nama-sertifikat.png",
  "url": "/documents/certificates/nama-sertifikat.pdf",
  "verificationUrl": "https://alamat-verifikasi-sertifikat"
}
```

Simpan PDF dalam `public/documents/` dan gambar dalam `public/assets/`. Gunakan materi yang memang ingin ditampilkan secara publik. Bagian yang belum memiliki isi tidak ditampilkan. PDF dan foto yang diberikan Atilla disalin tanpa mengubah dokumen aslinya; pratinjau sertifikat dirender dari halaman pertama PDF.

Materi yang terpasang mencakup sertifikat kompetensi BNSP Perekayasa Perangkat Lunak dari LSP Universitas Mercu Buana, empat kursus Meta/Coursera (Python, React, HTML/CSS, JavaScript), magang UI/UX di PT. Meissa Berkah Teknologi, finalis PHKM 2024 untuk Lafapra, dan kursus CCNAv7: Introduction to Networks. CCNAv7 ditampilkan sebagai penyelesaian kursus, bukan sertifikasi profesional CCNA. Sertifikat BNSP ditampilkan dengan masa berlaku sampai 10 Juni 2029.

## Pemetaan gambar proyek

| Materi dari Atilla | Proyek | Lokasi gambar |
| --- | --- | --- |
| Tangkapan layar beranda terbaru | Nusa Rasa — Tim Nusa Rasa | `public/assets/projects/nusa-rasa.jpg` |
| Screenshot 2026-09-24 141555 | EduSkill | `public/assets/projects/eduskill-dashboard.png` |
| Screenshot Kanna Dentist | Dentist Appointment | `public/assets/projects/dentist-appointment.png` |
| Dashboard Penjualan | PWE Dashboard Penjualan | `public/assets/projects/dashboard-penjualan.png` |
| Dashboard Pertandingan Sepak Bola | Manajemen Pertandingan Sepak Bola | `public/assets/projects/manajemen-sepak-bola.png` |
| Photo Profile saya | Profil Atilla | `public/assets/profile/atilla-kuncoro-djati.png` |

Untuk menambahkan screenshot proyek, isi `image`, `imageAlt`, `imageWidth`, dan `imageHeight` pada entri katalog di `public/projects.js`. Kartu proyek menampilkan pratinjau; detail proyek menyediakan tautan gambar ukuran penuh.

<details>
<summary>Pratinjau antarmuka proyek</summary>

**Nusa Rasa — Tim Nusa Rasa**

![Beranda Nusa Rasa dengan inspirasi resep Nusantara](public/assets/projects/nusa-rasa.jpg)

Platform berbagi resep dengan pencarian bahan, video, mode memasak, dan ulasan. [Kode sumber dan panduan MySQL/XAMPP](https://github.com/AtillaKuncoroDjati/Nusa-Rasa). Aplikasi dijalankan lokal; portofolio menampilkan pratinjau dan cerita proyek.

**EduSkill**

![Dashboard administrator EduSkill](public/assets/projects/eduskill-dashboard.png)

**Dashboard Penjualan**

![Daftar produk Dashboard Penjualan](public/assets/projects/dashboard-penjualan.png)

**Dentist Appointment**

![Halaman utama Kanna Dentist Appointment](public/assets/projects/dentist-appointment.png)

**Manajemen Pertandingan Sepak Bola**

![Dashboard Manajemen Pertandingan Sepak Bola](public/assets/projects/manajemen-sepak-bola.png)

</details>

## Pemeriksaan tampilan

Periksa filter Web/Desktop/Data, kombinasi kata kunci, hasil pencarian kosong, detail proyek dari tautan langsung, tombol Escape, dan navigasi ponsel. Dialog menggunakan elemen HTML native agar fokus keyboard tetap di dalamnya. Semua isi dari data ditampilkan sebagai teks, bukan HTML mentah.

Periksa juga kedua bahasa dan tema, kartu profil depan/belakang, filter sertifikat, preferensi pengurangan gerakan perangkat, logo teknologi, dan navigasi kalender. Gunakan lebar 320, 390, 768, dan 1280 piksel untuk memeriksa teks panjang serta area gulir kalender. `npm test` mencakup pembacaan angka kontribusi, perhitungan streak, agregasi bahasa, cache, dan penanganan kegagalan sumber data.

## Struktur

```text
public/       Halaman, gaya, JavaScript browser, dan gambar
api/          Fungsi Vercel untuk data GitHub
lib/          Pembacaan, penyaringan, dan cache data
data/         Salinan data publik sebagai cadangan
design/       Sumber SVG untuk gambar pratinjau tautan
scripts/      Build dan server lokal
tests/        Pemeriksaan penanganan data
```

## Kredit aset

Thumbnail Nusa Rasa diambil dari aplikasi lokal. Desain dan proyek dikreditkan kepada **Tim Nusa Rasa**.

Pratinjau Bening Studio berasal dari [repositori Bening Studio](https://github.com/AtillaKuncoroDjati/Bening-Studio). Foto harimau dalam pratinjau berasal dari contoh publik rembg; atribusi dan lisensinya tersedia dalam [catatan gambar Bening](https://github.com/AtillaKuncoroDjati/Bening-Studio/blob/main/docs/images/README.md). Font DM Sans dan Barlow Condensed dimuat dari Google Fonts dengan font sistem sebagai cadangan.

Foto profil, screenshot proyek tambahan, CV, dan sertifikat disediakan oleh Atilla. Nama, logo, dan tanda tangan pada sertifikat tetap menjadi bagian dokumen penerbit aslinya.

Logo teknologi menggunakan SVG dari [Devicon](https://github.com/devicons/devicon). Salinan lisensi tersedia pada `public/assets/icons/LICENSE.txt`. Logo Claude, Claude Code, DeepSeek, Gemini, ChatGPT (OpenAI), dan Codex memakai [Lobe Icons](https://github.com/lobehub/lobe-icons), paket `@lobehub/icons-static-svg` versi `1.95.1`, dengan lisensi pada `public/assets/icons/LOBE-ICONS-LICENSE.txt`. Ikon Word, Excel, dan PowerPoint memakai bentuk ikon Material Design Icons melalui Iconify dengan lisensi Apache 2.0. Seluruh SVG disimpan lokal; merek masing-masing tetap dimiliki pemiliknya.

Bentuk bintang, wordmark AKD, pola titik, dan ilustrasi tipografi dibuat dengan CSS/SVG untuk portofolio ini. [Persona 5 Royal](https://persona.atlus.com/p5r/) menjadi referensi tipografi poster, warna, komposisi miring, dan gerakan antarmuka. Struktur studi kasus dan penyajian profil juga mendapat inspirasi dari portofolio [Muhammad Danu Setiawan](https://muhammaddanusetiawan.vercel.app/) dan [Mochammad Irsyad Kurniawan](https://mochammadirsyadkurniawan-portfolio.vercel.app/).
