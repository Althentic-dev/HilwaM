import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '@/app/profile-context'
import { useAutosave } from '@/hooks/useAutosave'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input, Label } from '@/components/ui/FormControls'
import { AppIcon } from '@/components/ui/AppIcon'
import { SaveStatus } from '@/components/ui/SaveStatus'
import { useToast } from '@/components/ui/Toast'
import { moduleInfo } from '@/content/module'

export function HomeStartCard() {
  const { profile, saveProfile } = useProfile()
  const navigate = useNavigate()
  const { toast } = useToast()
  const [draftName, setDraftName] = useState<string | null>(null)
  const [starting, setStarting] = useState(false)
  const name = draftName ?? profile?.displayName ?? ''

  const autosave = useAutosave(
    name.trim(),
    async (value) => {
      if (!profile || !value) return
      await saveProfile({ displayName: value, classLabel: profile.classLabel })
    },
    { enabled: Boolean(profile) && name.trim().length > 0, delay: 800 },
  )

  const start = async () => {
    const trimmed = name.trim()
    if (!profile || !trimmed) return
    setStarting(true)
    try {
      if (trimmed !== profile.displayName) {
        await saveProfile({ displayName: trimmed, classLabel: profile.classLabel })
      }
      navigate('/belajar')
    } catch (error) {
      toast({
        title: 'Nama belum tersimpan',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setStarting(false)
    }
  }

  return (
    <Card variant="lesson" className="mx-auto max-w-2xl text-center">
      <h2 className="text-xl font-extrabold text-primary sm:text-2xl">Siapa namamu, petualang?</h2>
      <Label htmlFor="home-name" className="sr-only">
        Nama petualang
      </Label>
      <Input
        id="home-name"
        value={name}
        onChange={(event) => setDraftName(event.target.value)}
        maxLength={40}
        placeholder="Tulis namamu"
        autoComplete="nickname"
        disabled={!profile}
        className="mx-auto mt-3 max-w-md border-accent text-center text-base font-bold sm:text-lg"
      />
      <SaveStatus
        state={autosave.state}
        error={autosave.error}
        onRetry={autosave.retry}
        className="mt-1.5 justify-center"
      />

      <Button
        size="lg"
        onClick={() => void start()}
        loading={starting}
        disabled={!profile || !name.trim()}
        className="mt-3 w-full max-w-xs tracking-wide"
      >
        <AppIcon name="rocket" size={18} />
        MULAI PETUALANGAN
      </Button>

      <div className="mt-4 space-y-0.5 text-xs leading-relaxed text-text-muted sm:text-sm">
        <p className="font-bold text-primary">IPAS Fase B, Kelas IV SD, Semester 1</p>
        <p>
          Topik: <strong className="text-text">{moduleInfo.topic}</strong>
        </p>
        <p>Penyusun: {moduleInfo.author}</p>
      </div>
    </Card>
  )
}
