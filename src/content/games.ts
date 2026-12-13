import type { OptionKey, Region } from '@/types'
import { environmentClassifications, jobClassifications } from '@/content/classification'

export interface GameQuestion {
  id: string
  prompt: string
  options: { key: OptionKey; text: string }[]
  answer: OptionKey
  explanation?: string
}

export interface WheelSegment {
  id: string
  label: string
  question: GameQuestion
}

export interface DetectiveCase {
  id: string
  clues: string[]
  answer: Region
  explanation: string
}

export interface MatchingPair {
  id: string
  term: string
  definition: string
}

function regionQuestion(id: string, prompt: string, answer: Region): GameQuestion {
  return {
    id,
    prompt,
    options: [
      { key: 'A', text: 'Desa' },
      { key: 'B', text: 'Kota' },
    ],
    answer: answer === 'desa' ? 'A' : 'B',
  }
}

export const wheelSegments: WheelSegment[] = [
  {
    id: 'environment',
    label: 'Lingkungan',
    question: {
      id: 'wheel-environment',
      prompt: 'Ciri lingkungan fisik wilayah pedesaan adalah…',
      options: [
        { key: 'A', text: 'Banyak gedung pencakar langit' },
        { key: 'B', text: 'Masih asri dengan sawah, ladang, dan sungai' },
        { key: 'C', text: 'Jalan aspal yang padat kendaraan' },
        { key: 'D', text: 'Udara cenderung hangat dan berdebu' },
      ],
      answer: 'B',
      explanation: 'Modul menyebut desa masih asri, banyak pepohonan, sawah, ladang, dan sungai.',
    },
  },
  {
    id: 'livelihood',
    label: 'Pekerjaan',
    question: {
      id: 'wheel-livelihood',
      prompt: 'Mata pencaharian yang banyak dijumpai di desa adalah…',
      options: [
        { key: 'A', text: 'Programmer dan karyawan bank' },
        { key: 'B', text: 'Petani, peternak, dan nelayan' },
        { key: 'C', text: 'Masinis KRL perkotaan' },
        { key: 'D', text: 'Buruh pabrik tekstil' },
      ],
      answer: 'B',
      explanation: 'Sektor agraris mendominasi desa: petani, peternak, nelayan, pengrajin.',
    },
  },
  {
    id: 'social',
    label: 'Hubungan Sosial',
    question: {
      id: 'wheel-social',
      prompt: 'Bentuk kehidupan warga kota yang cenderung individualistis disebut…',
      options: [
        { key: 'A', text: 'Paguyuban' },
        { key: 'B', text: 'Patembayan' },
        { key: 'C', text: 'Agraris' },
        { key: 'D', text: 'Urbanisasi' },
      ],
      answer: 'B',
      explanation: 'Patembayan adalah hubungan yang bersifat pamrih dan singkat, khas perkotaan.',
    },
  },
  {
    id: 'facilities',
    label: 'Fasilitas',
    question: {
      id: 'wheel-facilities',
      prompt: 'Contoh fasilitas yang umumnya lebih lengkap di kota adalah…',
      options: [
        { key: 'A', text: 'Puskesmas kecil' },
        { key: 'B', text: 'Rumah sakit besar dan universitas' },
        { key: 'C', text: 'Sawah irigasi' },
        { key: 'D', text: 'Ladang berpindah' },
      ],
      answer: 'B',
      explanation: 'Modul menyebut kota memiliki rumah sakit besar, universitas, mall, dan transportasi umum.',
    },
  },
  {
    id: 'rhythm',
    label: 'Ritme Hidup',
    question: {
      id: 'wheel-rhythm',
      prompt: 'Ritme kehidupan masyarakat desa umumnya…',
      options: [
        { key: 'A', text: 'Serba cepat dan terikat jam kerja' },
        { key: 'B', text: 'Lebih tenang dan terikat siklus alam' },
        { key: 'C', text: 'Selalu macet' },
        { key: 'D', text: 'Padat gedung' },
      ],
      answer: 'B',
      explanation: 'Kehidupan desa lebih tenang dan berkaitan dengan musim tanam serta panen.',
    },
  },
  {
    id: 'interdependence',
    label: 'Interdependensi',
    question: {
      id: 'wheel-interdependence',
      prompt: 'Barang dan jasa yang disediakan kota bagi desa adalah…',
      options: [
        { key: 'A', text: 'Beras dan sayur segar' },
        { key: 'B', text: 'Mesin pertanian, pupuk pabrik, dan fasilitas kesehatan rujukan' },
        { key: 'C', text: 'Ikan segar' },
        { key: 'D', text: 'Kayu belum diolah' },
      ],
      answer: 'B',
      explanation: 'Kota memasok barang industri, teknologi pertanian, serta fasilitas kesehatan dan pendidikan.',
    },
  },
  {
    id: 'attitude',
    label: 'Sikap',
    question: {
      id: 'wheel-attitude',
      prompt: 'Sikap yang tepat terhadap perbedaan desa dan kota adalah…',
      options: [
        { key: 'A', text: 'Meremehkan desa' },
        { key: 'B', text: 'Menganggap kota paling baik' },
        { key: 'C', text: 'Menghargai keunggulan tiap daerah' },
        { key: 'D', text: 'Menjauhi warga daerah lain' },
      ],
      answer: 'C',
      explanation: 'Kedua wilayah punya kontribusi penting; tidak ada yang lebih unggul.',
    },
  },
  {
    id: 'glossary',
    label: 'Glosarium',
    question: {
      id: 'wheel-glossary',
      prompt: 'Perpindahan penduduk dari desa ke kota untuk pekerjaan atau pendidikan disebut…',
      options: [
        { key: 'A', text: 'Urbanisasi' },
        { key: 'B', text: 'Interdependensi' },
        { key: 'C', text: 'Agraris' },
        { key: 'D', text: 'Heterogen' },
      ],
      answer: 'A',
      explanation: 'Urbanisasi adalah perpindahan penduduk desa menuju kota.',
    },
  },
]

