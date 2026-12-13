import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { Checkbox } from '@/components/ui/Checkbox'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/Accordion'
import { FlowChain } from '@/components/learning/FlowChain'
import { DiscoveryStepCard } from '@/components/learning/DiscoveryStepCard'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { scenarios } from '@/content/module'
import { studiKasusKotaPermata } from '@/content/lessons'

const scenario = scenarios[1]

const riceFlow = [
  { icon: 'sprout' as const, title: 'Sawah desa', description: 'Petani menanam dan merawat padi.' },
  { icon: 'wheat' as const, title: 'Panen', description: 'Gabah dikeringkan dan digiling.' },
  { icon: 'route' as const, title: 'Truk', description: 'Beras, cabai, sayur dibawa ke kota.' },
  { icon: 'store' as const, title: 'Pasar induk', description: 'Pedagang membeli dalam jumlah besar.' },
  { icon: 'shopping-bag' as const, title: 'Supermarket', description: 'Warga kota membeli kebutuhan harian.' },
]

const galleryChecklist = [
  'Diagram menunjukkan arah desa → kota dan kota → desa.',
  'Setiap panah diberi contoh barang atau jasa.',
  'Semua anggota kelompok mendapat peran saat presentasi.',
  'Tanggapan dari kelompok lain dicatat.',
]

