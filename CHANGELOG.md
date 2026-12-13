# Changelog

Semua perubahan penting pada proyek ini didokumentasikan di sini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [Unreleased]

## [2.0.0] - 2026-12-13

Rilis breaking: penghapusan LKPD digital.

### Removed

- Fitur LKPD digital (LKPD 1, 2, 3), termasuk halaman, route, komponen, hook, tipe, dan store `worksheetSubmissions`.
- Data LKPD lama dihapus saat migrasi Dexie v4. File backup lama tetap dapat diimpor, tetapi isi LKPD diabaikan.

### Changed

- Backup JSON schema v3; file backup v1/v2 tetap diterima dan dinormalisasi.
- Mode Guru kini berfokus pada penilaian uraian evaluasi.
- Bottom navigation memakai Media Digital sebagai pengganti LKPD.
- Dokumentasi sumber LKPD di `docs/` diarsipkan dan tidak lagi menjadi bagian fitur aplikasi.
- Versi proyek dinaikkan dari `1.2.0` menjadi `2.0.0`.

## [1.2.0] - 2026-12-13

Rilis kontrol kustom dan penyempurnaan UI.

### Added

- Komponen `Checkbox` kustom berbasis Radix dengan state checked, indeterminate, focus-visible, dan disabled.
- Komponen `NumberStepper` kustom dengan tombol minus/plus, pembatas nilai, dan penyaringan input non-angka.
- Scrollbar kustom untuk WebKit/Chromium/Safari dan Firefox memakai token warna proyek.

### Changed

- Mengganti checkbox native, `details/summary`, spinner angka, dan pemicu file input dengan komponen proyek.
- Versi proyek dinaikkan dari `1.1.0` menjadi `1.2.0`.

## [1.1.0] - 2026-12-13

Rilis Media Digital: mini-game, koleksi bintang, dan sertifikat.

### Added

- Media Digital: Roda Putar Interaksi, Detektif Interaksi, Cocokkan Pasangan, Kuis Tantangan, koleksi bintang, sertifikat pencapaian, dan sound toggle.
- Store `gameProgress` (Dexie schema v3) beserta integrasi backup schema v2.
- Backup v1 lama tetap dapat diimpor; data game kosong ditambahkan otomatis.
- Halaman koleksi bintang dengan lencana pencapaian dan sertifikat yang dapat dicetak.

### Changed

- Versi proyek dinaikkan dari `1.0.0` menjadi `1.1.0` dan ditampilkan di halaman Pengaturan.

## [1.0.0] - 2026-12-13

Rilis stabil pertama aplikasi pembelajaran Petualangan Interaksi Sosial.

### Added

- Dokumentasi komunitas dan tata kelola: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SUPPORT.md`, `SECURITY.md`, `CHANGELOG.md`, dan `.github/CODEOWNERS`.
- `LICENSE` All Rights Reserved dan `.gitattributes` untuk normalisasi line ending.
- `AGENTS.md` sebagai panduan sesi pengembangan berikutnya.

### Changed

- Versi proyek dinaikkan dari `0.1.0` menjadi `1.0.0` dan ditampilkan di halaman Pengaturan.

## [0.1.0] - 2026-12-13

Rilis MVP awal.

### Added

- Aplikasi pembelajaran IPAS kelas IV tentang perbedaan kehidupan masyarakat desa dan kota.
- Landing page, peta perjalanan belajar, dan progres lokal.
- Materi pengantar, perbandingan lima aspek, interdependensi dua arah, dan sikap menghargai keragaman.
- Aktivitas Discovery Learning Pertemuan 1 dan 2 sesuai skenario modul.
- LKPD 1 (ciri lingkungan & pekerjaan), LKPD 2 (studi kasus Kota Permata/Desa Hijau), dan LKPD 3 (pengayaan menggambar miniatur desa-kota).
- Evaluasi sumatif 10 pilihan ganda + 2 uraian dengan kunci dan pedoman skor.
- Penilaian pilihan ganda otomatis dan penilaian uraian manual oleh guru.
- Halaman hasil, refleksi siswa/guru, glosarium, dan daftar pustaka.
- Mode Guru lokal untuk meninjau LKPD, menilai uraian, memberi umpan balik, dan melihat rubrik.
- Database lokal IndexedDB melalui Dexie (6 store) dengan schema versioning dan migrasi v1 → v2.
- Autosave LKPD, evaluasi, dan refleksi.
- Ekspor/impor backup JSON berversi dengan validasi, batas 5 MB, serta pilihan merge/replace.
- Profil lokal ganda, status penyimpanan perangkat, dan fungsi hapus seluruh data dengan konfirmasi.
- PWA installable dan mode offline setelah cache awal.
- UI kustom responsif dengan design token krem-hijau-emas, target sentuh 44 px, dan dukungan keyboard.
- Deployment GitHub Pages melalui GitHub Actions dengan base path `/HilwaM/`.
- Pengujian Vitest (unit, komponen, database, migrasi, backup) dan Playwright E2E.

### Notes

- Tidak ada backend, akun online, analytics, atau sinkronisasi antarperangkat.
- Data terikat pada origin dan profil browser; backup manual adalah satu-satunya cara pemindahan data.
