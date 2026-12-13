import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/FormControls'
import { AppIcon } from '@/components/ui/AppIcon'
import { EmptyState } from '@/components/ui/States'
import { glossary, daftarPustaka } from '@/content/glossary'

export function GlossaryPage() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return glossary
    return glossary.filter(
      (entry) =>
        entry.term.toLowerCase().includes(normalized) ||
        entry.definition.toLowerCase().includes(normalized),
    )
  }, [query])

  return (
    <div>
      <PageHeader
        eyebrow="Kamus kecil"
        title="Glosarium"
        description="Istilah penting yang muncul dalam materi desa dan kota."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Glosarium' }]}
        actions={<span className="text-xs font-bold text-text-muted">{glossary.length} istilah</span>}
      />

      <div className="relative mb-4">
        <AppIcon
          name="search"
          size={17}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-muted"
        />
        <label htmlFor="glossary-search" className="sr-only">
          Cari istilah
        </label>
        <Input
          id="glossary-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari istilah, misalnya: urbanisasi…"
          className="pl-9"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="search"
          title="Istilah tidak ditemukan"
          description={`Tidak ada hasil untuk “${query}”. Coba kata lain.`}
        />
      ) : (
        <dl className="grid gap-2.5 sm:grid-cols-2">
          {filtered.map((entry, index) => (
            <div
              key={entry.term}
              className="min-w-0 rounded-[var(--radius-md)] border border-border/70 bg-surface p-4 shadow-card"
            >
              <dt className="flex items-center gap-2 text-sm font-extrabold text-primary">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs text-[var(--color-warning)]">
                  {index + 1}
                </span>
                {entry.term}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-text-muted">{entry.definition}</dd>
            </div>
          ))}
        </dl>
      )}

      <Card className="mt-6" variant="muted">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="library" size={18} /> Daftar Pustaka
        </h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-text-muted">
          {daftarPustaka.map((reference) => (
            <li key={reference}>{reference}</li>
          ))}
        </ol>
      </Card>
    </div>
  )
}
