# Contributing: Petualangan Interaksi Sosial

Terima kasih sudah ingin membantu! Proyek ini adalah aplikasi pembelajaran IPAS kelas IV yang menyimpan seluruh data siswa secara lokal di browser.

## Sebelum mulai

1. Baca `README.md` dan `AGENTS.md`.
2. Untuk perubahan materi/soal, baca `docs/MODUL_AJAR.md` karena ini sumber kebenaran konten.
3. Cek issue yang sudah ada agar tidak bekerja ganda.

## Setup

```bash
npm install
npm run dev
```

Prasyarat: Node.js 22+ dan npm.

## Jenis kontribusi

- **Bug UI/UX, aksesibilitas, atau responsif.**
- **Perbaikan materi/soal** yang menyimpang dari modul sumber.
- **Peningkatan pengujian**, dokumentasi, atau performa PWA.
- **Fitur baru** yang tidak menambah backend/cloud.

## Aturan penting

- Aplikasi ini **100% local-first**. Jangan menambahkan Supabase, Firebase, backend, sinkronisasi cloud, atau analytics. Sisa bagian Supabase pada dokumen lama bukan instruksi aktif.
- Jangan menghapus atau mengubah soal, opsi, kunci, rubrik, atau instruksi dari modul tanpa persetujuan pemelihara.
- Jangan menyimpan materi statis atau kunci jawaban sebagai data pengguna di IndexedDB.
- Data siswa harus minimal dan tidak boleh dikirim keluar perangkat.
- Gunakan design token, komponen UI yang ada, dan `AppIcon`. Jangan memakai emoji sebagai ikon UI.
- Semua target sentuh minimal 44 px dan harus dapat dioperasikan dengan keyboard.

## Pemeriksaan wajib

Sebelum membuka pull request:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e   # perlu npx playwright install chromium sekali
npm run build
```

Untuk satu tes saja:

```bash
npx vitest run tests/unit/scoring.test.ts
npx playwright test tests/e2e/offline.spec.ts
```

## Alur pull request

1. Buat issue yang menjelaskan masalah atau usulan.
2. Buat branch dari `main`.
3. Commit per batch logis (bukan per file), dengan subjek imperatif, misalnya `fix(evaluasi): keep submitted status after autosave`.
4. Setiap commit diakhiri baris kosong lalu:

   ```text
   Co-authored-by: OpenCode <noreply@opencode.ai>
   ```

5. Push branch dan buka PR ke `main`. Jelaskan perubahan yang terlihat pengguna, pilihan implementasi, issue terkait, langkah pengujian, dan screenshot untuk perubahan UI.
6. PR ditinjau, lalu di-merge oleh pemelihara.
7. Tag rilis dibuat setiap 5 PR yang berhasil di-merge.

## Perubahan database atau backup

Jika mengubah record Dexie:

- Naikkan versi schema di `src/db/database.ts` dan tambahkan migrasi.
- Perbarui tes `tests/db/migration.test.ts`.
- Perbarui schema Zod di `src/db/backup.ts`, bump `BACKUP_SCHEMA_VERSION` bila tidak kompatibel, dan uji round-trip export/import.

## Gaya kode

- TypeScript strict; hindari `any` dan non-null assertion tanpa alasan.
- Komponen kecil dan reusable; akses data hanya melalui `src/db/repositories/*`.
- Teks UI berbahasa Indonesia yang ramah anak kelas IV, tetapi tetap jelas untuk guru.
- Jalankan `npm run lint` sebelum commit.

## Lisensi kontribusi

Proyek ini "All Rights Reserved". Dengan mengirim kontribusi, kamu menyetujui bahwa kontribusimu dapat digunakan dan didistribusikan oleh pemelihara dalam proyek ini. Kamu tetap memegang hak atas karyamu sendiri.
