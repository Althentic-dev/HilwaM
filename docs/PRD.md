# Product Requirements Document (PRD)

## 1. Ringkasan Produk

**Petualangan Interaksi Sosial** adalah aplikasi pembelajaran IPAS kelas IV tentang perbedaan kehidupan masyarakat desa dan kota. Produk mengubah modul ajar menjadi materi digital, aktivitas interaktif, LKPD, asesmen, dan ringkasan hasil belajar.

## 2. Masalah yang Diselesaikan

Modul PDF memuat materi dan aktivitas yang dapat dipelajari secara digital. Aplikasi harus membantu siswa memahami konsep melalui visual, aktivitas klasifikasi, studi kasus, diagram alur, dan evaluasi yang terstruktur.

## 3. Sasaran

- Siswa kelas IV SD (Fase B).
- Guru yang menggunakan modul pembelajaran.
- Pengguna yang ingin mempelajari materi tanpa login.

## 4. Tujuan dan Indikator Keberhasilan

| Tujuan | Indikator |
|---|---|
| Materi mudah dipelajari | Seluruh topik inti dapat dibuka dan dinavigasi |
| Aktivitas digital berfungsi | LKPD 1, LKPD 2, dan aktivitas pengayaan dapat dikerjakan |
| Evaluasi terukur | 10 PG dan 2 uraian dapat diselesaikan dan dinilai sesuai pedoman |
| Progres tidak hilang | Draft tersimpan lokal dan sinkronisasi ditangani dengan status yang jelas |
| Responsif | Tidak ada overflow horizontal pada viewport desktop, tablet, dan mobile |
| Aksesibel | Navigasi keyboard, label kontrol, kontras memadai, dan fokus terlihat |
| Deployable | Build berhasil dan dapat dipublikasikan pada GitHub Pages |

## 5. Ruang Lingkup MVP

### Wajib
1. Landing page dan pengenalan topik.
2. Dashboard pembelajaran dan indikator progres.
3. Materi karakteristik masyarakat desa dan kota.
4. Perbandingan desa-kota berdasarkan lima aspek.
5. Materi interdependensi desa-kota.
6. Aktivitas belajar berbasis Discovery Learning.
7. LKPD 1: klasifikasi karakteristik, klasifikasi pekerjaan, dan dua pertanyaan analisis.
8. LKPD 2: studi kasus, pemetaan barang/jasa, dan kesimpulan interdependensi.
9. LKPD 3: aktivitas pengayaan menggambar/menyusun miniatur desa-kota.
10. Evaluasi sumatif 10 pilihan ganda dan 2 uraian.
11. Penilaian sesuai pedoman sumber.
12. Hasil evaluasi, umpan balik, refleksi, dan glosarium.
13. Penyimpanan lokal/offline dasar.
14. PWA installable.
15. Layout desktop, tablet, dan mobile.

### Fase lanjutan
- Login dan dashboard guru.
- Manajemen kelas dan daftar siswa.
- Penyimpanan progres lintas perangkat.
- Ekspor hasil belajar.
- Upload hasil gambar LKPD 3.
- Pengelolaan konten oleh guru.

Fitur lanjutan tidak boleh menghambat MVP yang tetap bisa digunakan tanpa akun.

## 6. Struktur Informasi dan Halaman

| Route/halaman | Isi |
|---|---|
| `/` | Landing, judul, tujuan, tombol mulai |
| `/belajar` | Dashboard dan peta perjalanan belajar |
| `/materi/pengantar` | Pengertian masyarakat desa dan kota |
| `/materi/perbandingan` | Lima aspek perbandingan |
| `/materi/interdependensi` | Aliran barang dan jasa dua arah |
| `/aktivitas/pertemuan-1` | Stimulasi, klasifikasi, diskusi, verifikasi |
| `/aktivitas/pertemuan-2` | Video/ilustrasi distribusi, studi kasus, gallery walk |
| `/lkpd/1` | Identifikasi ciri dan pekerjaan |
| `/lkpd/2` | Ketergantungan desa-kota |
| `/lkpd/3` | Pengayaan ilustrasi |
| `/evaluasi` | Tes sumatif |
| `/hasil` | Skor, rincian, umpan balik |
| `/refleksi` | Refleksi siswa |
| `/glosarium` | Istilah penting |
| `/guru` | Dashboard guru (fase lanjutan) |

## 7. Persyaratan Fungsional

