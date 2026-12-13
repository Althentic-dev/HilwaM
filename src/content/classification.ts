import type { ClassificationStatement, JobClassification } from '@/types'

/** Statements shared by the Discovery activity and the Media Digital quiz. */
export const environmentClassifications: ClassificationStatement[] = [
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
]

export const jobClassifications: JobClassification[] = [
  { id: 'b1', job: 'Petani Padi dan Pemetik Teh', answer: 'desa' },
  { id: 'b2', job: 'Karyawan Kantor Bank dan Programmer', answer: 'kota' },
  { id: 'b3', job: 'Peternak Sapi Perah dan Ayam Kampung', answer: 'desa' },
  { id: 'b4', job: 'Sopir TransJakarta dan Masinis KRL Perkotaan', answer: 'kota' },
  { id: 'b5', job: 'Nelayan Tradisional Pembuat Terasi', answer: 'desa' },
]
