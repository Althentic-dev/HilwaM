import type { ReactNode } from 'react'
import { TooltipProvider } from '@/components/ui/Tooltip'
import { ToastProvider } from '@/components/ui/Toast'
import { ProfileProvider } from '@/app/ProfileProvider'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <TooltipProvider delayDuration={250}>
        <ProfileProvider>{children}</ProfileProvider>
      </TooltipProvider>
    </ToastProvider>
  )
}
