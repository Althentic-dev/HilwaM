# Workflow — Petualangan Interaksi Sosial

## 1. Alur Pengguna Siswa

```mermaid
flowchart TD
    A["Buka aplikasi"] --> B["Landing page"]
    B --> C["Mulai belajar"]
    C --> D["Dashboard perjalanan belajar"]
    D --> E["Materi pengantar"]
    E --> F["Perbandingan desa dan kota"]
    F --> G["Aktivitas Pertemuan 1"]
    G --> H["LKPD 1"]
    H --> I["Materi interdependensi"]
    I --> J["Aktivitas Pertemuan 2"]
    J --> K["LKPD 2"]
    K --> L["Evaluasi sumatif"]
    L --> M["Hasil dan umpan balik"]
    M --> N["Refleksi"]
    N --> O["Selesai / Glosarium / Pengayaan"]
```

## 2. Alur Discovery Learning

### Pertemuan 1 — Karakteristik dan Mata Pencaharian Desa-Kota (70 menit)
1. Pendahuluan (10 menit): salam, doa, presensi, apersepsi foto desa-kota, tujuan, pembagian kelompok.
2. Stimulasi (5 menit): siswa mengamati kartu gambar fasilitas, suasana, dan pekerjaan.
3. Problem Statement (3 menit): mengapa pekerjaan desa banyak di sektor pertanian sedangkan kota banyak di kantor dan pabrik?
4. Data Collection (17 menit): kelompok mengelompokkan kartu ke “Masyarakat Desa” atau “Masyarakat Kota”.
5. Data Processing (12 menit): isi tabel analisis fisik dan pekerjaan pada LKPD 1.
6. Verification (10 menit): presentasi kelompok dan tanggapan.
7. Generalization (3 menit): simpulkan perbedaan alam dan pekerjaan.
8. Penutup (10 menit): rangkuman, tugas bertanya asal bahan makanan di rumah, doa.

### Pertemuan 2 — Interaksi Saling Ketergantungan (70 menit)
1. Pendahuluan (8 menit): review dan pembahasan tugas rumah.
2. Stimulasi (4 menit): amati alur beras dari sawah desa hingga supermarket kota.
3. Problem Statement (2 menit): apa yang terjadi jika desa tidak menyuplai makanan atau kota tidak menyuplai mesin?
4. Data Collection (6 menit): baca bahan ajar interaksi desa-kota.
5. Data Processing (10 menit): diskusikan studi kasus pasokan pangan dan susun alur ketergantungan.
6. Verification (12 menit): pajang diagram dan lakukan gallery walk.
7. Generalization (3 menit): simpulkan desa dan kota saling membutuhkan.
8. Evaluasi sumatif (20 menit): 10 PG dan 2 uraian secara mandiri.
9. Penutup (5 menit): umpan balik, refleksi, doa.

## 3. Alur LKPD Digital

### LKPD 1
- Siswa membuka LKPD 1.
- Mengisi identitas kelompok bila digunakan.
- Menentukan kategori untuk lima ciri lingkungan.
- Menentukan lokasi utama lima jenis pekerjaan.
- Menjawab dua pertanyaan analisis.
- Menyimpan draft.
- Meninjau jawaban dan menandai selesai.
- Guru dapat melihat hasil pada mode kelas.

### LKPD 2
- Siswa membaca studi kasus Kota Permata dan Desa Hijau.
- Menjawab dua pertanyaan pasokan barang.
- Memasangkan tiga kebutuhan dengan penyedia.
- Melengkapi tiga kalimat kesimpulan interdependensi.
- Menyimpan dan mengirim hasil.

### LKPD 3 — Pengayaan
- Siswa membuka kanvas/area gambar.
- Menggambar suasana desa dan kota.
- Menuliskan ciri utama masing-masing.
- Menambahkan alur perdagangan barang.
- Menyimpan hasil sebagai gambar atau draft.
- Guru menilai menggunakan rubrik kelengkapan, kreativitas, dan kerapian.

## 4. Alur Evaluasi

1. Tampilkan aturan pengerjaan dan jumlah soal.
2. Siswa menjawab 10 pilihan ganda.
3. Siswa menjawab 2 uraian.
4. Autosave jawaban setelah perubahan.
5. Tampilkan dialog konfirmasi submit.
6. Hitung skor pilihan ganda (8 poin per jawaban benar).
7. Uraian dinilai menggunakan pedoman sumber; guru dapat memberi nilai manual.
8. Hitung total maksimal 100.
9. Tampilkan hasil, pembahasan, dan rekomendasi belajar.
10. Simpan hasil lokal atau sinkronkan ke akun.

