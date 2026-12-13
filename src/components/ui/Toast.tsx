import * as ToastPrimitive from '@radix-ui/react-toast'
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AppIcon } from '@/components/ui/AppIcon'

type ToastVariant = 'default' | 'success' | 'error' | 'warning'

interface ToastItem {
  id: number
  title: string
  description?: string
  variant: ToastVariant
}

interface ToastContextValue {
  toast: (input: { title: string; description?: string; variant?: ToastVariant }) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const variantStyles: Record<ToastVariant, string> = {
  default: 'border-border bg-surface text-text',
  success: 'border-success/30 bg-success-soft text-success',
  error: 'border-danger/30 bg-danger-soft text-danger',
  warning: 'border-accent/40 bg-accent-soft text-warning',
}

const variantIcons = {
  default: 'info',
  success: 'circle-check',
  error: 'circle-alert',
  warning: 'alert-triangle',
} as const

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const toast = useCallback<ToastContextValue['toast']>(({ title, description, variant = 'default' }) => {
    setItems((current) => [...current.slice(-3), { id: Date.now() + Math.random(), title, description, variant }])
  }, [])

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider swipeDirection="right" duration={4500}>
        {children}
        {items.map((item) => (
          <ToastPrimitive.Root
            key={item.id}
            onOpenChange={(open) => {
              if (!open) setItems((current) => current.filter((entry) => entry.id !== item.id))
            }}
            className={cn(
              'flex w-full items-start gap-3 rounded-[var(--radius-md)] border-2 p-3.5 shadow-popover data-[state=open]:animate-in',
              variantStyles[item.variant],
            )}
          >
            <AppIcon name={variantIcons[item.variant]} size={20} className="mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <ToastPrimitive.Title className="text-sm font-extrabold">{item.title}</ToastPrimitive.Title>
              {item.description && (
                <ToastPrimitive.Description className="mt-0.5 text-xs leading-relaxed opacity-90">
                  {item.description}
                </ToastPrimitive.Description>
              )}
            </div>
            <ToastPrimitive.Close
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full opacity-70 transition hover:bg-black/5 hover:opacity-100"
              aria-label="Tutup notifikasi"
            >
              <AppIcon name="x" size={16} />
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport className="fixed right-3 bottom-3 z-[100] flex max-h-dvh w-[calc(100vw-1.5rem)] flex-col gap-2 sm:right-4 sm:bottom-4 sm:w-96" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast harus dipakai di dalam ToastProvider')
  return context
}
