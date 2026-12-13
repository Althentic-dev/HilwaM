import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import { AppIcon } from '@/components/ui/AppIcon'

export const Drawer = DialogPrimitive.Root
export const DrawerTrigger = DialogPrimitive.Trigger
export const DrawerClose = DialogPrimitive.Close

interface DrawerContentProps extends ComponentProps<typeof DialogPrimitive.Content> {
  side?: 'left' | 'right' | 'bottom'
  title: string
}

export function DrawerContent({
  className,
  children,
  side = 'left',
  title,
  ...props
}: DrawerContentProps) {
  const sideClasses = {
    left: 'left-0 top-0 h-dvh w-[86vw] max-w-sm border-r data-[state=open]:animate-[slide-in-left_200ms_ease-out]',
    right:
      'right-0 top-0 h-dvh w-[86vw] max-w-sm border-l data-[state=open]:animate-[slide-in-right_200ms_ease-out]',
    bottom:
      'inset-x-0 bottom-0 max-h-[85dvh] w-full rounded-t-[var(--radius-xl)] border-t data-[state=open]:animate-in',
  }

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[var(--color-overlay)] backdrop-blur-[2px]" />
      <DialogPrimitive.Content
        className={cn(
          'fixed z-50 overflow-y-auto border-border bg-surface p-5 shadow-popover focus:outline-none',
          sideClasses[side],
          className,
        )}
        {...props}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <DialogPrimitive.Title className="text-lg font-extrabold text-primary">
            {title}
          </DialogPrimitive.Title>
          <DialogPrimitive.Close
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-text-muted transition hover:bg-surface-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            aria-label="Tutup menu"
          >
            <AppIcon name="x" size={20} />
          </DialogPrimitive.Close>
        </div>
        <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
