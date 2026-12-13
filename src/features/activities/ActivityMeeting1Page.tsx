import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/Accordion'
import { VillageCityIllustration } from '@/components/learning/VillageCityIllustration'
import { ClassifyCards } from '@/components/learning/ClassifyCards'
import { DiscoveryStepCard } from '@/components/learning/DiscoveryStepCard'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { scenarios } from '@/content/module'
import { environmentClassifications, jobClassifications } from '@/content/classification'

const scenario = scenarios[0]

const classifyItems = [
  ...environmentClassifications.map((item) => ({ id: item.id, text: item.statement, answer: item.answer })),
  ...jobClassifications.map((item) => ({ id: item.id, text: item.job, answer: item.answer })),
]

export function ActivityMeeting1Page() {
  const [allCorrect, setAllCorrect] = useState(false)
  const [showConclusion, setShowConclusion] = useState(false)

  return (
    <div>
      <PageHeader
        eyebrow="Aktivitas • Pertemuan 1"
        title={scenario.title}
        description="Belajar dengan Discovery Learning: mengamati, bertanya, mengumpulkan data, lalu menyimpulkan."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Aktivitas', to: '/aktivitas/pertemuan-1' },
          { label: 'Pertemuan 1' },
        ]}
        actions={<Badge variant="accent">2 JP • 70 menit</Badge>}
      />

      <Card className="mb-4" variant="muted">
        <h2 className="flex items-center gap-2 text-sm font-extrabold text-primary">
          <AppIcon name="presentation" size={18} /> Rencana pembelajaran (untuk guru & siswa)
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-text-muted">
          Durasi mengikuti modul. Timer tidak memaksa; kerjakan dengan tempo yang nyaman.
        </p>
        <Accordion type="single" collapsible className="mt-2">
          {scenario.steps.map((step, index) => (
            <AccordionItem key={step.id} value={step.id} className="mb-1.5 bg-surface">
              <AccordionTrigger>
                <span className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-extrabold text-primary">
                    {index + 1}
                  </span>
                  <span className="min-w-0 truncate">{step.phase}</span>
                </span>
                <span className="ml-2 shrink-0 text-[11px] font-bold text-text-muted">{step.durationMinutes} mnt</span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-1 pl-4">
                  {step.description.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Card>

      <ol className="list-none">
        <DiscoveryStepCard step={1} phase="Stimulasi" durationMinutes={5}>
          <p className="text-sm leading-relaxed text-text">
            Amati ilustrasi desa dan kota berikut. Perhatikan bangunan, jalan, kendaraan, dan suasana
            alamnya.
          </p>
          <VillageCityIllustration className="mx-auto mt-2 max-w-lg" />
          <div className="mt-2 grid gap-1.5 text-xs sm:grid-cols-3">
            {[
              ['trees', 'Apa yang paling terlihat di desa?'],
              ['building', 'Apa yang paling terlihat di kota?'],
              ['bus', 'Mengapa keduanya terasa berbeda?'],
            ].map(([icon, text]) => (
              <p key={text} className="flex items-start gap-1.5 rounded-[var(--radius-sm)] bg-bg/70 p-2 font-semibold text-text-muted">
                <AppIcon name={icon as 'trees' | 'building' | 'bus'} size={14} className="mt-0.5 shrink-0 text-primary" />
                {text}
              </p>
            ))}
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={2} phase="Problem Statement" durationMinutes={3}>
          <p className="rounded-[var(--radius-md)] bg-primary-soft/60 p-3 text-sm leading-relaxed font-bold text-primary">
            “Mengapa mata pencaharian orang desa mayoritas bertani, sedangkan orang kota banyak
            bekerja di kantor dan pabrik?”
          </p>
          <p className="mt-2 text-xs text-text-muted">
            Pikirkan dulu jawabanmu. Nanti kamu akan menemukan buktinya saat mengelompokkan kartu.
          </p>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={3} phase="Data Collection" durationMinutes={17}>
          <p className="mb-2 text-sm leading-relaxed text-text">
            Kelompokkan setiap kartu ke wilayah yang paling sesuai. Setelah semua dijawab, tekan
            <strong> Periksa jawaban</strong>.
          </p>
          <ClassifyCards items={classifyItems} title="Kartu ciri & pekerjaan" onAllCorrect={() => setAllCorrect(true)} />
          {allCorrect && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-success">
              <AppIcon name="circle-check" size={15} /> Data berhasil dikumpulkan dengan tepat!
            </p>
          )}
        </DiscoveryStepCard>

        <DiscoveryStepCard step={4} phase="Data Processing" durationMinutes={12}>
          <p className="text-sm leading-relaxed text-text">
            Bandingkan hasil pengelompokanmu dengan tabel perbandingan desa-kota pada materi.
            Catat dua perbedaan lingkungan fisik dan dua perbedaan pekerjaan di buku catatanmu.
          </p>
          <Button asChild className="mt-2" size="sm">
            <Link to="/materi/perbandingan">
              Buka tabel perbandingan <AppIcon name="arrow-right" size={15} />
            </Link>
          </Button>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={5} phase="Verification" durationMinutes={10}>
          <p className="text-sm leading-relaxed text-text">
            Presentasikan hasil diskusi kelompokmu. Kelompok lain memberi tanggapan.
          </p>
          <ul className="mt-2 space-y-1 text-sm text-text-muted">
            {[
              'Sebutkan 2 ciri lingkungan desa dan 2 ciri lingkungan kota.',
              'Sebutkan contoh pekerjaan di masing-masing wilayah.',
              'Jelaskan alasan perbedaan jenis pekerjaannya.',
            ].map((item) => (
              <li key={item} className="flex gap-1.5">
                <AppIcon name="message" size={14} className="mt-1 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={6} phase="Generalization" durationMinutes={3}>
          <p className="text-sm leading-relaxed text-text">
            Apa kesimpulanmu tentang perbedaan karakteristik alam dan mata pencaharian desa-kota?
          </p>
          {showConclusion ? (
            <div className="mt-2 rounded-[var(--radius-md)] border border-success/30 bg-success-soft/60 p-3 text-sm leading-relaxed text-text">
              <p className="font-extrabold text-success">Kesimpulan</p>
              <p className="mt-1">
                Kondisi alam memengaruhi pekerjaan warga. Desa yang banyak lahan pertanian membuat
                warganya banyak bertani, beternak, atau melaut. Kota yang padat bangunan dan fasilitas
                membuat pekerjaan lebih beragam: kantor, pabrik, perdagangan, dan jasa.
              </p>
            </div>
          ) : (
            <Button size="sm" variant="outline" className="mt-2" onClick={() => setShowConclusion(true)}>
              <AppIcon name="eye" size={15} /> Tampilkan kesimpulan
            </Button>
          )}
        </DiscoveryStepCard>

        <DiscoveryStepCard step={7} phase="Penutup" durationMinutes={10} isLast>
          <p className="text-sm leading-relaxed text-text">
            Tugas rumah: tanyakan kepada orang tua atau wali, dari mana bahan makanan di rumahmu
            berasal. Catat ceritanya untuk didiskusikan pada pertemuan berikutnya.
          </p>
        </DiscoveryStepCard>
      </ol>

      <LessonFooter contentKey="aktivitas:pertemuan-1" nextTo="/materi/interdependensi" nextLabel="Materi interdependensi" />
    </div>
  )
}
