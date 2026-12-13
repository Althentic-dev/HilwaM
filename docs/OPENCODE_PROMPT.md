# Master Prompt OpenCode — Build Petualangan Interaksi Sosial

Anda bertindak sebagai senior full-stack frontend engineer, software architect, product designer, UI/UX engineer, local-data engineer, dan QA engineer. Bangun aplikasi web pembelajaran **Petualangan Interaksi Sosial** secara lengkap berdasarkan seluruh dokumentasi di repository ini.

## WAJIB DIBACA SEBELUM CODING

Baca dan pahami seluruh file:
- `ARCHITECTURE.md`
- `CONTEXT.md`
- `PRD.md`
- `DESIGN.md`
- `SPEC.md`
- `WORKFLOW.md`
- `MODUL_AJAR.md`

Jangan mulai implementasi sebelum memahami seluruh dokumen. `MODUL_AJAR.md` adalah sumber kebenaran konten pembelajaran. Jika ada perbedaan, pertahankan isi modul dan catat konflik secara eksplisit; jangan mengarang koreksi.

## KEPUTUSAN ARSITEKTUR FINAL — WAJIB DIIKUTI

Aplikasi menggunakan **100% Local Database**:
- Database: IndexedDB.
- Wrapper: Dexie.js.
- Tidak menggunakan Supabase, Firebase, Appwrite, backend server, API database, cloud storage, atau autentikasi cloud.
- Tidak ada sinkronisasi antarperangkat.
- Tidak ada dashboard guru terpusat.
- Setiap data siswa hanya tersimpan pada browser/perangkat tempat data dibuat.
- GitHub Pages hanya digunakan untuk hosting static frontend.
- Sediakan ekspor/impor backup JSON manual agar pengguna dapat memindahkan data secara sadar.

Jangan menambahkan backend/cloud service atas inisiatif sendiri. Jika ada kebutuhan yang tidak dapat dipenuhi dengan penyimpanan lokal, jelaskan batasannya dan jangan diam-diam mengubah arsitektur.

## TECH STACK

Gunakan:
- React + TypeScript strict.
- Vite.
- Tailwind CSS dengan CSS variables design tokens.
- React Router dengan HashRouter agar deep link kompatibel dengan GitHub Pages.
- Radix UI primitives untuk aksesibilitas, dengan visual sepenuhnya dikustomisasi.
- Lucide React untuk ikon melalui wrapper `AppIcon`.
- React Hook Form + Zod.
- Dexie.js + IndexedDB sebagai satu-satunya database aplikasi.
- localStorage hanya untuk preferensi ringan, bukan data pembelajaran utama.
- vite-plugin-pwa + Workbox.
- Vitest + React Testing Library + Playwright.
- GitHub Actions untuk CI dan deploy GitHub Pages.

Gunakan versi stabil yang kompatibel dan kunci dependency melalui lockfile.

## DESIGN DIRECTION

Ikuti `DESIGN.md` secara ketat. Gunakan referensi visual:
- Warm cream background.
- Deep forest green primary surfaces.
- Warm golden yellow accent.
- Rounded cards, subtle shadows, generous spacing.
- Clean typography.
- Mobile-first composition.

Adaptasikan ke aplikasi edukasi anak kelas IV. Jangan menyalin konten atau simbol finansial dari gambar referensi.

Seluruh dropdown, select, modal, dialog, drawer, tooltip, popover, tabs, accordion, toast, buttons, cards, navigation, form fields, badges, progress indicators, question cards, dan komponen lain wajib memiliki desain kustom yang konsisten. Jangan membiarkan komponen tampil dengan style default browser/library.

Gunakan Lucide React dari dependency package, bukan emoji untuk ikon UI. Buat wrapper `AppIcon` untuk konsistensi ukuran, stroke, dan aksesibilitas. Jangan memuat ikon melalui CDN runtime; bundel dependency saat build agar aplikasi lebih andal offline.

## KONTEN DAN FITUR

