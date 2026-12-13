import type {
  AnalysisQuestion,
  ClassificationStatement,
  JobClassification,
  MatchingOption,
  MatchingPair,
} from '@/types'

export const lkpd1 = {
  key: 'lkpd-1',
  number: 1,
  title: 'Mengidentifikasi Ciri-Ciri & Pekerjaan Desa-Kota',
  shortTitle: 'Ciri & Pekerjaan Desa-Kota',
  identityFields: ['Nama', 'Kelas / Tanggal', 'Kelompok', 'Anggota'] as const,
  activityA: {
    title: 'Kegiatan A: Pengelompokan Karakteristik Lingkungan',
    instruction:
      'Berilah tanda centang (✓) pada kolom wilayah yang sesuai dengan ciri-ciri berikut!',
    items: [
      {
        id: 'a1',
        statement: 'Banyak dijumpai sawah hijau, ladang, dan aliran sungai bersih.',
        answer: 'desa',
      },
      {
        id: 'a2',
        statement: 'Terdapat gedung pencakar langit, pusat belanja modern, dan halte bus.',
        answer: 'kota',
      },
      {
        id: 'a3',
        statement: 'Jalan raya sering mengalami kemacetan lalu lintas pada jam kerja.',
        answer: 'kota',
      },
      {
        id: 'a4',
        statement: 'Udara masih sejuk, bebas polusi, dan suasana malam hari tenang.',
        answer: 'desa',
      },
      {
        id: 'a5',
        statement: 'Tradisi gotong royong dan silaturahmi antarwarga sangat erat.',
        answer: 'desa',
      },
    ] satisfies ClassificationStatement[],
  },
  activityB: {
    title: 'Kegiatan B: Mengelompokkan Jenis Mata Pencaharian',
    instruction: 'Tentukan lokasi pekerjaan utama berikut dengan menuliskan kata “Desa” atau “Kota”!',
    items: [
      { id: 'b1', job: 'Petani Padi dan Pemetik Teh', answer: 'desa' },
      { id: 'b2', job: 'Karyawan Kantor Bank dan Programmer', answer: 'kota' },
      { id: 'b3', job: 'Peternak Sapi Perah dan Ayam Kampung', answer: 'desa' },
      { id: 'b4', job: 'Sopir TransJakarta dan Masinis KRL Perkotaan', answer: 'kota' },
      { id: 'b5', job: 'Nelayan Tradisional Pembuat Terasi', answer: 'desa' },
    ] satisfies JobClassification[],
  },
  activityC: {
    title: 'Kegiatan C: Pertanyaan Analisis Singkat',
    questions: [
      {
        id: 'c1',
        prompt:
          'Mengapa masyarakat di perkotaan memiliki jenis pekerjaan yang lebih bervariasi dibandingkan masyarakat desa?',
        answerKey: 'Karena kota memiliki fasilitas dan sarana industri/jasa yang kompleks.',
      },
      {
        id: 'c2',
        prompt: 'Jelaskan perbedaan kebiasaan gotong royong antara masyarakat pedesaan dan perkotaan!',
        answerKey:
          'Desa lebih erat dan gotong royong tinggi; kota cenderung individualistis.',
      },
    ] satisfies AnalysisQuestion[],
  },
}

export const lkpd2 = {
  key: 'lkpd-2',
  number: 2,
  title: 'Menganalisis Interaksi dan Ketergantungan Desa-Kota',
  shortTitle: 'Interaksi & Ketergantungan',
  identityFields: ['Nama Kelompok', 'Kelas / Tanggal'] as const,
  caseStudyTitle: 'Studi Kasus: Pasokan Sayur Segar untuk Kota Permata',
  caseStudy:
    'Kota Permata adalah kota besar yang dipenuhi gedung perkantoran. Setiap hari pukul 03.00 pagi, truk-truk dari Desa Hijau datang membawa ton beras, cabai, dan sayuran segar menuju pasar induk kota. Sebaliknya, saat kembali ke desa, truk tersebut membawa muatan pupuk buatan pabrik, pakaian jadi, serta alat-alat elektronik hasil produksi kota.',
  activityA: {
    title: 'Kegiatan A: Analisis Studi Kasus',
    questions: [
      {
        id: 'a1',
        prompt:
          'Apa barang utama yang disuplai oleh Desa Hijau untuk memenuhi kebutuhan warga Kota Permata?',
        answerKey: 'Beras, cabai, dan sayuran segar.',
      },
      {
        id: 'a2',
        prompt:
          'Barang olahan atau hasil industri apa yang dibawa dari Kota Permata menuju Desa Hijau?',
        answerKey: 'Pupuk buatan pabrik, pakaian jadi, dan alat-alat elektronik.',
      },
    ] satisfies AnalysisQuestion[],
  },
  activityB: {
    title: 'Kegiatan B: Menghubungkan Kebutuhan Desa dan Kota (Tarik Garis)',
    instruction:
      'Pasangkanlah barang/jasa di sebelah kiri dengan daerah penyedianya di sebelah kanan secara tepat!',
    pairs: [
      { id: 'm1', left: 'Beras, sayur organik, dan buah segar', rightKey: 'b' },
      {
        id: 'm2',
        left: 'Sepeda motor, televisi, dan pakaian seragam',
        rightKey: 'a',
      },
      {
        id: 'm3',
        left: 'Rumah Sakit Spesialis & Perguruan Tinggi',
        rightKey: 'c',
      },
    ] satisfies MatchingPair[],
    options: [
      { key: 'a', text: 'Diproduksi oleh pabrik & industri di KOTA' },
      { key: 'b', text: 'Dihasilkan oleh petani & kebun di DESA' },
      { key: 'c', text: 'Fasilitas layanan umum yang berada di KOTA' },
    ] satisfies MatchingOption[],
  },
  activityC: {
    title: 'Kegiatan C: Diagram Alur Ketergantungan Desa-Kota',
    instruction: 'Lengkapilah kalimat kesimpulan tentang hubungan saling ketergantungan berikut!',
    conclusions: [
      {
        id: 'c1',
        prompt: 'Masyarakat kota sangat membutuhkan desa karena desa menghasilkan …',
        answerKey: 'Bahan pangan (beras, sayur, buah, daging, ikan).',
      },
      {
        id: 'c2',
        prompt: 'Sebaliknya, masyarakat desa membutuhkan kota karena kota menyediakan …',
        answerKey: 'Barang olahan/industri, teknologi, dan fasilitas.',
      },
      {
        id: 'c3',
        prompt: 'Oleh karena itu, hubungan antara desa dan kota bersifat …',
        answerKey: 'Saling membutuhkan/melengkapi (interdependensi).',
      },
    ],
  },
}

export const lkpd3 = {
  key: 'lkpd-3',
  number: 3,
  title: 'Gambar Diagram Miniatur Desa dan Kota',
  shortTitle: 'Miniatur Desa-Kota',
  subtitle: 'Pengayaan',
  identityFields: ['Nama Siswa', 'Kelas / Tanggal'] as const,
  instruction:
    'Tugas mandiri: gambarkan suasana pemukiman desa dan perkotaan beserta alur perdagangan barang pada kotak yang tersedia!',
  labels: {
    village: 'Ciri Utama Desa',
    city: 'Ciri Utama Kota',
  },
}
