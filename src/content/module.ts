import type { Scenario } from '@/types'

export const moduleInfo = {
  title: 'Petualangan Interaksi Sosial',
  subtitle: 'Mengenal Perbedaan Kehidupan Masyarakat Desa dan Kota',
  author: 'Hilwa Salsabila',
  npm: '248620610071',
  institution: 'Pendidikan Guru Sekolah Dasar (PGSD)',
  school: 'SD',
  academicYear: '2026 / 2027',
  subject: 'IPAS (Ilmu Pengetahuan Alam dan Sosial)',
  phase: 'Fase B / Kelas IV (Empat) / Semester 1 (Ganjil)',
  allocation: '2 Pertemuan × 2 JP (4 × 35 Menit = 140 Menit)',
  model: 'Discovery Learning',
  mode: 'Tatap Muka (Luring)',
  targetStudents: 'Peserta didik reguler/tipikal (28–32 siswa), terbagi dalam kelompok kecil (4–5 siswa)',
  topic: 'Mengenal Perbedaan Kehidupan Masyarakat Desa dan Kota',
} as const

export const capaianPembelajaran = {
  element: 'Elemen Pemahaman IPAS (Sosial & Geografi)',
  text: 'Pada akhir Fase B, peserta didik mampu mengidentifikasi karakteristik fisik dan sosial lingkungan tempat tinggalnya, membandingkan pola kehidupan serta mata pencaharian masyarakat di pedesaan dan perkotaan, mengidentifikasi interaksi saling ketergantungan antara desa dan kota, serta menunjukkan sikap menghargai kearifan lokal dan keragaman budaya masyarakat.',
}

export const kompetensiAwal = [
  'Peserta didik mengenal lingkungan tempat tinggal sekitar rumah dan sekolah.',
  'Peserta didik dapat menyebutkan jenis-jenis pekerjaan umum di sekitar masyarakat (petani, pedagang, guru, karyawan).',
  'Peserta didik memiliki pemahaman dasar bahwa kehidupan di pedesaan dan perkotaan memiliki suasana dan kesibukan yang berbeda.',
]

export const profilPancasila = [
  {
    dimension: 'Beriman & Berakhlak Mulia',
    practice: 'Bersyukur atas keberagaman potensi daerah serta menghargai setiap jenis profesi masyarakat di desa dan kota.',
  },
  {
    dimension: 'Gotong Royong',
    practice: 'Bekerja sama aktif dalam kelompok untuk memetakan perbedaan dan saling ketergantungan antara desa dan kota.',
  },
  {
    dimension: 'Bernalar Kritis',
    practice: 'Menganalisis sebab-akibat perbedaan kondisi geografis terhadap mata pencaharian dan gaya hidup warga desa dan kota.',
  },
  {
    dimension: 'Berkebinekaan Global',
    practice: 'Menghargai keragaman tradisi, kebiasaan, dan latar belakang sosial masyarakat desa maupun kota.',
  },
]

export const tujuanPembelajaran = [
  'Peserta didik dapat mengidentifikasi ciri-ciri fisik dan fasilitas umum di daerah pedesaan dan perkotaan dengan tepat.',
  'Peserta didik dapat membedakan jenis mata pencaharian (pekerjaan) utama masyarakat desa dan masyarakat kota.',
  'Peserta didik mampu menganalisis perbedaan pola hubungan sosial (kekerabatan vs individualistis) antara warga desa dan kota.',
  'Peserta didik mampu menjelaskan bentuk hubungan saling ketergantungan (interaksi) antara masyarakat desa dan kota secara logis.',
]

export const pemahamanBermakna =
  'Kehidupan masyarakat desa dan kota memiliki keunikan serta keunggulan masing-masing yang dipengaruhi oleh kondisi alam dan fasilitas. Desa dan kota tidak berdiri sendiri, melainkan saling membutuhkan dan melengkapi dalam memenuhi kebutuhan pangan, barang olahan, serta jasa.'

export const pertanyaanPemantik = [
  'Coba bayangkan suasana pagi hari di persawahan desa dan jalan raya perkotaan! Apa bedanya suasana, udara, dan kesibukan orang-orang di sana?',
  'Dari manakah beras dan sayuran yang dimakan warga kota berasal? Sebaliknya, dari manakah pakaian dan barang elektronik warga desa diperoleh?',
]

