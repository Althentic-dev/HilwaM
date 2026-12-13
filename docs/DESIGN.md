# Design System & UI/UX — Petualangan Interaksi Sosial

## 1. Arah Visual

Gunakan gambar UI yang dilampirkan sebagai referensi bahasa visual, bukan sebagai template aplikasi finansial. Karakter yang diadaptasi:
- Latar krem hangat.
- Hijau hutan gelap sebagai warna utama.
- Aksen kuning keemasan untuk tindakan utama dan progres.
- Kartu dengan sudut membulat dan elevasi halus.
- Tipografi sans-serif modern, bersih, mudah dibaca.
- Komposisi mobile-first dengan informasi penting pada kartu yang jelas.

Aplikasi harus terasa ramah anak kelas IV, tetapi tetap rapi dan profesional untuk guru. Jangan memakai istilah, simbol, grafik saldo, atau konten finansial dari gambar referensi.

## 2. Design Tokens

### Color

```css
:root {
  --color-bg: #F4EFE4;
  --color-surface: #FFFCF5;
  --color-surface-muted: #EAE2D2;
  --color-primary: #104C3B;
  --color-primary-strong: #083B2E;
  --color-primary-soft: #DCE9DF;
  --color-accent: #E9B949;
  --color-accent-hover: #D9A832;
  --color-text: #1E2924;
  --color-text-muted: #68736B;
  --color-border: #D9D3C7;
  --color-success: #397A56;
  --color-warning: #B7791F;
  --color-danger: #B64B43;
  --color-info: #547C91;
}
```

Pastikan kontras teks memenuhi WCAG 2.2 AA. Jika kombinasi warna token tidak memenuhi kontras untuk ukuran teks tertentu, gunakan varian lebih gelap/terang tanpa mengubah karakter palet.

### Typography

- Font utama: `Inter` atau `Nunito Sans` dengan fallback system sans-serif.
- Heading: tegas, singkat, hierarchy jelas.
- Body: 16 px minimum untuk konten utama.
- Teks instruksi: 14–16 px.
- Label kecil: jangan di bawah 12 px dan jangan gunakan untuk informasi penting.
- Line-height body: 1.5–1.7.
- Hindari paragraf panjang; pecah menjadi poin dan kartu.

### Radius, shadow, spacing

```css
:root {
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 22px;
  --radius-xl: 28px;
  --shadow-card: 0 8px 24px rgba(25, 45, 35, 0.08);
  --shadow-popover: 0 16px 40px rgba(20, 35, 28, 0.16);
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
}
```

## 3. Layout dan Responsive Breakpoints

| Mode | Lebar acuan | Layout |
|---|---:|---|
| Mobile PWA | 360–767 px | Satu kolom, bottom navigation, kartu full width |
| Tablet | 768–1023 px | Dua kolom bila sesuai, navigasi compact |
| Desktop | ≥1024 px | Sidebar atau top navigation, content max-width 1200 px |

Ketentuan:
- Tidak boleh ada horizontal scroll pada viewport normal.
- Tabel panjang berubah menjadi stacked cards pada mobile.
- Sidebar desktop menjadi drawer pada mobile.
- Modal desktop menjadi full-screen sheet pada layar kecil bila kontennya panjang.
- Tombol utama mobile mudah dijangkau ibu jari.
- Gunakan safe-area inset pada PWA.
- Form tidak boleh terlalu rapat dan label harus tetap terlihat.

## 4. Shell Aplikasi

### Desktop
- Sidebar kiri: logo/nama aplikasi, Beranda, Materi, Aktivitas, LKPD, Evaluasi, Glosarium.
- Header konten: judul halaman, progres, profil/akses.
- Area utama menggunakan grid dan kartu.
- Maksimum lebar konten sekitar 1200 px.

### Tablet
- Sidebar compact atau top navigation.
- Grid dua kolom untuk kartu yang relevan.
- Pertahankan hierarki dan jarak antarkontrol.

### Mobile PWA
- Header ringkas.
- Bottom navigation maksimal 4–5 item inti; item lain masuk ke halaman “Lainnya”.
- Konten satu kolom.
- Sticky action bar hanya bila membantu penyelesaian langkah.
- Jangan menutupi konten atau tombol dengan bottom navigation.

## 5. Komponen Kustom Wajib

Seluruh komponen harus memiliki styling sendiri yang konsisten dengan tokens. Gunakan Radix UI sebagai primitive aksesibilitas bila diperlukan, tetapi jangan membiarkan tampilan default library.

