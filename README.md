# Petualangan Interaksi Sosial

Aplikasi web pembelajaran IPAS kelas IV SD (Fase B) tentang **Mengenal Perbedaan Kehidupan Masyarakat Desa dan Kota**. Aplikasi mengubah modul ajar menjadi materi digital, aktivitas Discovery Learning, LKPD, evaluasi sumatif, refleksi, glosarium, dan progres belajar yang tersimpan di perangkat.

Disusun dari Modul Ajar IPAS Kurikulum Merdeka oleh **Hilwa Salsabila** (NPM 248620610071) — Program Studi PGSD.

## Fitur

- Landing page, peta perjalanan belajar, dan indikator progres.
- Materi pengantar, perbandingan desa-kota pada 5 aspek, dan interdependensi dua arah.
- Aktivitas Discovery Learning untuk Pertemuan 1 dan 2.
- **LKPD 1**: klasifikasi 5 ciri lingkungan + 5 pekerjaan + 2 pertanyaan analisis.
- **LKPD 2**: studi kasus Kota Permata/Desa Hijau, pencocokan, dan kesimpulan rumpang.
- **LKPD 3 (pengayaan)**: kanvas gambar desa-kota + label, alur perdagangan, dan alternatif deskripsi teks.
- Evaluasi sumatif **10 pilihan ganda + 2 uraian**, autosave, konfirmasi kirim.
- Penilaian PG otomatis (8 poin/soal) dan uraian dinilai guru secara manual.
- Hasil dengan rincian skor, kunci, dan pembahasan bertanda “tambahan”.
- Refleksi siswa dan guru, glosarium 8 istilah, daftar pustaka.
- **Mode Guru lokal**: meninjau LKPD, menilai uraian, rubrik karya, memberi umpan balik.
- **Media Digital**: roda putar interaksi, detektif interaksi, cocokkan pasangan, kuis tantangan, koleksi bintang, sertifikat, dan sound toggle.
- PWA installable + offline setelah cache awal.
- Tidak ada akun, backend, analytics, atau sinkronisasi cloud.

## Stack dan keputusan arsitektur

| Lapisan | Teknologi |
|---|---|
| UI | React 19 + TypeScript strict |
| Build | Vite |
| Styling | Tailwind CSS 4 + CSS variables design tokens |
| Routing | React Router `HashRouter` |
| Primitives | Radix UI (visual dikustomisasi penuh) |
| Ikon | Lucide React melalui wrapper `AppIcon` |
| Form | React Hook Form + Zod |
| Database | **IndexedDB melalui Dexie.js** (satu-satunya database) |
| PWA | vite-plugin-pwa + Workbox |
| Test | Vitest, Testing Library, Playwright |

**100% local database.** Tidak ada Supabase/Firebase/Appwrite, server API, autentikasi cloud, atau dashboard guru terpusat. Data terikat pada origin + profil browser perangkat. GitHub Pages hanya menyajikan aset statis.

## Struktur direktori

```text
.
├── .github/workflows/        # ci.yml, deploy.yml
├── docs/                    # modul & dokumentasi sumber
├── public/                  # favicon + ikon PWA
├── scripts/                 # generator ikon
├── src/
│   ├── app/                 # router, providers, layout shell
│   ├── components/
│   │   ├── ui/              # komponen kustom (button, dialog, select, dll.)
│   │   ├── navigation/      # sidebar, topbar, bottom nav
│   │   ├── learning/        # ilustrasi, diagram, langkah Discovery
│   │   └── worksheets/      # section, kanvas, layout LKPD
│   ├── content/             # materi statis dari MODUL_AJAR.md
│   ├── db/                  # Dexie database, repository, backup JSON
│   ├── features/            # halaman per domain
│   ├── hooks/               # autosave, profil, progres, storage
│   ├── lib/                 # scoring, tanggal, id, utils
│   ├── styles/              # tokens.css, globals.css
│   └── types/
├── tests/                   # unit, components, db, e2e
├── index.html
├── vite.config.ts
└── README.md
```

## Menjalankan lokal

Prasyarat: **Node.js 22+** dan npm.

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (biasanya `http://localhost:5173/`). Pada mode development, base path adalah `/`. Build produksi memakai base `/HilwaM/` agar cocok dengan GitHub Pages.

Tidak ada environment variable yang diperlukan.

### Script

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Typecheck + build produksi ke `dist/` |
| `npm run preview` | Pratinjau build produksi |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript strict |
| `npm run test` | Unit, komponen, dan database (Vitest) |
| `npm run test:e2e` | Playwright (build + preview otomatis) |
| `npm run icons` | Regenerasi ikon PWA dari SVG |

## Penyimpanan data

Seluruh data belajar disimpan di **IndexedDB** melalui Dexie (`petualangan-interaksi-sosial`):

- `localProfiles` — profil lokal (nama panggilan, kelas opsional)
- `learningProgress` — status dan persentase per bagian
- `worksheetSubmissions` — jawaban LKPD, status, nilai guru
- `assessmentAttempts` — jawaban evaluasi, skor, penilaian uraian
- `reflections` — refleksi siswa/guru
- `appSettings` — profil aktif dan pengaturan ringan
- `gameProgress` — bintang, skor terbaik, dan jumlah main Media Digital (schema v3)

