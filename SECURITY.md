# Security Policy

## Versi yang didukung

| Versi | Didukung |
|---|---|
| `main` (0.x) | ✅ |
| Versi rilis lama | ❌ |

Aplikasi masih 0.x; perbaikan keamanan dilakukan pada `main` dan rilis terbaru.

## Melaporkan kerentanan

**Jangan membuka issue publik untuk masalah keamanan.**

Gunakan salah satu jalur privat berikut:

1. Tab **Security** di repository GitHub → **Report a vulnerability** (GitHub Security Advisory), atau
2. Pesan privat kepada pemelihara **@alfzilham** melalui GitHub.

Sertakan bila memungkinkan:

- Deskripsi masalah dan dampaknya.
- Langkah reproduksi atau proof of concept.
- Browser, OS, dan versi aplikasi/commit.
- Saran perbaikan bila ada.

Jangan menyertakan data siswa asli atau file backup pribadi. Gunakan data sintetis.

## Ruang lingkup

Contoh yang termasuk:

- XSS atau eksekusi konten saat menampilkan/impor data.
- Kebocoran data lokal ke network, log, atau pihak ketiga.
- Validasi backup yang lemah (path traversal, ukuran tidak dibatasi, eksekusi konten).
- Masalah service worker/cache yang menyajikan data atau aset secara tidak aman.
- Kerentanan pada dependency yang benar-benar dapat dieksploitasi di aplikasi ini.

Di luar ruang lingkup:

- Akses ke data IndexedDB oleh orang yang memakai browser/perangkat yang sama (sudah dijelaskan sebagai batasan desain; tidak ada autentikasi aman).
- Kehilangan data karena pengguna menghapus data situs/browser atau memakai mode privat.
- Serangan fisik, phishing, atau rekayasa sosial.
- Layanan pihak ketiga seperti GitHub Pages.

## Privasi

Aplikasi tidak memiliki server, akun online, atau analytics. Data belajar berada di IndexedDB perangkat. Laporan yang berkaitan dengan pengumpulan atau pengiriman data tetap kami tanggapi serius.

## Penanganan

Kami akan meninjau laporan secepat mungkin; tidak ada SLA. Kami akan mengonfirmasi penerimaan, melakukan triase, memberi tahu hasilnya, dan berkoordinasi tentang waktu pengungkapan. Mohon beri waktu perbaikan sebelum mempublikasikan detail.

## Safe harbor

Riset dengan niat baik yang mengikuti kebijakan ini tidak akan dituntut. Jangan mengakses data orang lain, merusak layanan, atau melakukan pengujian yang mengganggu pengguna.
