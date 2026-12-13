# Architecture — Petualangan Interaksi Sosial

## 1. Tujuan Arsitektur

Membangun aplikasi pembelajaran interaktif IPAS kelas IV bertema **Mengenal Perbedaan Kehidupan Masyarakat Desa dan Kota**. Aplikasi harus dapat dipublikasikan melalui GitHub Pages, mendukung desktop, tablet, dan PWA mobile, serta menyediakan pengalaman belajar, LKPD digital, evaluasi, dan progres belajar.

## 2. Keputusan Arsitektur Utama

**Model deployment:** frontend statis pada GitHub Pages, backend-as-a-service pada Supabase.

GitHub Pages hanya menyajikan aset statis. GitHub Pages tidak menjalankan server Node.js/PHP/Python, tidak menyediakan database, dan tidak menjalankan API backend sendiri. Karena itu, seluruh operasi dinamis dan penyimpanan lintas perangkat harus menggunakan layanan backend eksternal.

### Stack yang direkomendasikan

| Lapisan | Teknologi | Tanggung jawab |
|---|---|---|
| Framework frontend | React + TypeScript | UI dan interaksi aplikasi |
| Build | Vite | Bundling dan static build |
| Styling | Tailwind CSS + CSS variables | Utility styling dan design tokens |
| Routing | React Router dengan HashRouter | Navigasi aman pada GitHub Pages |
| UI primitives | Radix UI (headless) | Aksesibilitas dialog, dropdown, popover, tabs |
| Icons | Lucide React | Ikon konsisten, dibundel saat build |
| Form validation | Zod + React Hook Form | Validasi input dan form |
| Local database | IndexedDB melalui Dexie.js | Penyimpanan data terstruktur di browser |
| Simple preferences | localStorage | Preferensi ringan, bukan data utama |
| PWA | vite-plugin-pwa + Workbox | Manifest, service worker, cache aset |
| Testing | Vitest, React Testing Library, Playwright | Unit, komponen, dan end-to-end |
| CI/CD | GitHub Actions | Test, build, dan deploy GitHub Pages |

Gunakan versi stabil yang kompatibel pada saat implementasi dan kunci versi melalui lockfile.

**Keputusan arsitektur final: 100% Local Database.** Tidak ada Supabase, Firebase, API backend, server database, autentikasi cloud, atau sinkronisasi cloud. Aplikasi berjalan sebagai static site di GitHub Pages. Data pengguna disimpan di browser/perangkat masing-masing melalui IndexedDB (Dexie.js).

## 3. Diagram Sistem

```mermaid
flowchart TD
    U["Siswa / Guru pada perangkat yang sama"] --> B["Browser Desktop / Tablet / PWA"]
    B --> FE["React + TypeScript + Vite"]
    FE --> ROUTER["HashRouter"]
    FE --> DB["Dexie.js"]
    DB --> IDB[("IndexedDB lokal")]
    FE --> PREF["localStorage untuk preferensi"]
    FE --> SW["Service Worker / Workbox"]
    SW --> CACHE["Cache API: app shell dan materi"]
    SRC["Git Repository"] --> CI["GitHub Actions"]
    CI --> TEST["Lint + Typecheck + Test + Build"]
    TEST --> GH["GitHub Pages"]
    GH --> FE
```

## 4. Batas Tanggung Jawab

### Frontend (GitHub Pages)
- Menampilkan seluruh halaman dan konten pembelajaran.
- Menyediakan navigasi, komponen UI, aktivitas belajar, LKPD, evaluasi, hasil, dan dashboard lokal.
- Membaca/menulis data terstruktur melalui Dexie.js ke IndexedDB.
- Menyimpan preferensi ringan di localStorage.
- Menyediakan materi inti secara offline setelah cache awal.
- Tidak mengirim data siswa ke server atau layanan analitik pihak ketiga.

### Local data layer
- IndexedDB adalah satu-satunya database aplikasi.
- Dexie.js menjadi lapisan akses database, skema, migrasi versi, query, dan transaksi.
- Semua data bersifat lokal pada origin/browser/perangkat tempat data dibuat.
- Tidak ada akun online, role server, multi-device sync, atau dashboard guru terpusat.
- Bila dibutuhkan penggunaan guru dan siswa pada perangkat yang sama, profil lokal dapat membedakan mode penggunaan tanpa mengklaim sebagai autentikasi aman.

### GitHub Actions
- Menjalankan lint, typecheck, unit test, dan build.
- Deploy folder hasil build ke GitHub Pages setelah workflow berhasil.
- Tidak mengelola data pengguna atau secret database.

## 4. Batas Tanggung Jawab

### Frontend (GitHub Pages)
- Menampilkan seluruh halaman dan konten pembelajaran.
- Menyediakan navigasi, komponen UI, permainan/aktivitas belajar, LKPD, evaluasi, hasil, dan dashboard.
- Menyimpan draft jawaban dan progres sementara secara lokal ketika offline.
- Mengirim dan mengambil data melalui Supabase SDK.
- Tidak menyimpan secret key backend di bundle frontend.

### Backend (Supabase)
- Autentikasi akun dan pengelolaan sesi.
- Penyimpanan profil, kelas, progres, jawaban LKPD, hasil evaluasi, dan data guru.
- Row Level Security (RLS) untuk membatasi akses berdasarkan pengguna dan peran.
- Storage untuk aset pembelajaran yang diunggah.
- Edge Functions hanya untuk proses yang memerlukan validasi server atau secret.

