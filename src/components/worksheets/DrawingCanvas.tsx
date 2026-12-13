import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { cn } from '@/lib/utils'

const CANVAS_WIDTH = 1000
const CANVAS_HEIGHT = 620
const BACKGROUND = '#FFFCF5'

const COLORS = ['#104C3B', '#E9B949', '#B64B43', '#547C91', '#6B4F2A', '#1E2924']
const WIDTHS = [
  { value: 4, label: 'Tipis' },
  { value: 8, label: 'Sedang' },
  { value: 14, label: 'Tebal' },
]

interface Point {
  x: number
  y: number
}

interface Stroke {
  tool: 'pen' | 'eraser'
  color: string
  width: number
  points: Point[]
}

interface DrawingCanvasProps {
  value?: string
  onChange: (dataUrl: string) => void
  disabled?: boolean
}

export function DrawingCanvas({ value, onChange, disabled }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const strokesRef = useRef<Stroke[]>([])
  const drawingRef = useRef<Stroke | null>(null)
  const baseImageRef = useRef<HTMLImageElement | null>(null)
  const initialValueRef = useRef(value)
  const [strokeCount, setStrokeCount] = useState(0)
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen')
  const [color, setColor] = useState(COLORS[0])
  const [width, setWidth] = useState(8)
  const [clearOpen, setClearOpen] = useState(false)

  const render = useCallback((strokes: Stroke[]) => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    context.fillStyle = BACKGROUND
    context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

    // Header strip
    context.fillStyle = '#DCE9DF'
    context.fillRect(0, 0, CANVAS_WIDTH, 68)
    context.fillStyle = '#104C3B'
    context.font = '800 28px "Nunito Sans", sans-serif'
    context.textAlign = 'left'
    context.fillText('DESA', 26, 44)
    context.textAlign = 'right'
    context.fillText('KOTA', CANVAS_WIDTH - 26, 44)
    context.textAlign = 'left'

    // Soft background hints
    context.fillStyle = '#F4EFE4'
    context.fillRect(0, 68, CANVAS_WIDTH, CANVAS_HEIGHT - 68)
    context.strokeStyle = '#E4DCCB'
    context.setLineDash([14, 12])
    context.beginPath()
    context.moveTo(CANVAS_WIDTH / 2, 68)
    context.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT)
    context.stroke()
    context.setLineDash([])

    // Sky and ground guides
    context.fillStyle = '#E9B949'
    context.globalAlpha = 0.25
    context.beginPath()
    context.arc(120, 130, 38, 0, Math.PI * 2)
    context.fill()
    context.globalAlpha = 1
    context.strokeStyle = '#C9C1AE'
    context.lineWidth = 2
    context.beginPath()
    context.moveTo(0, 500)
    context.lineTo(CANVAS_WIDTH, 500)
    context.stroke()

    if (baseImageRef.current) {
      context.drawImage(baseImageRef.current, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
    }

    for (const stroke of strokes) {
      context.strokeStyle = stroke.color
      context.lineWidth = stroke.width
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.beginPath()
      stroke.points.forEach((point, index) => {
        if (index === 0) context.moveTo(point.x, point.y)
        else context.lineTo(point.x, point.y)
      })
      if (stroke.points.length === 1) {
        const point = stroke.points[0]
        context.lineTo(point.x + 0.1, point.y + 0.1)
      }
      context.stroke()
    }
  }, [])

  useEffect(() => {
    render([])
    const initial = initialValueRef.current
    if (initial && initial.startsWith('data:image/')) {
      const image = new Image()
      image.onload = () => {
        baseImageRef.current = image
        render(strokesRef.current)
      }
      image.src = initial
    }
  }, [render])

  const exportImage = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    onChange(canvas.toDataURL('image/webp', 0.82))
  }, [onChange])

  const getPoint = (event: ReactPointerEvent<HTMLCanvasElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (disabled) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = getPoint(event)
    drawingRef.current = {
      tool,
      color: tool === 'eraser' ? BACKGROUND : color,
      width: tool === 'eraser' ? 30 : width,
      points: [point],
    }
    const context = canvasRef.current?.getContext('2d')
    if (context) {
      context.fillStyle = drawingRef.current.color
      context.beginPath()
      context.arc(point.x, point.y, drawingRef.current.width / 2, 0, Math.PI * 2)
      context.fill()
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const stroke = drawingRef.current
    if (!stroke || disabled) return
    const point = getPoint(event)
    const previous = stroke.points[stroke.points.length - 1]
    stroke.points.push(point)
    const context = canvasRef.current?.getContext('2d')
    if (context) {
      context.strokeStyle = stroke.color
      context.lineWidth = stroke.width
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.beginPath()
      context.moveTo(previous.x, previous.y)
      context.lineTo(point.x, point.y)
      context.stroke()
    }
  }

  const finishStroke = () => {
    const stroke = drawingRef.current
    drawingRef.current = null
    if (!stroke) return
    const next = [...strokesRef.current, stroke]
    strokesRef.current = next
    setStrokeCount(next.length)
    render(next)
    exportImage()
  }

  const undo = () => {
    const next = strokesRef.current.slice(0, -1)
    strokesRef.current = next
    setStrokeCount(next.length)
    render(next)
    exportImage()
  }

  const clear = () => {
    baseImageRef.current = null
    strokesRef.current = []
    setStrokeCount(0)
    render([])
    onChange('')
  }

  return (
    <div className="min-w-0">
      <div className="mb-2 flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Alat menggambar">
        <div className="flex items-center gap-1 rounded-full bg-surface-muted/70 p-1">
          <button
            type="button"
            aria-pressed={tool === 'pen'}
            aria-label="Alat pena"
            onClick={() => setTool('pen')}
            disabled={disabled}
            className={cn(
              'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition',
              tool === 'pen' ? 'bg-primary text-surface' : 'text-text-muted hover:text-primary',
            )}
          >
            <AppIcon name="pencil" size={17} />
          </button>
          <button
            type="button"
            aria-pressed={tool === 'eraser'}
            aria-label="Alat penghapus"
            onClick={() => setTool('eraser')}
            disabled={disabled}
            className={cn(
              'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition',
              tool === 'eraser' ? 'bg-primary text-surface' : 'text-text-muted hover:text-primary',
            )}
          >
            <AppIcon name="eraser" size={17} />
          </button>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Warna">
          {COLORS.map((option) => (
            <button
              key={option}
              type="button"
              aria-label={`Warna ${option}`}
              aria-pressed={color === option}
              onClick={() => {
                setColor(option)
                setTool('pen')
              }}
              disabled={disabled}
              className={cn(
                'h-9 w-9 cursor-pointer rounded-full border-2 transition',
                color === option ? 'border-primary ring-2 ring-accent' : 'border-surface',
              )}
              style={{ backgroundColor: option }}
            />
          ))}
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Ketebalan">
          {WIDTHS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={width === option.value}
              onClick={() => setWidth(option.value)}
              disabled={disabled}
              className={cn(
                'inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-bold transition',
                width === option.value
                  ? 'bg-primary text-surface'
                  : 'bg-surface-muted/70 text-text-muted hover:text-primary',
              )}
            >
              <span
                className="inline-block rounded-full bg-current"
                style={{ width: option.value + 2, height: option.value + 2 }}
                aria-hidden
              />
              {option.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={undo}
            disabled={disabled || strokeCount === 0}
            leftIcon={<AppIcon name="undo" size={15} />}
          >
            Urungkan
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setClearOpen(true)}
            disabled={disabled || strokeCount === 0}
            leftIcon={<AppIcon name="trash" size={15} />}
          >
            Hapus
          </Button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        onPointerLeave={(event) => {
          if (event.buttons === 0) finishStroke()
        }}
        aria-label="Kanvas menggambar suasana desa dan kota. Gunakan mouse, jari, atau stylus. Jika sulit, isi deskripsi teks di bawah."
        className={cn(
          'h-auto w-full touch-none rounded-[var(--radius-md)] border-2 border-border bg-surface shadow-inner',
          disabled ? 'cursor-not-allowed opacity-70' : 'cursor-crosshair',
        )}
      />
      <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-snug text-text-muted">
        <AppIcon name="info" size={13} className="mt-0.5 shrink-0" />
        Alternatif aksesibilitas: jika menggambar dengan mouse/sentuhan sulit, tulis deskripsi karyamu pada
        kolom teks di bawah. Keduanya tersimpan di perangkat ini.
      </p>

      <ConfirmDialog
        open={clearOpen}
        onOpenChange={setClearOpen}
        title="Hapus seluruh gambar?"
        description="Semua goresan pada kanvas akan dihapus. Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Ya, hapus"
        destructive
        onConfirm={() => {
          clear()
          setClearOpen(false)
        }}
      />
    </div>
  )
}