Implementasikan seluruh konten dari `MODUL_AJAR.md`, termasuk:
1. Capaian pembelajaran, kompetensi awal, Profil Pelajar Pancasila.
2. Tujuan pembelajaran.
3. Pemahaman bermakna dan pertanyaan pemantik.
4. Skenario pembelajaran pertemuan 1 dan 2.
5. Materi perbandingan desa dan kota pada lima aspek.
6. Interdependensi desa-kota dua arah.
7. Sikap menghargai keragaman.
8. LKPD 1 lengkap dengan seluruh kegiatan dan pertanyaan.
9. LKPD 2 lengkap dengan studi kasus Kota Permata dan Desa Hijau, pencocokan, dan kesimpulan.
10. LKPD 3 sebagai aktivitas pengayaan menggambar/menyusun miniatur.
11. Evaluasi sumatif 10 pilihan ganda dan 2 uraian.
12. Kunci jawaban, pedoman skor, rubrik sikap, rubrik presentasi/gallery walk, dan rubrik karya sesuai isi PDF.
13. Refleksi siswa dan guru.
14. Glosarium dan daftar pustaka sesuai modul.

Jangan menghilangkan soal, opsi jawaban, kunci, rubrik, atau instruksi. Jangan menambah fakta pelajaran yang tidak didukung modul tanpa menandainya sebagai konten tambahan.

## DATABASE LOKAL

Implementasikan Dexie.js sebagai satu-satunya database:
- `localProfiles`
- `learningProgress`
- `worksheetSubmissions`
- `assessmentAttempts`
- `reflections`
- `appSettings`

Ikuti field dan index pada `SPEC.md`. Buat satu database class, schema versioning, migrations, repository/service layer, transaksi, dan error handling. Komponen React tidak boleh mengakses IndexedDB secara langsung.

Persyaratan:
- Autosave jawaban dan progres.
- Data tetap tersedia setelah reload pada browser/perangkat yang sama.
- Tampilkan status “Tersimpan di perangkat ini”.
- Tangani quota exceeded, blocked database, transaksi gagal, dan data corrupt.
- Sediakan ekspor data ke file JSON berversi.
- Sediakan impor JSON dengan validasi schema/version/size.
- Saat impor, pengguna harus memilih merge atau replace dan mengonfirmasi.
- Jangan mengeksekusi konten dari file impor.
- Jangan menyimpan data pribadi anak yang tidak diperlukan.
- Jelaskan bahwa menghapus data situs/browser dapat menghapus database lokal.
- Jangan menampilkan status “tersinkron” atau “backup cloud”.

Materi, soal, opsi, kunci jawaban, rubrik, dan glosarium disimpan sebagai konten statis yang dibundel bersama aplikasi. Jangan menyimpan materi statis sebagai data pengguna di IndexedDB kecuali ada alasan teknis yang terdokumentasi.

## BATASAN PENYIMPANAN

Data IndexedDB terikat pada origin dan profil browser. Data tidak otomatis tersedia pada perangkat atau browser lain. Browser dapat menghapus data situs dan menerapkan kuota/eviksi. Karena itu:
- Tampilkan keterangan penyimpanan lokal secara jelas.
- Sediakan backup ekspor/impor manual.
- Jangan menjanjikan backup otomatis.
- Jangan mengimplementasikan akun online atau akses lintas perangkat.
- Tidak perlu fitur guru untuk melihat hasil dari perangkat lain.

## UX DAN RESPONSIVE

Implementasikan:
- Desktop: sidebar/topbar dan konten terstruktur.
- Tablet: navigasi compact dan grid adaptif.
- Mobile/PWA: single column, bottom navigation, touch target minimal 44px, safe-area support.
- Tabel menjadi kartu pada layar kecil.
- Semua aktivitas drag/drop punya alternatif tap/keyboard.
- Loading, empty, error, offline, saved, dan success states.
- Autosave draft dan konfirmasi sebelum submit evaluasi.
- Fokus keyboard dan focus-visible state.
- Hormati `prefers-reduced-motion`.
- Tidak ada horizontal overflow.

## KALKULASI NILAI