### GitHub Actions
- Menjalankan lint, typecheck, unit test, dan build.
- Deploy folder hasil build ke GitHub Pages setelah workflow berhasil.
- Menyediakan environment variables publik yang diperlukan saat build; tidak memasukkan service-role key.

## 5. Struktur Direktori yang Disarankan

```text
petualangan-interaksi-sosial/
├── public/
│   ├── icons/
│   ├── images/
│   ├── favicon.svg
│   └── manifest.webmanifest
├── src/
│   ├── app/
│   │   ├── router.tsx
│   │   ├── providers.tsx
│   │   └── layouts/
│   ├── components/
│   │   ├── ui/
│   │   ├── navigation/
│   │   ├── learning/
│   │   ├── worksheets/
│   │   └── assessment/
│   ├── features/
│   │   ├── lessons/
│   │   ├── village-city/
│   │   ├── interdependence/
│   │   ├── worksheets/
│   │   ├── assessment/
│   │   ├── progress/
│   │   └── teacher/
│   ├── content/
│   │   ├── lessons.ts
│   │   ├── worksheets.ts
│   │   ├── assessment.ts
│   │   └── glossary.ts
│   ├── hooks/
│   ├── lib/
│   │   ├── supabase.ts
│   │   ├── storage.ts
│   │   └── validation.ts
│   ├── services/
│   ├── styles/
│   │   ├── tokens.css
│   │   └── globals.css
│   ├── types/
│   └── main.tsx
├── supabase/
│   ├── migrations/
│   ├── seed.sql
│   └── functions/
├── tests/
├── docs/
├── .github/workflows/
│   └── deploy.yml
├── ARCHITECTURE.md
├── CONTEXT.md
├── PRD.md
├── DESIGN.md
├── SPEC.md
├── WORKFLOW.md
├── MODUL_AJAR.md
├── OPENCODE_PROMPT.md
├── package.json
├── vite.config.ts
└── README.md
```

## 6. GitHub Pages Routing

- Konfigurasikan `base` Vite sesuai nama repository GitHub Pages.
- Gunakan `HashRouter` untuk menghindari 404 pada deep link di static hosting, atau siapkan fallback `404.html` bila memakai BrowserRouter.
- Semua asset path harus kompatibel dengan subpath repository.
- Deploy hanya hasil build yang telah lulus pemeriksaan.

## 7. Strategi Data dan Offline

- Materi inti, soal, pilihan jawaban, kunci, rubrik, dan glosarium disimpan sebagai data statis TypeScript/JSON agar tersedia offline dan tidak perlu ditulis ke database.
- Data operasional pengguna (profil lokal, progres, draft LKPD, jawaban evaluasi, hasil, refleksi) disimpan di IndexedDB melalui Dexie.js.
- Gunakan Dexie schema versioning dan migration untuk perubahan struktur database.
- Draft disimpan otomatis setelah perubahan dengan debounce yang aman.
- Cache API/Workbox hanya untuk app shell, materi publik, font, dan ilustrasi; jangan menganggap Cache API sebagai database.
- Tampilkan status bahwa data tersimpan pada perangkat ini.
- Sediakan fitur ekspor dan impor cadangan JSON untuk memindahkan/memulihkan data secara manual. Validasi versi, ukuran, dan bentuk data sebelum impor.
- Berikan peringatan bahwa menghapus data situs/browser, berpindah browser, atau berpindah perangkat dapat membuat data lokal tidak tersedia.
- Tidak ada sinkronisasi otomatis atau backup cloud.

## 8. Keamanan dan Privasi

- Jangan mengumpulkan data pribadi anak yang tidak diperlukan.
- Hindari meminta nama lengkap; gunakan nama panggilan/alias dan kelas opsional bila sesuai kebutuhan.
- Jangan menyebut profil lokal sebagai akun aman atau autentikasi.
- Data IndexedDB dapat diakses oleh pengguna/perangkat yang memakai profil browser yang sama; jangan menyimpan rahasia.
- Jangan mengirim data ke analytics, API, atau server pihak ketiga.
- Validasi file ekspor/impor dan batasi ukuran impor.
- Jelaskan batasan privasi perangkat bersama dan sediakan fungsi hapus seluruh data lokal dengan konfirmasi.

## 8. Keamanan

- Gunakan Supabase anon/publishable key pada frontend sesuai dokumentasi resmi.
- Jangan pernah memasukkan `service_role` key, password database, atau secret ke client bundle.
- Aktifkan RLS pada seluruh tabel yang berisi data pengguna.
- Validasi input di frontend dan ulangi validasi penting di backend.
- Batasi akses guru/siswa melalui role dan relasi kelas.
- Jangan menyimpan data pribadi anak yang tidak diperlukan.
- Sediakan kebijakan retensi dan penghapusan data.

## 9. Catatan Integrasi Referensi

URL referensi yang diberikan: https://escaperest.github.io/petualangan-interaksi-sosial/

Halaman referensi tidak menyediakan konten tekstual yang dapat diekstrak melalui pembacaan halaman pada saat penyusunan dokumen. Karena itu, jangan mengklaim struktur halaman atau fitur spesifik yang belum diverifikasi. Gunakan URL tersebut sebagai referensi visual/interaksi yang harus diperiksa langsung oleh OpenCode melalui browser jika tersedia.

Gambar referensi UI yang dilampirkan menunjukkan bahasa visual aplikasi mobile Finora: latar krem hangat, panel hijau gelap, aksen kuning keemasan, kartu membulat, tipografi bersih, dan navigasi mobile. Adaptasikan karakter visual tersebut ke konteks edukasi; jangan menyalin konten finansial atau label produk Finora.
