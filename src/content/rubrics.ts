import type { RubricRow } from '@/types'

export const sikapRubric: RubricRow[] = [
  {
    aspect: 'Bernalar Kritis',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Sangat mahir membandingkan ciri fisik dan ketergantungan desa-kota.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Mampu menjelaskan perbedaan desa dan kota secara tepat.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Masih tertukar membedakan pekerjaan desa dan kota.',
      },
    ],
  },
  {
    aspect: 'Berkebinekaan Global',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Sangat menghargai keragaman profesi dan budaya desa maupun kota.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Menunjukkan sikap menghargai perbedaan latar belakang daerah.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Kadang membandingkan atau meremehkan daerah tertentu.',
      },
    ],
  },
  {
    aspect: 'Gotong Royong',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Sangat aktif memimpin dan membantu kelompok dalam penyusunan diagram.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Aktif bekerja sama dalam kegiatan kelompok.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Pasif atau enggan berdiskusi.',
      },
    ],
  },
]

export const presentasiRubric: RubricRow[] = [
  {
    aspect: 'Penguasaan Materi',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Menjelaskan perbedaan dan ketergantungan desa-kota sangat tepat.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Menjelaskan materi desa-kota dengan cukup tepat.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Kurang menguasai materi perbedaan desa-kota.',
      },
    ],
  },
  {
    aspect: 'Kerja Sama',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Semua anggota kelompok berperan aktif.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Sebagian besar anggota kelompok berperan.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Hanya 1 siswa yang mengerjakan tugas kelompok.',
      },
    ],
  },
  {
    aspect: 'Penyampaian',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Suara jelas, bahasa santun, dan sangat percaya diri.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Suara jelas dan menyampaikan secara santun.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Suara kurang jelas atau malu-malu.',
      },
    ],
  },
]

export const karyaRubric: RubricRow[] = [
  {
    aspect: 'Kelengkapan Gambar',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Gambar desa dan kota sangat lengkap menunjukkan ciri fisik dan pekerjaan.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Gambar menunjukkan ciri umum desa dan kota.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Gambar kurang jelas membedakan desa dan kota.',
      },
    ],
  },
  {
    aspect: 'Kreativitas & Kerapian',
    levels: [
      {
        score: '4',
        label: 'Sangat Baik',
        description: 'Gambar sangat rapi, pewarnaan menarik, dan bersih.',
      },
      {
        score: '3',
        label: 'Baik',
        description: 'Gambar rapi dan diwarnai dengan cukup baik.',
      },
      {
        score: '2/1',
        label: 'Cukup / Perlu Bimbingan',
        description: 'Gambar belum selesai atau tidak diwarnai.',
      },
    ],
  },
]
