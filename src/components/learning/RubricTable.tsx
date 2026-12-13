import type { RubricRow } from '@/types'
import { Card } from '@/components/ui/Card'

interface RubricTableProps {
  title: string
  rows: RubricRow[]
}

export function RubricTable({ title, rows }: RubricTableProps) {
  return (
    <Card className="min-w-0" padded={false}>
      <h3 className="border-b border-border/70 px-4 py-3 text-sm font-extrabold text-primary">{title}</h3>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full table-fixed border-collapse text-left text-xs">
          <thead>
            <tr className="bg-surface-muted/60 text-text">
              <th scope="col" className="w-[20%] px-3 py-2 font-extrabold">
                Aspek
              </th>
              <th scope="col" className="w-[27%] px-3 py-2 font-extrabold">
                Sangat Baik (4)
              </th>
              <th scope="col" className="w-[27%] px-3 py-2 font-extrabold">
                Baik (3)
              </th>
              <th scope="col" className="w-[26%] px-3 py-2 font-extrabold">
                Cukup / Perlu Bimbingan (2/1)
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.aspect} className={index % 2 ? 'bg-bg/40' : 'bg-surface'}>
                <th scope="row" className="px-3 py-2.5 align-top font-extrabold text-primary">
                  {row.aspect}
                </th>
                {row.levels.map((level) => (
                  <td key={level.score} className="px-3 py-2.5 align-top leading-relaxed text-text-muted">
                    {level.description}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-2 p-3 sm:hidden">
        {rows.map((row) => (
          <div key={row.aspect} className="rounded-[var(--radius-sm)] border border-border/70 bg-bg/40 p-2.5">
            <p className="text-xs font-extrabold text-primary">{row.aspect}</p>
            <ul className="mt-1 space-y-1">
              {row.levels.map((level) => (
                <li key={level.score} className="text-[11px] leading-snug text-text-muted">
                  <strong className="text-text">
                    {level.score} ({level.label}):
                  </strong>{' '}
                  {level.description}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  )
}