export const saranaPrasarana = {
  media: [
    'Flashcards foto lingkungan desa & kota',
    'Video dokumenter singkat kehidupan petani desa vs warga kota',
    'Diagram Venn interaktif',
    'Infografis hubungan desa-kota',
  ],
  tools: [
    'Kertas karton A3',
    'Spidol warna',
    'Gunting',
    'Lem kertas',
    'Lembar Kerja Peserta Didik (LKPD)',
    'Gambar tempel berbagai jenis profesi dan fasilitas umum',
  ],
}

export const scenarios: Scenario[] = [
  {
    meeting: 1,
    title: 'Karakteristik dan Mata Pencaharian Desa-Kota',
    totalMinutes: 70,
    steps: [
      {
        id: 'p1-pendahuluan',
        phase: 'Pendahuluan',
        durationMinutes: 10,
        description: [
          'Guru membuka kelas dengan salam, doa bersama, dan presensi siswa.',
          'Apersepsi: menayangkan foto pemandangan desa dan kota, lalu mengajukan Pertanyaan Pemantik 1.',
          'Guru menyampaikan tujuan pembelajaran dan membagi kelompok kerja (4–5 siswa).',
        ],
      },
      {
        id: 'p1-stimulasi',
        phase: 'Inti — Stimulasi',
        durationMinutes: 5,
        description: [
          'Peserta didik mengamati kartu gambar fasilitas, suasana, dan ragam pekerjaan di pedesaan serta perkotaan.',
        ],
      },
      {
        id: 'p1-problem',
        phase: 'Inti — Problem Statement',
        durationMinutes: 3,
        description: [
          'Guru mengajukan masalah: “Mengapa mata pencaharian orang desa mayoritas bertani, sedangkan orang kota banyak bekerja di kantor dan pabrik?”',
        ],
      },
      {
        id: 'p1-collection',
        phase: 'Inti — Data Collection',
        durationMinutes: 17,
        description: [
          'Kelompok berdiskusi mengelompokkan kartu gambar profesi dan suasana lingkungan ke dalam kolom “Masyarakat Desa” atau “Masyarakat Kota”.',
        ],
      },
      {
        id: 'p1-processing',
        phase: 'Inti — Data Processing',
        durationMinutes: 12,
        description: [
          'Peserta didik mendiskusikan dan melengkapi tabel analisis perbedaan fisik dan pekerjaan pada LKPD 1.',
        ],
      },
      {
        id: 'p1-verification',
        phase: 'Inti — Verification',
        durationMinutes: 10,
        description: [
          'Perwakilan kelompok mempresentasikan hasil diskusi klasifikasi desa-kota, kelompok lain memberikan tanggapan.',
        ],
      },
      {
        id: 'p1-generalization',
        phase: 'Inti — Generalization',
        durationMinutes: 3,
        description: [
          'Guru membimbing siswa menyimpulkan perbedaan utama karakteristik alam dan mata pencaharian warga desa dan kota.',
        ],
      },
      {
        id: 'p1-penutup',
        phase: 'Penutup',
        durationMinutes: 10,
        description: [
          'Rangkuman poin pembelajaran Pertemuan 1.',
          'Penugasan: bertanya kepada orang tua mengenai asal-usul bahan makanan di rumah.',
          'Doa dan salam penutup.',
        ],
      },
    ],
  },
  {
    meeting: 2,
    title: 'Interaksi Saling Ketergantungan Desa-Kota',
    totalMinutes: 70,
    steps: [
      {
        id: 'p2-pendahuluan',
        phase: 'Pendahuluan',
        durationMinutes: 8,
        description: [
          'Salam, doa bersama, dan mengecek kesiapan belajar kelas.',
          'Review singkat materi Pertemuan 1 dan pembahasan tugas rumah tentang asal bahan makanan.',
          'Guru menyampaikan alur kegiatan: diskusi LKPD 2, diagram ketergantungan desa-kota, dan evaluasi sumatif.',
        ],
      },
      {
        id: 'p2-stimulasi',
        phase: 'Inti — Stimulasi',
        durationMinutes: 4,
        description: [
          'Guru memutarkan video singkat alur pendistribusian beras dari sawah desa sampai dijual di supermarket kota.',
        ],
      },
      {
        id: 'p2-problem',
        phase: 'Inti — Problem Statement',
        durationMinutes: 2,
        description: [
          'Guru mengajukan Pertanyaan Pemantik 2: “Apa yang terjadi jika desa tidak lagi menyuplai makanan ke kota, atau kota tidak menyuplai mesin ke desa?”',
        ],
      },
      {
        id: 'p2-collection',
        phase: 'Inti — Data Collection',
        durationMinutes: 6,
        description: [
          'Peserta didik membaca Bahan Ajar Lampiran A tentang bentuk-bentuk interaksi dan hubungan timbal balik antara desa dan kota.',
        ],
      },
      {
        id: 'p2-processing',
        phase: 'Inti — Data Processing',
        durationMinutes: 10,
        description: [
          'Kelompok mendiskusikan studi kasus pasokan pangan dan menyusun alur ketergantungan desa-kota pada LKPD 2.',
        ],
      },
      {
        id: 'p2-verification',
        phase: 'Inti — Verification',
        durationMinutes: 12,
        description: [
          'Setiap kelompok menempelkan Diagram Ketergantungan di papan pajangan dan melakukan kegiatan Gallery Walk.',
        ],
      },
      {
        id: 'p2-generalization',
        phase: 'Inti — Generalization',
        durationMinutes: 3,
        description: [
          'Guru mengonfirmasi bahwa desa dan kota saling membutuhkan dan tidak bisa berdiri sendiri.',
        ],
      },
      {
        id: 'p2-evaluasi',
        phase: 'Evaluasi Sumatif',
        durationMinutes: 20,
        description: [
          'Peserta didik mengerjakan Tes Evaluasi Sumatif (10 pilihan ganda & 2 uraian) secara mandiri.',
        ],
      },
      {
        id: 'p2-penutup',
        phase: 'Penutup',
        durationMinutes: 5,
        description: [
          'Guru memberikan umpan balik dan peserta didik mengisi refleksi.',
          'Doa dan salam penutup.',
        ],
      },
    ],
  },
]

