# Dokumentasi Petualangan Interaksi Sosial

Paket ini berisi konversi modul PDF dan dokumentasi implementasi aplikasi.

## Catatan arsip

Dokumen di folder ini mendokumentasikan modul dan rancangan awal. Fitur LKPD digital telah dihapus dari aplikasi pada rilis 2.0.0; bagian LKPD di sini dipertahankan sebagai arsip sumber pembelajaran.

- `MODUL_AJAR.md`: konversi teks PDF 12 halaman dengan pemisah halaman.
- `ARCHITECTURE.md`, `CONTEXT.md`, `PRD.md`, `DESIGN.md`, `SPEC.md`, `WORKFLOW.md`: dokumentasi produk dan teknis.
- `OPENCODE_PROMPT.md`: master prompt implementasi.

## Keputusan arsitektur final

Aplikasi menggunakan 100% Local Database: IndexedDB melalui Dexie.js. Tidak ada backend/cloud database, autentikasi online, atau sinkronisasi antarperangkat. Frontend di-host melalui GitHub Pages. Backup dan pemulihan data dilakukan secara manual melalui ekspor/impor JSON.

Catatan: URL referensi dicantumkan dalam dokumentasi. Pada saat penyusunan awal, halaman URL tidak menyediakan teks yang dapat diekstrak. Gambar referensi UI digunakan untuk arah visual krem-hijau-emas.
