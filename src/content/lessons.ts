import type { ComparisonAspect } from '@/types'

export const pengantar = {
  title: 'Mengenal Masyarakat Desa dan Kota',
  paragraphs: [
    'Masyarakat desa dan kota merupakan dua bentuk komunitas pemukiman manusia yang memiliki karakteristik, suasana alam, mata pencaharian, serta pola kehidupan sosial yang berbeda.',
    'Perbedaan ini dipengaruhi oleh kondisi geografis, ketersediaan lahan, serta kelengkapan fasilitas teknologi.',
  ],
}

export const aspekPerbandingan: ComparisonAspect[] = [
  {
    key: 'environment',
    title: 'Lingkungan Alam & Fisik',
    village:
      'Masih asri, banyak pepohonan, sawah, ladang, sungai, dan udara terasa sejuk bersih. Pemukiman jarang.',
    city:
      'Didominasi bangunan tinggi, gedung perkantoran, jalan beton/aspal, dan kendaraan padat. Udara cenderung hangat/berpolusi.',
  },
  {
    key: 'livelihood',
    title: 'Mata Pencaharian (Pekerjaan)',
    village:
      'Sebagian besar bekerja di sektor agraris: petani, peternak, nelayan, dan pengrajin tradisional.',
    city:
      'Heterogen (beragam): karyawan kantor, pedagang besar, buruh pabrik, dokter, sopir, dan penyedia jasa.',
  },
  {
    key: 'social',
    title: 'Hubungan Sosial (Kemasyarakatan)',
    village:
      'Bersifat kekeluargaan, erat, gotong royong tinggi, saling mengenal antarwarga (paguyuban).',
    city:
      'Cenderung individualistis, sibuk dengan urusan masing-masing, dan kontak sosial terbatas (patembayan).',
  },
  {
    key: 'facilities',
    title: 'Fasilitas Umum',
    village:
      'Terbatas: sekolah dasar/menengah sederhana, puskesmas, dan akses jalan yang belum semuanya lebar.',
    city:
      'Lengkap dan modern: rumah sakit besar, universitas, pusat perbelanjaan (mall), sarana transportasi umum.',
  },
  {
    key: 'rhythm',
    title: 'Ritme Kehidupan',
    village: 'Lebih tenang, santai, terikat dengan siklus alam (musim tanam dan panen).',
    city: 'Serba cepat, padat, terikat oleh jam kerja, dan rawan kemacetan lalu lintas.',
  },
]

export const interdependensi = {
  introduction:
    'Desa dan kota tidak dapat dipisahkan karena keduanya saling membutuhkan (interdependensi) dalam kehidupan sehari-hari.',
  villageToCity: {
    title: 'Peran Desa bagi Kota',
    subtitle: 'Aliran masuk ke kota',
    items: [
      'Menyediakan bahan pangan pokok (beras, sayur, buah, daging, ikan).',
      'Menyediakan bahan baku industri (kayu, karet, serat kapas, bambu).',
      'Menyediakan tenaga kerja untuk pembangunan di kota.',
    ],
  },
  cityToVillage: {
    title: 'Peran Kota bagi Desa',
    subtitle: 'Aliran masuk ke desa',
    items: [
      'Menyediakan barang hasil industri (pakaian, sepatu, barang elektronik).',
      'Menyediakan mesin & teknologi pertanian (traktor, pupuk pabrik, obat hama).',
      'Menyediakan fasilitas kesehatan rujukan & perguruan tinggi.',
    ],
  },
}

export const sikapMenghargai = [
  {
    title: 'Menghormati Profesi Petani dan Peternak',
    description:
      'Tanpa adanya kerja keras petani di desa, masyarakat kota tidak akan mendapatkan pasokan makanan sehari-hari.',
  },
  {
    title: 'Menjaga Hubungan Harmonis',
    description:
      'Tidak merasa lebih unggul baik sebagai warga kota maupun warga desa, karena kedua wilayah memiliki kontribusi penting bagi bangsa.',
  },
  {
    title: 'Melestarikan Tradisi dan Kearifan Lokal',
    description:
      'Menjaga budaya gotong royong khas desa serta memanfaatkan keahlian teknologi khas kota secara bijak.',
  },
]

export const rangkuman =
  'Kehidupan di desa dan kota memiliki karakteristik serta keunggulan tersendiri. Hubungan timbal balik yang harmonis antara desa yang menyediakan pangan dan kota yang menyediakan jasa serta teknologi menciptakan kesejahteraan bersama bagi seluruh masyarakat.'

export const kunciPerbandingan = [
  { aspect: 'Lingkungan fisik', village: 'Asri, sawah, banyak pepohonan', city: 'Gedung tinggi, aspal, padat kendaraan' },
  { aspect: 'Pekerjaan', village: 'Petani, peternak, nelayan, pengrajin', city: 'Karyawan, pedagang, buruh pabrik, dokter, sopir, jasa' },
  { aspect: 'Hubungan sosial', village: 'Kekeluargaan, gotong royong (paguyuban)', city: 'Cenderung individualistis (patembayan)' },
]

export const studiKasusKotaPermata = {
  title: 'Pasokan Sayur Segar untuk Kota Permata',
  text: 'Kota Permata adalah kota besar yang dipenuhi gedung perkantoran. Setiap hari pukul 03.00 pagi, truk-truk dari Desa Hijau datang membawa ton beras, cabai, dan sayuran segar menuju pasar induk kota. Sebaliknya, saat kembali ke desa, truk tersebut membawa muatan pupuk buatan pabrik, pakaian jadi, serta alat-alat elektronik hasil produksi kota.',
}

/** Konten tambahan: bukan kutipan modul, disusun untuk membantu pemahaman siswa. */
export const contohProfesi = {
  desa: ['Petani padi', 'Peternak sapi perah', 'Nelayan tradisional', 'Pengrajin bambu'],
  kota: ['Karyawan bank', 'Programmer', 'Dokter', 'Sopir bus kota'],
}
