import type { EssayQuestion, MultipleChoiceQuestion } from '@/types'

export const multipleChoiceQuestions: MultipleChoiceQuestion[] = [
  {
    id: 1,
    prompt: 'Ciri utama wilayah pedesaan jika dilihat dari lingkungan fisiknya adalah...',
    options: [
      { key: 'A', text: 'Banyak gedung bertingkat' },
      { key: 'B', text: 'Masih luas lahan pertanian/sawah' },
      { key: 'C', text: 'Banyak pabrik besar' },
      { key: 'D', text: 'Terjadi kemacetan jalan' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: modul menyebut desa masih asri dengan sawah, ladang, dan sungai.',
  },
  {
    id: 2,
    prompt: 'Sebagian besar masyarakat yang tinggal di pedesaan memiliki mata pencaharian sebagai...',
    options: [
      { key: 'A', text: 'Karyawan kantor bank' },
      { key: 'B', text: 'Petani dan peternak' },
      { key: 'C', text: 'Buruh pabrik tekstil' },
      { key: 'D', text: 'Sopir bus kota' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: modul menyebut mayoritas masyarakat desa bekerja di sektor agraris seperti petani dan peternak.',
  },
  {
    id: 3,
    prompt: 'Alasan utama mengapa jenis pekerjaan di perkotaan sangat beragam adalah...',
    options: [
      { key: 'A', text: 'Kota memiliki lahan pertanian yang sangat luas' },
      { key: 'B', text: 'Fasilitas, teknologi, dan kebutuhan sarana di kota sangat kompleks' },
      { key: 'C', text: 'Semua penduduk kota bercocok tanam di halaman rumah' },
      { key: 'D', text: 'Jumlah penduduk kota sedikit dan sepi' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: kunci LKPD 1 juga menyebut kota memiliki fasilitas dan sarana industri/jasa yang kompleks.',
  },
  {
    id: 4,
    prompt: 'Ciri hubungan sosial antarwarga di pedesaan yang masih sangat kuat adalah...',
    options: [
      { key: 'A', text: 'Sikap individualistis' },
      { key: 'B', text: 'Jarang menyapa tetangga' },
      { key: 'C', text: 'Gotong royong dan kekeluargaan' },
      { key: 'D', text: 'Tidak kenal tetangga dekat' },
    ],
    answer: 'C',
    explanation:
      'Pembahasan tambahan: hubungan sosial desa bersifat kekeluargaan, erat, dan gotong royong tinggi (paguyuban).',
  },
  {
    id: 5,
    prompt: 'Hasil alam dari pedesaan yang sangat dibutuhkan oleh warga kota setiap hari adalah...',
    options: [
      { key: 'A', text: 'Sepeda motor dan mobil' },
      { key: 'B', text: 'Beras, sayuran, dan buah-buahan' },
      { key: 'C', text: 'Mesin pabrik dan komputer' },
      { key: 'D', text: 'Pakaian seragam kantor' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: desa menyediakan bahan pangan pokok seperti beras, sayur, buah, daging, dan ikan.',
  },
  {
    id: 6,
    prompt: 'Sebaliknya, barang olahan industri yang dikirim dari kota ke desa contohnya adalah...',
    options: [
      { key: 'A', text: 'Padi dan jagung segar' },
      { key: 'B', text: 'Pakaian jadi, elektronik, dan pupuk pabrik' },
      { key: 'C', text: 'Ikan laut segar dan udang' },
      { key: 'D', text: 'Kayu jati belum diolah' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: kota menyediakan barang hasil industri serta mesin dan teknologi pertanian.',
  },
  {
    id: 7,
    prompt:
      'Manfaat fasilitas kesehatan rujukan seperti Rumah Sakit Besar di kota bagi warga desa adalah...',
    options: [
      { key: 'A', text: 'Tempat bertani modern' },
      { key: 'B', text: 'Mendapatkan pelayanan medis lanjutan' },
      { key: 'C', text: 'Tempat membeli bibit padi' },
      { key: 'D', text: 'Tempat rekreasi pegunungan' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: modul menyebut kota menyediakan fasilitas kesehatan rujukan dan perguruan tinggi.',
  },
  {
    id: 8,
    prompt:
      'Penyebab utama udara di daerah perkotaan terasa lebih hangat dan berdebu dibandingkan desa adalah...',
    options: [
      { key: 'A', text: 'Banyaknya pepohonan rimbun dan sungai jernih' },
      { key: 'B', text: 'Banyaknya asap kendaraan motor/mobil dan sedikit pepohonan' },
      { key: 'C', text: 'Jarangnya gedung bertingkat di sekitar jalan raya' },
      { key: 'D', text: 'Terlalu banyak sawah yang dibakar warga' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: modul menyebut kota dipadati kendaraan dan udaranya cenderung hangat/berpolusi.',
  },
  {
    id: 9,
    prompt: 'Sikap yang tepat dalam menyikapi perbedaan kehidupan antara desa dan kota adalah...',
    options: [
      { key: 'A', text: 'Meremehkan warga desa' },
      { key: 'B', text: 'Menghargai keunggulan tiap daerah' },
      { key: 'C', text: 'Menganggap kota terbaik' },
      { key: 'D', text: 'Menjauhi warga beda daerah' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: modul menekankan sikap tidak merasa lebih unggul dan menghargai kontribusi kedua wilayah.',
  },
  {
    id: 10,
    prompt:
      'Hubungan ketergantungan antara desa dan kota menunjukkan bahwa kedua wilayah tersebut...',
    options: [
      { key: 'A', text: 'Saling bersaing membenci' },
      { key: 'B', text: 'Saling membutuhkan & melengkapi' },
      { key: 'C', text: 'Dapat berdiri sendiri' },
      { key: 'D', text: 'Tidak memiliki hubungan' },
    ],
    answer: 'B',
    explanation:
      'Pembahasan tambahan: modul menyebut hubungan desa-kota bersifat interdependensi, yaitu saling membutuhkan dan melengkapi.',
  },
]

export const essayQuestions: EssayQuestion[] = [
  {
    id: 1,
    prompt:
      'Jelaskan 3 perbedaan utama antara masyarakat desa dan masyarakat kota dilihat dari lingkungan fisik, pekerjaan, dan hubungan sosial!',
    maxLength: 2000,
    guidance:
      'Kunci: Fisik — desa asri/sawah, kota gedung/aspal. Pekerjaan — desa petani/peternak, kota karyawan/jasa. Sosial — desa gotong royong, kota individualistis.',
    scoring: 'Tiap perbedaan tepat bernilai 3,33. Skor maksimal 10.',
  },
  {
    id: 2,
    prompt: 'Mengapa desa dan kota dikatakan saling membutuhkan satu sama lain? Berikan contohnya!',
    maxLength: 2000,
    guidance:
      'Kunci: Karena desa menyuplai bahan pangan ke kota, sedangkan kota menyuplai barang olahan industri & teknologi ke desa.',
    scoring: 'Penjelasan logis (5 poin) + contoh tepat (5 poin). Skor maksimal 10.',
  },
]

export const answerKey = multipleChoiceQuestions.map((question) => ({
  id: question.id,
  answer: question.answer,
}))

export const essayAnswerKeys = essayQuestions.map((question) => ({
  id: question.id,
  guidance: question.guidance,
  scoring: question.scoring,
}))
