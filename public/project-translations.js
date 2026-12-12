import { catalog } from './projects.js';

const localized = {
};

export const projectEnglish = {
  'MOBILE APPLICATION': 'ANDROID APPLICATION',
  'Aplikasi Android untuk membaca manga, manhwa, dan manhua dengan katalog, bookmark, riwayat baca, serta reader mobile.': 'An Android app for reading manga, manhwa, and manhua, with a catalog, bookmarks, reading history, and a mobile reader.',
  'Menyediakan tempat membaca cerita di ponsel, menyimpan bookmark dan progres baca, serta melanjutkan cerita dari perangkat yang sama.': 'Provides a place to read stories on a phone, save bookmarks and reading progress, and continue from the same device.',
  'Katalog cerita manga, manhwa, dan manhua.': 'A catalog of manga, manhwa, and manhua.',
  'Bookmark, riwayat, dan progres baca.': 'Bookmarks, reading history, and reading progress.',
  'Unduh chapter secara manual untuk dibaca offline.': 'Download chapters manually for offline reading.',
  'Pemeriksaan update katalog dan versi aplikasi dari dalam aplikasi.': 'Check for catalog and app-version updates from inside the app.',
  'Aplikasi didistribusikan sebagai APK Android melalui GitHub Releases. Repository publik ini berisi kanal unduhan, catatan versi, checksum, dan screenshot; kode sumber aplikasi dikelola terpisah.': 'The app is distributed as an Android APK through GitHub Releases. This public repository contains downloads, release notes, checksums, and screenshots; the app source is maintained separately.',
  'Rilis terbaru saat ini adalah v1.1.3. Lihat catatan rilis untuk perubahan dan checksum APK.': 'The latest release is v1.1.3. See its release notes for changes and the APK checksum.',
  'Buka Kelola → Versi aplikasi → Cek update.': 'Open Manage → App version → Check for updates.',
  'Pilih Unduh update, tunggu pemeriksaan APK selesai, lalu Pasang update.': 'Choose Download update, wait for the APK check to finish, then Install update.',
  'Untuk pemasangan manual, unduh APK dari halaman rilis dan pasang di atas aplikasi yang sudah ada. Jangan uninstall atau hapus data.': 'For a manual install, download the APK from the release page and install it over the existing app. Do not uninstall the app or clear its data.',
  'Banner logo KOZETOON untuk aplikasi pembaca komik Android': 'KOZETOON logo banner for the Android comic reader app',
  'Progres dan status backup lokal KOZETOON.': 'KOZETOON local backup progress and status.',
  'Pengaturan crop untuk foto atau GIF profil.': 'Crop settings for a profile photo or GIF.',
  'Pengaturan notifikasi versi baru di aplikasi.': 'In-app settings for new-version notifications.',
  'UNDUH APK ANDROID ↓': 'DOWNLOAD ANDROID APK ↓',
  'CARA MENGGUNAKAN': 'HOW TO USE',
  'PANDUAN PENGGUNAAN ↗': 'USAGE GUIDE ↗'
};
for (const [name, translated] of Object.entries(localized)) {
  const source = catalog[name];
  for (const key of ['imageAlt', 'summary', 'purpose', 'approach', 'note']) projectEnglish[source[key]] = translated[key];
  for (const key of ['features', 'usage']) source[key].forEach((text, index) => { projectEnglish[text] = translated[key][index]; });
  source.gallery?.forEach((item, index) => { projectEnglish[item.caption] = translated.gallery[index]; });
}