export const rencanaAsesmen = [
  {
    title: 'Asesmen Diagnostik',
    timing: 'Awal Pertemuan 1',
    description: 'Tanya jawab lisan awal materi untuk mengukur pengetahuan awal tentang suasana desa dan kota.',
  },
  {
    title: 'Asesmen Formatif',
    timing: 'Selama pembelajaran',
    description:
      'Observasi keaktifan diskusi kelompok, penilaian unjuk kerja presentasi/gallery walk, serta penilaian hasil LKPD 1 dan LKPD 2.',
  },
  {
    title: 'Asesmen Sumatif',
    timing: 'Akhir Pertemuan 2',
    description: 'Tes tertulis pilihan ganda dan uraian pada akhir Pertemuan 2 (Lampiran C).',
  },
  {
    title: 'Pengayaan',
    timing: 'Setelah tuntas',
    description: 'Peserta didik yang telah tuntas membuat Maket / Gambar Miniatur “Hubungan Desa dan Kota” (LKPD 3).',
  },
  {
    title: 'Remedial',
    timing: 'Bagi yang belum memahami',
    description:
      'Bimbingan khusus bagi peserta didik yang belum memahami perbedaan ciri fisik dan mata pencaharian desa-kota menggunakan flashcards konkrit.',
  },
]

export const refleksiSiswa = [
  'Apakah kamu dapat menyebutkan 3 perbedaan utama desa dan kota?',
  'Mengapa warga kota sangat membutuhkan hasil panen dari desa?',
  'Kegiatan apa yang paling menyenangkan saat belajar kelompok hari ini?',
]

export const refleksiGuru = [
  'Apakah media gambar dan video mampu memperjelas perbedaan desa-kota?',
  'Apakah seluruh siswa aktif berdiskusi dalam kegiatan Gallery Walk?',
  'Bagaimana efektivitas alokasi waktu pada tiap tahap pembelajaran?',
]