export const detectiveCases: DetectiveCase[] = [
  {
    id: 'detective-1',
    clues: ['Aku melihat sawah hijau dan aliran sungai.', 'Pemukiman di sini jarang.', 'Udara terasa sejuk.'],
    answer: 'desa',
    explanation: 'Lingkungan asri, sawah, sungai, dan pemukiman jarang adalah ciri desa.',
  },
  {
    id: 'detective-2',
    clues: ['Banyak gedung perkantoran dan jalan aspal.', 'Kendaraan sangat padat.', 'Udara cenderung hangat.'],
    answer: 'kota',
    explanation: 'Bangunan tinggi, aspal, kendaraan padat, dan udara berpolusi adalah ciri kota.',
  },
  {
    id: 'detective-3',
    clues: ['Warga saling mengenal.', 'Gotong royong sangat tinggi.', 'Hubungan kekeluargaan erat (paguyuban).'],
    answer: 'desa',
    explanation: 'Paguyuban dan gotong royong tinggi adalah pola sosial khas desa.',
  },
  {
    id: 'detective-4',
    clues: ['Kontak sosial terbatas.', 'Warga sibuk dengan urusan masing-masing.', 'Hubungan bersifat patembayan.'],
    answer: 'kota',
    explanation: 'Patembayan dan kontak sosial terbatas adalah pola sosial khas kota.',
  },
  {
    id: 'detective-5',
    clues: ['Ada puskesmas dan sekolah sederhana.', 'Akses jalan belum semuanya lebar.', 'Pemukiman tersebar dekat lahan pertanian.'],
    answer: 'desa',
    explanation: 'Fasilitas desa relatif terbatas dibanding kota.',
  },
  {
    id: 'detective-6',
    clues: ['Ada rumah sakit besar dan universitas.', 'Tersedia mall dan transportasi umum.', 'Gedung bertingkat di banyak tempat.'],
    answer: 'kota',
    explanation: 'Kota memiliki fasilitas umum yang lebih lengkap dan modern.',
  },
  {
    id: 'detective-7',
    clues: ['Pekerjaan beragam: dokter, programmer, buruh pabrik.', 'Banyak kantor dan industri.', 'Warga bekerja terikat jam kerja.'],
    answer: 'kota',
    explanation: 'Mata pencaharian kota heterogen di sektor industri dan jasa.',
  },
  {
    id: 'detective-8',
    clues: ['Banyak petani, peternak, dan nelayan.', 'Pekerjaan terikat musim tanam dan panen.', 'Hasil alam dikirim ke kota.'],
    answer: 'desa',
    explanation: 'Desa banyak bekerja di sektor agraris dan menyuplai hasil alam ke kota.',
  },
]

export const matchingPairs: MatchingPair[] = [
  {
    id: 'match-desa',
    term: 'Masyarakat Desa',
    definition: 'Kelompok masyarakat di wilayah pedesaan dengan lingkungan asri dan bergantung pada sektor pertanian/alam.',
  },
  {
    id: 'match-kota',
    term: 'Masyarakat Kota',
    definition: 'Kelompok masyarakat di pusat perkotaan dengan fasilitas modern dan mata pencaharian heterogen.',
  },
  {
    id: 'match-heterogen',
    term: 'Heterogen',
    definition: 'Kondisi beranekaragam, seperti mata pencaharian atau latar belakang penduduk perkotaan.',
  },
  {
    id: 'match-paguyuban',
    term: 'Paguyuban',
    definition: 'Kehidupan bersama yang diikat hubungan batin murni dan akrab, khas pedesaan.',
  },
  {
    id: 'match-patembayan',
    term: 'Patembayan',
    definition: 'Kehidupan bersama yang bersifat pamrih dan berlangsung singkat, khas perkotaan.',
  },
  {
    id: 'match-interdependensi',
    term: 'Interdependensi',
    definition: 'Hubungan saling ketergantungan antara dua wilayah atau lebih untuk memenuhi kebutuhan hidup.',
  },
  {
    id: 'match-agraris',
    term: 'Agraris',
    definition: 'Sektor kehidupan masyarakat yang berorientasi pada pertanian dan bercocok tanam.',
  },
  {
    id: 'match-urbanisasi',
    term: 'Urbanisasi',
    definition: 'Perpindahan penduduk dari desa menuju kota untuk mencari pekerjaan atau pendidikan.',
  },
]

export const quizRegionQuestions: GameQuestion[] = [
  ...environmentClassifications.map((item) =>
    regionQuestion(`quiz-a-${item.id}`, item.statement, item.answer),
  ),
  ...jobClassifications.map((item) => regionQuestion(`quiz-b-${item.id}`, item.job, item.answer)),
]

export const quizPool: GameQuestion[] = [
  ...wheelSegments.map((segment) => segment.question),
  ...quizRegionQuestions,
]