### FR-01 Navigasi
Pengguna dapat berpindah antarhalaman melalui navigasi yang konsisten. Tampilkan posisi/breadcrumb atau indikator langkah pada aktivitas berurutan.

### FR-02 Materi
Materi disajikan dalam bahasa Indonesia sesuai sumber. Gunakan kartu perbandingan, ilustrasi, tabel responsif, dan visual aliran desa-kota.

### FR-03 Aktivitas
Aktivitas mengikuti urutan Discovery Learning: stimulasi, problem statement, data collection, data processing, verification, generalization.

### FR-04 LKPD
Setiap LKPD memiliki instruksi, input jawaban, validasi, simpan draft, dan status selesai. LKPD tidak boleh menghilangkan pertanyaan asli.

### FR-05 Evaluasi
Sajikan 10 soal pilihan ganda dan 2 uraian. Pilihan ganda dapat dinilai otomatis. Uraian dinilai sesuai rubrik/pedoman sumber; jika penilaian otomatis tidak dapat dilakukan dengan andal, tampilkan sebagai penilaian guru/manual.

### FR-06 Hasil
Tampilkan skor maksimal 100, rincian skor pilihan ganda dan uraian, serta umpan balik. Rumus sumber: pilihan ganda maksimal 80 (10 × 8) dan uraian maksimal 20.

### FR-07 Progres
Tampilkan status belum dimulai, sedang dikerjakan, dan selesai. Progres lokal tetap tersedia tanpa login.

### FR-08 PWA
Aplikasi dapat dipasang dan menyediakan materi inti yang telah dicache. Tampilkan indikator offline.

### FR-10 Responsif dan aksesibel
Semua fungsi harus usable dengan mouse, touch, dan keyboard. Ukuran target sentuh minimal 44 × 44 CSS px.

## 8. Persyaratan Nonfungsional

- Performa: halaman inti cepat dimuat; gambar dioptimalkan dan lazy-loaded.
- Keandalan: error state, empty state, loading state, dan retry tersedia.
- Keamanan: tidak ada secret di frontend; RLS untuk data backend.
- Privasi: minimalkan data anak; jangan meminta data sensitif yang tidak relevan.
- Maintainability: TypeScript strict, komponen reusable, data materi terpisah dari UI.
- SEO: metadata dasar, judul halaman, deskripsi, dan Open Graph.
- Browser: versi modern Chrome, Edge, Firefox, Safari.
- Offline: materi dan draft dapat diakses; sinkronisasi dilakukan ketika online.

## 9. Asesmen dan Penilaian

- Diagnostik: tanya jawab awal tentang suasana desa dan kota.
- Formatif: observasi diskusi, presentasi/gallery walk, LKPD 1 dan LKPD 2.
- Sumatif: 10 pilihan ganda dan 2 uraian.
- Pengayaan: LKPD 3.
- Remedial: bimbingan menggunakan flashcards konkret.

Skor PG: 10 × 8 = 80. Uraian: maksimal 20. Nilai akhir maksimal 100. Untuk soal uraian pertama, tiga perbedaan tepat masing-masing bernilai 3,33 (sesuai sumber). Uraian kedua: penjelasan logis 5 poin dan contoh tepat 5 poin.

## 10. Di Luar Ruang Lingkup

- Social media/chat publik.
- Pembayaran atau fitur finansial.
- Ranking kompetitif antarsiswa.
- Pengumpulan lokasi siswa.
- Penggunaan AI untuk menentukan nilai tanpa verifikasi guru.
- Perubahan kurikulum atau penambahan materi yang tidak ada di sumber tanpa persetujuan.

## 11. Acceptance Criteria

1. Semua konten modul dapat ditemukan dalam aplikasi.
2. Seluruh soal, opsi, kunci, dan rubrik cocok dengan sumber PDF.
3. LKPD menyimpan input dan dapat dilanjutkan.
4. Evaluasi menghitung skor maksimal 100 dengan pembobotan yang benar.
5. Uraian tidak diberi nilai otomatis yang tidak transparan.
6. Tampilan berfungsi pada lebar 360 px, 768 px, 1024 px, dan 1440 px.
7. PWA dapat di-install dan materi inti dapat dibuka offline setelah cache awal.
8. `npm run lint`, `npm run typecheck`, `npm run test`, dan `npm run build` lulus.
9. Deploy GitHub Pages dapat dibuka pada URL repository.