Komponen minimum:
- `Button`: primary, secondary, outline, ghost, destructive, loading, disabled.
- `Card`: default, interactive, highlighted, lesson.
- `DropdownMenu` dan `Select`: trigger, menu, item, check state, keyboard support.
- `Dialog/Modal`: overlay, header, body, footer, close, focus trap.
- `Drawer/Sheet`: mobile navigation dan panel.
- `Tooltip` dan `Popover`.
- `Tabs`.
- `Accordion`.
- `Toast/Alert`.
- `ProgressBar` dan `StepIndicator`.
- `RadioGroup`, `Checkbox`, `TextArea`, `Input`.
- `Badge/StatusPill`.
- `Breadcrumb`.
- `EmptyState`, `LoadingSkeleton`, `ErrorState`.
- `BottomNavigation`, `Sidebar`, `TopBar`.
- `QuestionCard`, `AnswerOption`, `WorksheetSection`, `ResultSummary`.

Setiap komponen harus punya state hover, focus-visible, active, disabled, dan loading jika relevan.

## 6. Ikon

- Gunakan `lucide-react` melalui komponen wrapper `AppIcon`.
- Ikon harus konsisten dalam ukuran dan stroke.
- Jangan memakai emoji sebagai pengganti ikon navigasi.
- Jangan mengunduh ikon satu per satu dari URL runtime.
- Sediakan label teks untuk aksi penting; ikon saja hanya untuk aksi yang sudah umum dan memiliki accessible name.

Contoh API komponen:

```tsx
<AppIcon name="book-open" size={20} aria-hidden />
<AppIcon name="map-pinned" size={20} />
```

Nama ikon harus divalidasi terhadap ikon yang benar-benar tersedia di versi paket yang dipakai.

## 7. Pola UI Pembelajaran

- Gunakan ilustrasi desa dan kota berdampingan.
- Perbandingan lima aspek ditampilkan sebagai tabel pada desktop dan kartu per aspek pada mobile.
- Interdependensi ditampilkan sebagai diagram dua arah: Desa → Kota dan Kota → Desa.
- Aktivitas klasifikasi menggunakan kartu yang dapat dipilih/drag-and-drop; sediakan alternatif tombol agar aksesibel.
- Setiap langkah Discovery Learning diberi nomor, judul, instruksi, dan status.
- Soal evaluasi ditampilkan satu per satu atau dalam daftar bernomor dengan indikator kemajuan.
- Hasil akhir menunjukkan jawaban benar/salah, pembahasan, dan skor dengan bahasa yang suportif.

## 8. Microcopy dan Nada

- Bahasa Indonesia sederhana dan ramah untuk siswa kelas IV.
- Instruksi berupa kalimat pendek dan kata kerja aktif.
- Hindari istilah teknis tanpa penjelasan.
- Hindari mempermalukan siswa untuk jawaban salah.
- Contoh microcopy: “Bagus, kamu sudah menyelesaikan langkah ini.”, “Coba periksa kembali jawabanmu.”, “Jawabanmu tersimpan di perangkat ini.”

## 9. Motion

- Transisi 150–220 ms untuk hover, drawer, dropdown, dan modal.
- Animasi progres ringan, tidak mengganggu.
- Hormati `prefers-reduced-motion`.
- Jangan memakai parallax atau animasi berlebihan.

## 10. Aksesibilitas

- Target sentuh minimal 44 × 44 px.
- Focus ring terlihat jelas.
- Semua input memiliki label.
- Dialog mengelola fokus dan dapat ditutup dengan Escape.
- Drag-and-drop wajib memiliki alternatif keyboard/tap.
- Jangan menyampaikan status hanya melalui warna.
- Gunakan semantic HTML dan heading berurutan.
- Alt text deskriptif untuk ilustrasi bermakna.


## 11. UI Status Penyimpanan Lokal

Sediakan indikator sederhana dan konsisten:
- “Tersimpan di perangkat ini” setelah transaksi IndexedDB berhasil.
- “Menyimpan...” saat autosave berjalan.
- “Gagal menyimpan” dengan aksi coba lagi bila transaksi gagal.
- “Mode offline” saat browser tidak memiliki koneksi.
- Peringatan saat ekspor/impor atau penghapusan data.

Jangan gunakan label “tersinkron” atau “backup cloud”. Jelaskan bahwa data terikat pada browser/perangkat yang digunakan. Dialog hapus data harus menyebutkan bahwa tindakan ini tidak dapat dibatalkan.