## 5. Alur Asesmen dan Tindak Lanjut

- Diagnostik: tanya jawab awal untuk mengetahui pengetahuan tentang suasana desa dan kota.
- Formatif: observasi diskusi, presentasi/gallery walk, LKPD 1 dan LKPD 2.
- Sumatif: tes tertulis pada akhir pertemuan 2.
- Pengayaan: LKPD 3 bagi siswa yang tuntas.
- Remedial: bimbingan dengan flashcards konkret bagi siswa yang belum memahami ciri fisik dan mata pencaharian.

## 6. Alur Refleksi

### Refleksi siswa
- Apakah kamu dapat menyebutkan tiga perbedaan utama desa dan kota?
- Mengapa warga kota membutuhkan hasil panen dari desa?
- Kegiatan apa yang paling menyenangkan saat belajar kelompok?

### Refleksi guru
- Apakah media gambar dan video memperjelas perbedaan desa-kota?
- Apakah seluruh siswa aktif berdiskusi dalam Gallery Walk?
- Bagaimana efektivitas alokasi waktu setiap tahap?

## 7. Alur Penyimpanan Lokal dan Offline

```mermaid
flowchart TD
    A["Siswa mengubah jawaban"] --> B["Repository layer"]
    B --> C["Dexie.js transaction"]
    C --> D[("IndexedDB lokal")]
    D --> E["Tampilkan status tersimpan di perangkat"]
    F["Koneksi internet tersedia/tidak"] --> G["Tidak memengaruhi database lokal"]
    H["Pengguna meminta backup"] --> I["Ekspor JSON tervalidasi"]
    I --> J["Simpan file backup secara manual"]
    K["Pengguna memulihkan backup"] --> L["Validasi versi dan skema"]
    L --> M["Konfirmasi merge/replace"]
    M --> D
```

- Internet hanya diperlukan untuk pertama kali membuka situs dan mengambil aset yang belum tercache.
- Setelah cache awal selesai, materi dan data lokal dapat digunakan offline.
- Tidak ada sinkronisasi otomatis.
- Data tersimpan pada browser/perangkat saat ini.
- Pengguna dapat mengekspor backup JSON dan mengimpornya secara manual pada browser/perangkat lain.

## 8. Workflow Pengembangan OpenCode

1. Baca seluruh file dokumentasi sebelum membuat kode.
2. Periksa URL referensi dan gambar UI yang disertakan.
3. Buat project React + TypeScript + Vite.
4. Implementasikan design tokens dan komponen UI dasar.
5. Implementasikan routing dan application shell.
6. Implementasikan konten pembelajaran dari `MODUL_AJAR.md`.
7. Implementasikan aktivitas Discovery Learning dan seluruh LKPD.
8. Implementasikan evaluasi, kunci, rubrik, dan perhitungan skor.
9. Implementasikan penyimpanan lokal dan PWA.
10. Siapkan integrasi Supabase yang opsional melalui environment variables.
11. Tulis migration, RLS, dan seed data bila backend diaktifkan.
12. Buat test unit, komponen, dan E2E.
13. Jalankan lint, typecheck, test, dan production build.
14. Verifikasi responsive layout pada desktop, tablet, dan mobile.
15. Siapkan GitHub Actions dan konfigurasi GitHub Pages.
16. Dokumentasikan setup, environment, deploy, dan batasan backend.

## 9. Definition of Done

- [ ] Semua halaman MVP tersedia.
- [ ] Materi sama substansinya dengan modul PDF.
- [ ] LKPD 1, LKPD 2, LKPD 3 berfungsi.
- [ ] Evaluasi 10 PG dan 2 uraian sesuai sumber.
- [ ] Perhitungan skor mengikuti pedoman.
- [ ] Autosave lokal berfungsi.
- [ ] PWA installable dan materi inti tersedia offline.
- [ ] Komponen UI dikustomisasi dan konsisten.
- [ ] Desktop, tablet, dan mobile lolos pemeriksaan.
- [ ] Aksesibilitas dasar diuji.
- [ ] Build GitHub Pages berhasil.
- [ ] Tidak ada secret backend di repository atau bundle.
- [ ] README menjelaskan setup lokal dan deployment.