Ikuti sumber:
- 10 pilihan ganda × 8 poin = maksimal 80.
- 2 uraian = maksimal 20.
- Total maksimal 100.
- Uraian 1: tiga perbedaan tepat, masing-masing sekitar 3,33 poin, maksimal 10.
- Uraian 2: penjelasan logis 5 poin dan contoh tepat 5 poin.

Penilaian uraian harus dapat diperiksa guru secara manual pada perangkat yang sama bila fitur peninjauan lokal disediakan. Jangan mengklaim penilaian AI otomatis akurat. Buat aturan pembulatan konsisten dan uji batas skor.

## PWA DAN GITHUB PAGES

- Konfigurasikan Vite `base` sesuai repository path.
- Gunakan HashRouter.
- Buat manifest, icons, service worker, dan offline fallback.
- Cache app shell, materi publik, font, dan ilustrasi.
- Jangan cache atau mengirim data privat ke server; data pembelajaran tetap di IndexedDB.
- Buat `.github/workflows/deploy.yml`.
- Dokumentasikan cara mengaktifkan GitHub Pages dari GitHub Actions.
- Jangan melakukan push/deploy ke akun pengguna tanpa izin eksplisit.

## PROSES KERJA

Kerjakan bertahap dan jangan berhenti pada mockup:
1. Audit repository dan dokumentasi.
2. Buat rencana implementasi dan daftar file.
3. Scaffold project dan konfigurasi tooling.
4. Bangun design tokens dan komponen UI.
5. Bangun layout, routing, dan halaman.
6. Implementasikan konten pembelajaran.
7. Implementasikan aktivitas dan LKPD.
8. Implementasikan evaluasi, scoring, dan hasil.
9. Implementasikan Dexie.js, schema versioning, migrations, dan repository layer.
10. Implementasikan ekspor/impor backup JSON.
11. Implementasikan PWA dan offline cache.
12. Tambahkan unit, component, database, dan E2E tests.
13. Jalankan lint, typecheck, test, dan production build.
14. Perbaiki seluruh error.
15. Uji responsive dan accessibility.
16. Siapkan workflow deploy dan README.

Setiap tahap harus menghasilkan kode nyata yang dapat dijalankan, bukan hanya deskripsi atau placeholder. Hindari TODO untuk fitur MVP.

## QA / ACCEPTANCE

Sebelum menyatakan selesai, pastikan:
- Semua route berfungsi.
- Semua konten sumber telah terintegrasi.
- LKPD dapat diisi, disimpan, dan dilanjutkan.
- Evaluasi berisi tepat 10 PG dan 2 uraian dengan opsi serta kunci sesuai PDF.
- Hasil menghitung skor dengan benar.
- Jawaban tidak hilang saat reload atau penggunaan offline.
- IndexedDB schema migrations berfungsi.
- Backup export/import lulus round-trip test.
- File impor invalid ditolak dengan pesan yang jelas.
- PWA dapat dipasang.
- Tampilan lulus ukuran 360px, 768px, 1024px, dan 1440px.
- Dropdown, modal, drawer, tooltip, form, dan navigasi berfungsi dengan keyboard/touch.
- Tidak ada horizontal overflow.
- Tidak ada request yang mengirim data siswa ke server/analytics.
- `lint`, `typecheck`, `test`, dan `build` lulus.
- GitHub Pages build menggunakan base path yang benar.
- Tidak ada backend/cloud dependency.

## OUTPUT AKHIR

Berikan laporan:
1. Ringkasan fitur yang selesai.
2. Struktur direktori.
3. Tech stack dan keputusan arsitektur.
4. Cara menjalankan lokal.
5. Cara backup dan restore data.
6. Cara deploy GitHub Pages.
7. Hasil lint/typecheck/test/build.
8. Batasan penyimpanan lokal dan pekerjaan yang belum selesai.

Mulai dengan memeriksa seluruh dokumentasi dan repository, lalu implementasikan aplikasi sampai dapat dijalankan dan di-build. Jangan hanya membuat prototype statis.
