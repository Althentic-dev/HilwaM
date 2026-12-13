import { Input, Label } from '@/components/ui/FormControls'

interface IdentityFieldsProps {
  fields: readonly string[]
  values: Record<string, string>
  onChange: (key: string, value: string) => void
  disabled?: boolean
}

function slugify(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function IdentityFields({ fields, values, onChange, disabled }: IdentityFieldsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {fields.map((field) => {
        if (field === 'Anggota') {
          return (
            <fieldset key={field} className="sm:col-span-2">
              <legend className="mb-1.5 text-sm font-bold text-text">Anggota Kelompok</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[1, 2, 3, 4].map((index) => (
                  <div key={index}>
                    <Label htmlFor={`anggota-${index}`} className="sr-only">
                      Anggota {index}
                    </Label>
                    <Input
                      id={`anggota-${index}`}
                      value={values[`identity.anggota${index}`] ?? ''}
                      onChange={(event) => onChange(`identity.anggota${index}`, event.target.value)}
                      placeholder={`Anggota ${index}`}
                      disabled={disabled}
                      maxLength={80}
                    />
                  </div>
                ))}
              </div>
            </fieldset>
          )
        }
        const key = `identity.${slugify(field)}`
        return (
          <div key={field}>
            <Label htmlFor={key} className="mb-1.5 block">
              {field}
            </Label>
            <Input
              id={key}
              value={values[key] ?? ''}
              onChange={(event) => onChange(key, event.target.value)}
              placeholder={field === 'Kelas / Tanggal' ? 'IV / 13 Desember 2026' : field}
              disabled={disabled}
              maxLength={120}
            />
          </div>
        )
      })}
    </div>
  )
}
