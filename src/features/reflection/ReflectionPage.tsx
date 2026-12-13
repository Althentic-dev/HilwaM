import { useEffect, useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { Field, Textarea } from '@/components/ui/FormControls'
import { SaveStatus } from '@/components/ui/SaveStatus'
import { LoadingSkeleton } from '@/components/ui/States'
import { AppIcon } from '@/components/ui/AppIcon'
import { useProfile } from '@/app/profile-context'
import { useAutosave } from '@/hooks/useAutosave'
import { getReflection, saveReflection } from '@/db/repositories/reflections'
import { markContentCompleted } from '@/db/repositories/progress'
import { refleksiGuru, refleksiSiswa } from '@/content/module'

interface ReflectionFormProps {
  reflectionKey: string
  questions: string[]
  markJourneyComplete?: boolean
}

function ReflectionForm({ reflectionKey, questions, markJourneyComplete }: ReflectionFormProps) {
  const { profile } = useProfile()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!profile) return
    let cancelled = false
    getReflection(profile.id, reflectionKey)
      .then((record) => {
        if (!cancelled) setAnswers(record?.answers ?? {})
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [profile, reflectionKey])

  const autosave = useAutosave(
    answers,
    async (value) => {
      if (!profile) return
      await saveReflection({ profileId: profile.id, reflectionKey, answers: value })
      const allFilled = questions.every((_, index) => (value[`q${index}`] ?? '').trim().length > 0)
      if (markJourneyComplete && allFilled) {
        await markContentCompleted(profile.id, 'refleksi')
      }
    },
    { enabled: !loading && Boolean(profile) },
  )

  if (loading) {
    return (
      <Card>
        <LoadingSkeleton lines={4} />
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {questions.map((question, index) => {
        const key = `q${index}`
        const value = answers[key] ?? ''
        return (
          <Field key={key} label={`${index + 1}. ${question}`} hint={`${value.length}/1000 karakter`}>
            {({ id, describedBy }) => (
              <Textarea
                id={id}
                aria-describedby={describedBy}
                value={value}
                onChange={(event) => setAnswers((current) => ({ ...current, [key]: event.target.value }))}
                maxLength={1000}
                placeholder="Tulis jawabanmu…"
              />
            )}
          </Field>
        )
      })}
      <SaveStatus state={autosave.state} error={autosave.error} onRetry={autosave.retry} />
    </div>
  )
}

export function ReflectionPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Setelah belajar"
        title="Refleksi"
        description="Luangkan waktu sebentar untuk memikirkan apa yang sudah kamu pelajari."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Refleksi' }]}
      />

      <Card className="mb-3" variant="muted">
        <p className="flex items-start gap-2 text-sm leading-relaxed text-text">
          <AppIcon name="notebook" size={18} className="mt-0.5 shrink-0 text-primary" />
          Refleksi membantu kamu menyadari kemajuan. Jawabanmu tersimpan otomatis di perangkat
          ini dan tidak dikirim ke mana pun.
        </p>
      </Card>

      <Tabs defaultValue="siswa">
        <TabsList aria-label="Jenis refleksi">
          <TabsTrigger value="siswa">
            <AppIcon name="user" size={15} /> Refleksi Siswa
          </TabsTrigger>
          <TabsTrigger value="guru">
            <AppIcon name="graduation" size={15} /> Refleksi Guru
          </TabsTrigger>
        </TabsList>
        <TabsContent value="siswa">
          <Card>
            <ReflectionForm reflectionKey="student" questions={refleksiSiswa} markJourneyComplete />
          </Card>
        </TabsContent>
        <TabsContent value="guru">
          <Card>
            <ReflectionForm reflectionKey="teacher" questions={refleksiGuru} />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
