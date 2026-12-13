import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { useGameSound } from '@/hooks/useGameSound'
import { cn } from '@/lib/utils'

export function SoundToggle({ className }: { className?: string }) {
  const { enabled, toggle } = useGameSound()
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggle}
      aria-pressed={enabled}
      className={cn(className)}
      leftIcon={<AppIcon name={enabled ? 'volume' : 'volume-off'} size={15} />}
    >
      Suara: {enabled ? 'nyala' : 'mati'}
    </Button>
  )
}
