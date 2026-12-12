import { isProjectVisible } from './project-visibility.js';
const OWNER = 'AtillaKuncoroDjati';
const excluded = new Set([OWNER.toLowerCase(), 'atilla-portfolio']);
export const catalog = {
  'Nusa-Rasa': {
    image: '/assets/projects/nusa-rasa.jpg', imageAlt: 'Beranda Nusa Rasa dengan inspirasi Karedok Spesial, pencarian bahan, dan koleksi resep Nusantara', imageWidth: 873, imageHeight: 672,
    title: 'Nusa Rasa', category: 'web', art: 'LOCAL TASTE.\nSHARED STORIES.', stack: ['React', 'Node.js', 'MySQL', 'Express', 'Vite'],
    summary: 'Platform berbagi resep Nusantara oleh Tim Nusa Rasa, dengan pencarian bahan, video resep, mode memasak, dan ulasan pengguna.',
    purpose: 'Membantu pengguna menemukan masakan sesuai bahan dan waktu yang tersedia, mengikuti langkah memasak, serta berbagi kreasi dari dapur sendiri.',
    designUrl: 'https://www.figma.com/design/L2yJLqEXoqZ5mpSdUfSZTI/Nusa-Rasa-Project?node-id=300-442&t=oJAnSi1f9qpsTLCh-1',
    features: ['Pencarian resep berdasarkan judul, bahan, daerah, dan durasi memasak.', 'Akun pengguna, pengelolaan resep, suka, penanda, dan notifikasi.', 'Unggah foto sampul dan video resep MP4 atau WebM hingga 50 MB.', 'Mode memasak langkah demi langkah dengan timer yang dapat dijeda.', 'Ulasan bintang dan foto hasil masakan yang dapat diperbarui atau dihapus.'],
    approach: 'Dikembangkan oleh Tim Nusa Rasa dari desain Figma, menggunakan React dan Vite untuk antarmuka, Node.js dan Express untuk layanan aplikasi, serta MySQL/MariaDB melalui XAMPP untuk penyimpanan data.',
    note: 'Aplikasi dijalankan secara lokal dengan Node.js dan MySQL/XAMPP. Panduan pemasangan tersedia di repositori GitHub.'
  },
  'Bening-Studio': {
    title: 'Bening Studio', category: 'desktop', art: 'MAKE IT\nBENING.', stack: ['C#', 'WPF', '.NET', 'ONNX Runtime'],
    summary: 'Aplikasi Windows portable untuk menghapus background, mengubah ukuran, dan menyimpan gambar transparan secara offline.',
    purpose: 'Menyederhanakan alur pengolahan gambar: buka gambar, atur hasil, proses, lalu simpan di komputer pengguna.',
    features: ['Penghapusan background dan ekspor PNG transparan.', 'Pembesaran serta pengecilan gambar dengan pilihan ukuran 2x, 4x, dan 8x.', 'Pratinjau gambar asli dan hasil secara berdampingan.', 'Pilihan pemrosesan GPU atau CPU, tema terang/gelap, dan pengaturan pembersihan tepi.'],
    approach: 'Antarmuka dibangun dengan C# dan WPF. ONNX Runtime dan DirectML menangani pemrosesan model, sedangkan SkiaSharp digunakan untuk pengolahan gambar. Paket portable menyertakan model dan runtime.',
    note: 'Pemrosesan berjalan secara lokal. Detail hasil pembesaran merupakan perkiraan, dan objek rumit masih dapat memerlukan penyuntingan tambahan.',
    documentation: 'https://github.com/AtillaKuncoroDjati/Bening-Studio/blob/main/README.md',
    usage: ['Unduh paket Windows x64 dari rilis GitHub, ekstrak ZIP, lalu jalankan Bening Studio.', 'Buka gambar, tentukan penghapusan background atau perubahan ukuran, lalu pilih pemrosesan GPU/CPU sesuai perangkat.', 'Periksa pratinjau gambar asli dan hasil, sesuaikan pengaturan tepi bila diperlukan, lalu simpan sebagai PNG transparan.'],
    image: '/assets/projects/bening-studio-banner.png', imageAlt: 'Banner Bening Studio dengan pratinjau penghapusan latar foto harimau secara lokal', imageWidth: 1344, imageHeight: 756,
    gallery: [{image:'/assets/projects/bening-studio-screen.png',caption:'Tampilan aplikasi Bening Studio untuk memilih gambar, mengatur hasil, membandingkan pratinjau, dan menyimpan PNG.'}]
  },
  MacroStudio: {
    title: 'Macro Studio', category: 'desktop', art: 'DESKTOP\nRECORDER.', stack: ['Python', 'Tkinter', 'Windows'],
    summary: 'Perekam macro desktop Windows dengan pemilihan jendela target, playback yang dapat ditinjau, shortcut kustom, dan berkas macro .mcr.',
    purpose: 'Membantu mengulang rangkaian aksi desktop yang rutin melalui rekaman mouse dan keyboard pada jendela yang dipilih.',
    features: ['Rekam klik, gerakan mouse, scroll, dan tombol keyboard.', 'Pilih aplikasi target dan tinjau langkah sebelum playback.', 'Atur kecepatan, jumlah putaran, dan shortcut global.', 'Simpan serta buka macro .mcr dengan validasi format dan checksum.'],
    approach: 'Aplikasi desktop Windows dibangun dengan Python dan Tkinter. Versi rilis tersedia sebagai satu file EXE di GitHub Releases.',
    note: 'Macro mengirim input seperti pengguna dan dapat mengaktifkan kembali jendela target saat playback. Tinjau langkah dahulu dan hentikan macro sebelum menggunakan aplikasi lain.',
    image: '/assets/projects/macro-studio-banner.png', imageAlt: 'Banner Macro Studio dengan maskot Aemeath dan judul Windows desktop macro recorder', imageWidth: 1600, imageHeight: 900,
    gallery: [{image:'/assets/projects/macro-studio-screen.png',caption:'Tampilan akhir aplikasi Macro Studio dengan kontrol rekam, pemilihan target, playback, dan daftar langkah.'}],
    documentation: 'https://github.com/AtillaKuncoroDjati/MacroStudio/blob/main/README.md',
    downloadUrl: 'https://github.com/AtillaKuncoroDjati/MacroStudio/releases/tag/v1.0.0'
  },
  'kozetoon-releases': {
    title: 'KOZETOON Android', category: 'mobile', art: 'ANDROID\nREADER.', stack: ['Android', 'APK', 'GitHub Releases'],
    summary: 'Aplikasi Android untuk membaca manga, manhwa, dan manhua dengan katalog, bookmark, riwayat baca, serta reader mobile.',
    purpose: 'Menyediakan tempat membaca cerita di ponsel, menyimpan bookmark dan progres baca, serta melanjutkan cerita dari perangkat yang sama.',
    features: ['Katalog cerita manga, manhwa, dan manhua.', 'Bookmark, riwayat, dan progres baca.', 'Unduh chapter secara manual untuk dibaca offline.', 'Pemeriksaan update katalog dan versi aplikasi dari dalam aplikasi.'],
    approach: 'Aplikasi didistribusikan sebagai APK Android melalui GitHub Releases. Repository publik ini berisi kanal unduhan, catatan versi, checksum, dan screenshot; kode sumber aplikasi dikelola terpisah.',
    note: 'Rilis terbaru saat ini adalah v1.1.3. Lihat catatan rilis untuk perubahan dan checksum APK.',
    usage: ['Buka katalog di aplikasi, cari atau pilih judul, lalu pilih chapter untuk mulai membaca.', 'Untuk memperbarui katalog, aktifkan Cek chapter otomatis. Aplikasi memeriksa sumber cerita langsung dari HP saat dibuka, maksimal sekali tiap 6 jam.', 'Untuk mengecek lebih awal, tarik layar ke bawah atau buka Kelola → Update katalog. Proses bertahap dan hasil katalog disimpan di HP.', 'Pilih cerita untuk membaca chapter yang tersedia. Simpan ke Library agar mudah ditemukan lagi; bookmark dan progres baca tersimpan di perangkat.', 'KOZETOON Android mengambil data langsung dari situs sumber. Proses katalog di aplikasi ini terpisah dari website KOZETOON dan tidak menggunakan upload JSON lewat Dashboard Admin.'],
    documentation: 'https://github.com/AtillaKuncoroDjati/kozetoon-releases/blob/main/README.md',
    downloadUrl: 'https://github.com/AtillaKuncoroDjati/kozetoon-releases/releases/latest',
    image: '/assets/projects/kozetoon-banner.png', imageAlt: 'Banner logo KOZETOON untuk aplikasi pembaca komik Android', imageWidth: 1200, imageHeight: 420,
    gallery: [
      {image:'/assets/projects/kozetoon-backup-progress.png',caption:'Progres dan status backup lokal KOZETOON.'},
      {image:'/assets/projects/kozetoon-gif-profile.png',caption:'Pengaturan crop untuk foto atau GIF profil.'},
      {image:'/assets/projects/kozetoon-update-notifications.png',caption:'Pengaturan notifikasi versi baru di aplikasi.'}
    ]
  },
  EduSkillWebsite: {
    image: '/assets/projects/eduskill-dashboard.png', imageAlt: 'Dashboard administrator EduSkill dengan statistik kursus, pengguna, enrollment, dan notifikasi kuis', imageWidth: 1919, imageHeight: 943,
    title: 'EduSkill', category: 'web', art: 'LEARN.\nREPEAT.', stack: ['Laravel', 'PHP', 'Blade', 'MySQL', 'JavaScript'],
    summary: 'Platform pembelajaran dengan kursus bertahap, materi, kuis, progres belajar, dan sertifikat penyelesaian.',
    purpose: 'Menghubungkan pengelolaan materi oleh admin dengan alur belajar peserta yang terstruktur, dari pendaftaran kursus sampai penyelesaian modul.',
    features: ['Pengelolaan kursus, modul, materi teks/PDF, dan peserta.', 'Prasyarat kursus serta pembukaan konten secara berurutan.', 'Kuis pilihan ganda dan esai dengan penilaian otomatis atau manual.', 'Dashboard admin dan pengguna, progres belajar, serta unduh sertifikat.', 'Quiz Integrity Mode untuk mencatat perpindahan tab, kehilangan fokus browser, dan pelanggaran selama kuis.'],
    approach: 'Laravel dan Blade digunakan untuk alur aplikasi, MySQL untuk penyimpanan data, serta JavaScript, jQuery, dan AJAX untuk interaksi. Dokumentasi repositori menjelaskan aturan progres dan proses penilaian.'
  },
  Dentist_Appointment_System: {
    image: '/assets/projects/dentist-appointment.png', imageAlt: 'Halaman utama Dentist Appointment Kanna Dentist dengan informasi layanan dan tombol pemesanan janji temu', imageWidth: 720, imageHeight: 360,
    title: 'Dentist Appointment', category: 'web', art: 'BOOK.\nSMILE.', stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    summary: 'Sistem penjadwalan janji temu dokter gigi, umpan balik pasien, dan pengelolaan layanan melalui dashboard.',
    purpose: 'Mempermudah penjadwalan kunjungan dan komunikasi antara pasien dengan administrator layanan.',
    features: ['Pemesanan janji temu dokter gigi secara online.', 'Pengumpulan umpan balik setelah layanan.', 'Pengelolaan janji temu dan evaluasi masukan oleh administrator.', 'Dashboard untuk melihat data dan tren layanan.'],
    approach: 'Aplikasi menggunakan Laravel, PHP, dan MySQL/MariaDB, dengan Vite serta Tailwind CSS untuk kebutuhan antarmuka.'
  },
  'Restaurant-Table-Booking-System': {
    image: '/assets/projects/restaurant-booking.png', imageAlt: 'Halaman utama Imperial Dimsum Palace dengan pencarian menu dan tombol reservasi meja', imageWidth: 1599, imageHeight: 732,
    title: 'Restaurant Booking', category: 'web', art: 'SAVE\nA SEAT.', stack: ['Laravel', 'PHP', 'Blade'],
    summary: 'Sistem reservasi meja untuk membantu restoran dan pelanggan mengelola jadwal kunjungan.',
    purpose: 'Menyederhanakan proses pemesanan meja dan pengelolaan jadwal restoran.',
    features: ['Alur reservasi meja restoran.', 'Pengelolaan jadwal pemesanan.', 'Antarmuka utama Imperial Dimsum.'],
    approach: 'Dibangun menggunakan Laravel. Ringkasan proyek dan pratinjau halaman utama tersedia pada repositori.'
  },
  'ruang-layanan': {
    image: '/assets/projects/ruang-layanan.svg', imageAlt: 'Dashboard petugas Ruang Layanan dengan ringkasan dan daftar permintaan demo', imageWidth: 1180, imageHeight: 760,
    title: 'Ruang Layanan', category: 'web', art: 'REQUESTS.\nREVIEWED.', stack: ['JavaScript', 'Node.js', 'SQLite'],
    status: 'MASIH DIKEMBANGKAN',
    summary: 'Membantu pemohon mengirim dan memantau permintaan layanan, sekaligus membantu petugas meninjau serta mencatat keputusan.',
    purpose: 'Berguna untuk mendigitalkan help desk internal—seperti dukungan IT atau layanan administrasi—agar permintaan tidak tercecer dan statusnya mudah dilacak.',
    features: ['Pemohon dapat membuat, memantau, dan membatalkan pengajuan yang masih menunggu.', 'Petugas dapat memfilter permintaan, memberi keputusan, dan mencatat alasannya.', 'Setiap pengajuan dan keputusan tersimpan dalam riwayat audit.', 'Petugas dapat mengunduh daftar permintaan sesuai filter sebagai CSV.'],
    approach: 'Antarmuka menggunakan HTML, CSS, dan JavaScript. Server Node.js menyediakan REST API, sedangkan SQLite menyimpan akun demo, permintaan, sesi, dan riwayat.',
    note: 'Proyek ini masih dalam tahap pengembangan dan ditujukan untuk latihan lokal. Jangan gunakan data pribadi atau data sungguhan.'
  },
  'Manajemen-Pertandingan-Sepak-Bola': {
    image: '/assets/projects/manajemen-sepak-bola.png', imageAlt: 'Dashboard Manajemen Pertandingan Sepak Bola dengan jumlah pemain, pertandingan, gol, dan grafik bulanan', imageWidth: 1430, imageHeight: 736,
    title: 'Manajemen Sepak Bola', category: 'web', art: 'PLAY.\nORGANIZE.', stack: ['Laravel', 'PHP'],
    summary: 'Pengelolaan pertandingan untuk pelatih dan admin, mulai dari jadwal hingga catatan gol serta laporan.',
    purpose: 'Membantu pengelolaan informasi pertandingan tim sepak bola dalam satu sistem.',
    features: ['Pengelolaan jadwal pertandingan.', 'Pencatatan jumlah gol pemain.', 'Laporan terkait pertandingan untuk pelatih dan admin.'],
    approach: 'Repositori menggunakan Laravel dan PHP. Informasi fitur dirangkum dari deskripsi publik proyek.'
  },
  'PWE_Dashboard-Penjualan': {
    image: '/assets/projects/dashboard-penjualan.png', imageAlt: 'Halaman daftar produk Dashboard Penjualan dengan fitur tambah, edit, dan hapus produk', imageWidth: 1917, imageHeight: 1020,
    title: 'Dashboard Penjualan', category: 'web', art: 'TRACK.\nGROW.', stack: ['Laravel', 'PHP', 'MySQL'],
    summary: 'Dashboard pengelolaan produk dan penjualan dengan operasi CRUD, statistik, serta laporan PDF.',
    purpose: 'Memusatkan pengelolaan produk dan laporan penjualan untuk pengguna serta administrator.',
    features: ['Daftar produk, penambahan, dan perubahan data produk.', 'Login dan registrasi pengguna.', 'Penyimpanan data menggunakan MySQL.', 'Ringkasan laporan yang dapat diekspor ke PDF.'],
    approach: 'Proyek tugas Pemrograman Web Enterprise berbasis Laravel. Dokumentasi menyertakan tangkapan layar alur produk, autentikasi, database, dan laporan.'
  },
  'Flood-Data-Classification-and-Prediction-in-Jakarta-Districts-Using-the-Naive-Bayes-Method': {
    image: '/assets/projects/flood-data-jakarta.png', imageAlt: 'Notebook pengolahan data banjir Jakarta dengan pemeriksaan data kosong, encoding kategori, dan pembagian data latih serta data uji', imageWidth: 1145, imageHeight: 744,
    title: 'Eksplorasi Data Banjir Jakarta', category: 'data', art: 'READ THE\nPATTERN.', stack: ['Python', 'Jupyter Notebook', 'Naïve Bayes'],
    summary: 'Eksplorasi prediksi dan klasifikasi banjir Jakarta menggunakan Naïve Bayes serta visualisasi data.',
    purpose: 'Mempelajari pola data banjir dan menyajikan hasil klasifikasi dalam bentuk yang lebih mudah dipahami.',
    features: ['Prediksi dan klasifikasi menggunakan algoritma Naïve Bayes.', 'Confusion matrix untuk evaluasi hasil model.', 'Diagram pai untuk distribusi kategori data.', 'Pemetaan geografis wilayah terdampak di Jakarta.'],
    approach: 'Eksplorasi disusun dalam Jupyter Notebook. Repositori memuat proses analisis, pemodelan, serta visualisasi hasil.'
  }
};
export const categoryLabels = { web: 'WEB APPLICATION', desktop: 'DESKTOP APPLICATION', data: 'DATA EXPLORATION', mobile: 'MOBILE APPLICATION', other: 'EXPLORATION' };