export function ActivityMeeting2Page() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [showConclusion, setShowConclusion] = useState(false)
  const checkedCount = galleryChecklist.filter((item) => checked[item]).length

  return (
    <div>
      <PageHeader
        eyebrow="Aktivitas • Pertemuan 2"
        title={scenario.title}
        description="Telusuri alur barang dari desa ke kota dan sebaliknya, lalu tunjukkan hasilnya lewat gallery walk."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Aktivitas', to: '/aktivitas/pertemuan-1' },
          { label: 'Pertemuan 2' },
        ]}
        actions={<Badge variant="accent">2 JP • 70 menit</Badge>}
      />

      <Card className="mb-4" variant="muted">
        <h2 className="flex items-center gap-2 text-sm font-extrabold text-primary">
          <AppIcon name="presentation" size={18} /> Rencana pembelajaran
        </h2>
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
        <DiscoveryStepCard step={1} phase="Stimulasi" durationMinutes={4}>
          <p className="mb-2 text-sm leading-relaxed text-text">
            Ikuti alur beras dari sawah di desa sampai rak supermarket di kota.
          </p>
          <FlowChain steps={riceFlow} label="Alur distribusi beras dari desa ke kota" />
        </DiscoveryStepCard>

        <DiscoveryStepCard step={2} phase="Problem Statement" durationMinutes={2}>
          <p className="rounded-[var(--radius-md)] bg-primary-soft/60 p-3 text-sm leading-relaxed font-bold text-primary">
            “Apa yang terjadi jika desa tidak lagi menyuplai makanan ke kota, atau kota tidak
            menyuplai mesin ke desa?”
          </p>
          <div className="mt-2 grid gap-1.5 text-xs sm:grid-cols-2">
            <p className="rounded-[var(--radius-sm)] border border-border p-2 text-text-muted">
              <strong className="text-primary">Jika desa berhenti:</strong> kota kehilangan pasokan
              pangan segar.
            </p>
            <p className="rounded-[var(--radius-sm)] border border-border p-2 text-text-muted">
              <strong className="text-primary">Jika kota berhenti:</strong> desa kesulitan pupuk,
              mesin, pakaian, dan layanan kesehatan rujukan.
            </p>
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={3} phase="Data Collection" durationMinutes={6}>
          <p className="text-sm leading-relaxed text-text">
            Baca materi tentang interaksi desa-kota, lalu perhatikan contoh barang yang mengalir dua
            arah.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <Link to="/materi/interdependensi">
                <AppIcon name="book-open" size={15} /> Baca materi interdependensi
              </Link>
            </Button>
            <Button asChild size="sm" variant="ghost">
              <Link to="/glosarium">
                <AppIcon name="library" size={15} /> Glosarium
              </Link>
            </Button>
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={4} phase="Data Processing" durationMinutes={10}>
          <p className="text-sm leading-relaxed text-text">
            Diskusikan studi kasus <strong>Kota Permata dan Desa Hijau</strong>, lalu susun alur
            ketergantungan desa-kota di buku catatan atau papan tulis kelompokmu.
          </p>
          <blockquote className="mt-2 rounded-[var(--radius-md)] border-l-4 border-accent bg-bg/70 p-3 text-sm leading-relaxed text-text-muted italic">
            “{studiKasusKotaPermata.text}”
          </blockquote>
          <Button asChild className="mt-2" size="sm">
            <Link to="/materi/interdependensi">
              Bandingkan dengan materi <AppIcon name="arrow-right" size={15} />
            </Link>
          </Button>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={5} phase="Verification" durationMinutes={12}>
          <p className="text-sm leading-relaxed text-text">
            Pajang diagram ketergantungan kelompokmu, lalu lakukan gallery walk. Centang hal yang
            sudah kelompokmu lakukan.
          </p>
          <fieldset className="mt-2">
            <legend className="sr-only">Daftar periksa gallery walk</legend>
            <div className="space-y-1.5">
              {galleryChecklist.map((item, index) => {
                const checkboxId = `gallery-check-${index}`
                return (
                  <div
                    key={item}
                    className="flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] border border-border px-3 py-2 text-sm text-text transition hover:border-primary/40"
                  >
                    <Checkbox
                      id={checkboxId}
                      checked={Boolean(checked[item])}
                      onCheckedChange={() =>
                        setChecked((current) => ({ ...current, [item]: !current[item] }))
                      }
                    />
                    <label htmlFor={checkboxId} className="min-w-0 cursor-pointer">
                      {item}
                    </label>
                  </div>
                )
              })}
            </div>
          </fieldset>
          <p className="mt-1.5 text-xs font-bold text-text-muted">
            {checkedCount}/{galleryChecklist.length} dilakukan
          </p>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={6} phase="Generalization" durationMinutes={3}>
          <p className="text-sm leading-relaxed text-text">
            Mengapa desa dan kota tidak bisa berdiri sendiri?
          </p>
          {showConclusion ? (
            <div className="mt-2 rounded-[var(--radius-md)] border border-success/30 bg-success-soft/60 p-3 text-sm leading-relaxed text-text">
              <p className="font-extrabold text-success">Kesimpulan</p>
              <p className="mt-1">
                Desa dan kota saling membutuhkan (interdependensi). Desa menyediakan pangan, bahan
                baku, dan tenaga kerja. Kota menyediakan barang industri, teknologi pertanian, serta
                fasilitas kesehatan dan pendidikan. Hubungan ini saling melengkapi.
              </p>
            </div>
          ) : (
            <Button size="sm" variant="outline" className="mt-2" onClick={() => setShowConclusion(true)}>
              <AppIcon name="eye" size={15} /> Tampilkan kesimpulan
            </Button>
          )}
        </DiscoveryStepCard>

        <DiscoveryStepCard step={7} phase="Evaluasi Sumatif" durationMinutes={20}>
          <p className="text-sm leading-relaxed text-text">
            Saatnya menguji pemahaman. Kerjakan 10 pilihan ganda dan 2 uraian secara mandiri. Jawaban
            tersimpan otomatis; baca kembali sebelum mengirim.
          </p>
          <Button asChild className="mt-2" size="sm" variant="secondary">
            <Link to="/evaluasi">
              <AppIcon name="target" size={15} /> Buka evaluasi
            </Link>
          </Button>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={8} phase="Penutup" durationMinutes={5} isLast>
          <p className="text-sm leading-relaxed text-text">
            Tuliskan refleksimu: apa yang paling menarik, dan bagian mana yang masih ingin kamu
            pelajari lagi?
          </p>
          <Button asChild size="sm" variant="outline" className="mt-2">
            <Link to="/refleksi">
              <AppIcon name="notebook" size={15} /> Isi refleksi
            </Link>
          </Button>
        </DiscoveryStepCard>
      </ol>

      <LessonFooter contentKey="aktivitas:pertemuan-2" nextTo="/evaluasi" nextLabel="Kerjakan evaluasi" />
    </div>
  )
}
