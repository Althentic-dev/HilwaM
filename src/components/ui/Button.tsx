import { Slot } from '@radix-ui/react-slot'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AppIcon } from '@/components/ui/AppIcon'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-surface shadow-[0_4px_0_var(--color-primary-strong)] hover:bg-primary-strong active:translate-y-px active:shadow-none',
  secondary:
    'bg-accent text-primary-strong shadow-[0_4px_0_var(--color-accent-hover)] hover:bg-accent-hover active:translate-y-px active:shadow-none',
  outline:
    'border-2 border-primary/25 bg-surface text-primary hover:border-primary hover:bg-primary-soft/60',
  ghost: 'bg-transparent text-primary hover:bg-primary-soft',
  destructive:
    'bg-danger text-white shadow-[0_4px_0_#8f352f] hover:brightness-95 active:translate-y-px active:shadow-none',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-3.5 text-sm',
  md: 'min-h-11 px-5 text-[15px]',
  lg: 'min-h-13 px-6 text-base',
  icon: 'h-11 w-11 shrink-0 p-0',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  asChild?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  asChild = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] font-bold tracking-[0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-150 select-none',
    'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
    'disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )

  if (asChild) {
    return (
      <Slot className={classes} {...props}>
        {children}
      </Slot>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <AppIcon name="loader" size={18} className="animate-spin" /> : leftIcon}
      {children}
      {rightIcon}
    </button>
  )
}