Schema memiliki versi 1 → 2 (menambah index dan menormalkan record lama) serta diuji migrasinya. Tidak ada materi statis/kunci jawaban yang disimpan sebagai data pengguna.

**Batasan penting:** menghapus data situs/browser, memakai mode privat, berganti browser, atau berganti perangkat dapat menghilangkan data. Browser juga dapat menerapkan kuota/eviksi. Tidak ada backup otomatis.

## Backup dan restore

1. Buka **Pengaturan** (`#/pengaturan`).
2. Tekan **Ekspor cadangan** untuk mengunduh satu file JSON berversi.
3. Simpan file tersebut sendiri di tempat aman.
4. Untuk memulihkan, pilih **Pilih file impor**, lalu pilih **Gabung (merge)** atau **Ganti total (replace)**.
5. Konfirmasi dialog. File divalidasi (aplikasi, versi skema, bentuk record, batas 5 MB) sebelum diimpor.

Impor tidak mengeksekusi konten apa pun: semua teks diperlakukan sebagai data dan dirender sebagai teks. Merge mempertahankan record dengan timestamp lebih baru; replace menghapus data lama setelah konfirmasi.

## PWA dan offline

- `vite-plugin-pwa` menghasilkan manifest, service worker Workbox, dan fallback navigasi.
- App shell, JavaScript/CSS, font lokal (Nunito Sans), dan ikon di-precache saat kunjungan pertama.
- Data pembelajaran tetap di IndexedDB; service worker hanya cache aset.
- Indikator “Mode offline” muncul saat koneksi terputus.
- Pasang melalui menu browser (“Instal aplikasi” / “Tambahkan ke layar utama”).

## Deploy GitHub Pages

Repository: `https://github.com/Althentic-dev/HilwaM`

1. Push ke branch `main` (workflow `deploy.yml` berjalan otomatis).
2. Di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Tunggu workflow `Deploy to GitHub Pages` selesai.
4. Aplikasi tersedia di `https://althentic-dev.github.io/HilwaM/`.

Vite `base` diset `/HilwaM/` hanya pada build produksi, dan routing memakai `HashRouter` sehingga deep link aman di static hosting. Workflow deploy menjalankan lint, typecheck, test, dan build sebelum mengunggah `dist/`.

## Pengujian

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

- **Unit**: perhitungan skor (batas 0/80/100, pembulatan uraian), integritas konten (10 PG, kunci, 5+5 LKPD, 8 glosarium), validasi backup.
- **Database**: repository Dexie, round-trip export/import, merge vs replace, penolakan file invalid, migrasi v1→v2 dengan data lama.
- **Komponen**: `RegionChoice`, `ClassifyCards`, `SaveStatus`, dan dialog (Escape/focus).
- **E2E**: alur landing → belajar, materi, LKPD autosave setelah reload, validasi LKPD, evaluasi → hasil → penilaian guru → 100, dan offline setelah cache.

## Aturan penilaian

- PG: 10 × 8 = **80**.
- Uraian 1: tiap perbedaan tepat (fisik, pekerjaan, sosial) = `10/3` ≈ 3,33; maksimal **10**.
- Uraian 2: penjelasan logis (0–5) + contoh tepat (0–5); maksimal **10**.
- Total: PG + uraian, maksimal **100**.
- Skor uraian disimpan dengan maksimal 2 desimal; total akhir dibulatkan half-up ke integer dan dibatasi 100. Nilai mentah tetap terlihat pada rincian.
- Tidak ada penilaian AI otomatis. Uraian dinilai guru manual pada perangkat yang sama.

## Konten dan konflik dokumen

`MODUL_AJAR.md` adalah sumber kebenaran konten. Seluruh soal, opsi, kunci, rubrik, dan glosarium disalin ke modul TypeScript statis. Beberapa catatan:

- `ARCHITECTURE.md`, `SPEC.md`, dan `WORKFLOW.md` masih memiliki sisa bagian Supabase. Sesuai keputusan final dan master prompt, implementasi ini **tidak memakai Supabase**.
- Kunci LKPD 2 mengikuti modul: `1-b, 2-a, 3-c` (teks opsi dipertahankan).
- Pembahasan PG yang tidak ada di modul diberi label **“Pembahasan tambahan”**.
- Uraian 1 3 × 3,33 = 9,99; aplikasi memakai rumus `10/3` per perbedaan dengan cap 10 agar maksimum tetap 10.

## Batasan dan pekerjaan belum selesai

- Tidak ada sinkronisasi antarperangkat, akun online, atau dashboard guru terpusat (memang di luar arsitektur).
- Data dapat hilang jika data situs dihapus; backup manual adalah satu-satunya cara pemulihan.
- LKPD 3 menyimpan gambar sebagai data URL di IndexedDB (bukan upload cloud); ukuran besar dapat memengaruhi kuota.
- Penilaian uraian bergantung pada guru yang membuka perangkat yang sama.
- Fitur fase lanjutan (manajemen kelas, ekspor nilai, upload karya ke storage) tidak termasuk MVP.