export function safeGitHubUrl(value, fallback = 'https://github.com/' + OWNER) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && url.hostname === 'github.com'
      && url.pathname.split('/')[1]?.toLowerCase() === OWNER.toLowerCase() ? url.href : fallback;
  } catch { return fallback; }
}
export function safePublicUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  if (/^\/(?:assets|documents)\//.test(value) && !value.includes('\\') && !/(?:\.\.|%2e|%2f|%5c)/i.test(value)) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}
function inferCategory(language) {
  if (['C#', 'C++', 'Rust'].includes(language)) return 'desktop';
  if (['Jupyter Notebook', 'Python', 'R'].includes(language)) return 'data';
  if (['JavaScript', 'TypeScript', 'HTML', 'CSS', 'PHP', 'Blade'].includes(language)) return 'web';
  return 'other';
}
export function getProjects(repos) {
  if (!Array.isArray(repos)) return [];
  return repos.filter(repo => repo && typeof repo.name === 'string' && !repo.private && !repo.fork && !repo.archived && !excluded.has(repo.name.toLowerCase()) && isProjectVisible(repo.name))
    .map(repo => {
      const custom = catalog[repo.name];
      return { ...repo, title: repo.name.replace(/[-_]/g, ' '), category: inferCategory(repo.language),
        summary: repo.description || 'Kode dan dokumentasi tersedia pada repositori GitHub.', stack: repo.language ? [repo.language] : [],
        art: 'NEXT\nIDEA.', ...custom, url: safeGitHubUrl(repo.html_url),
        stars: Number.isFinite(repo.stargazers_count) ? Math.max(0, Math.floor(repo.stargazers_count)) : 0
      };
    }).sort((a, b) => {
      const rank = name => name === 'Bening-Studio' ? 0 : 1;
      return rank(a.name) - rank(b.name);
    });
}
export function filterProjects(projects, category = 'all', query = '') {
  const terms = query.trim().toLocaleLowerCase('id-ID').split(/\s+/).filter(Boolean);
  return projects.filter(project => {
    if (category !== 'all' && project.category !== category) return false;
    const haystack = [project.name, project.title, project.summary, project.language, ...project.stack].join(' ').toLocaleLowerCase('id-ID');
    return terms.every(term => haystack.includes(term));
  });
}
export function summarizeProjects(projects) {
  return { count: projects.length, languages: new Set(projects.map(project => project.language).filter(Boolean)).size,
    stars: projects.reduce((total, project) => total + project.stars, 0) };
}
