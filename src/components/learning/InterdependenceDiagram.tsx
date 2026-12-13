import { interdependensi } from '@/content/lessons'
import { AppIcon } from '@/components/ui/AppIcon'

export function InterdependenceDiagram() {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
      <section
        aria-labelledby="village-to-city"
        className="rounded-[var(--radius-lg)] border-2 border-primary/15 bg-surface p-4"
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-primary">
            <AppIcon name="trees" size={19} />
          </span>
          <div>
            <h3 id="village-to-city" className="text-sm font-extrabold text-primary">
              {interdependensi.villageToCity.title}
            </h3>
            <p className="text-xs font-semibold text-text-muted">{interdependensi.villageToCity.subtitle}</p>
          </div>
        </div>
        <ul className="space-y-1.5 text-sm text-text">
          {interdependensi.villageToCity.items.map((item) => (
            <li key={item} className="flex gap-1.5">
              <AppIcon name="wheat" size={15} className="mt-0.5 shrink-0 text-success" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex items-center justify-center sm:flex-col" aria-hidden>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary-strong shadow-sm">
          <AppIcon name="arrow-right" size={20} className="rotate-90 sm:rotate-0" />
        </span>
        <span className="mx-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary-strong shadow-sm sm:mx-0 sm:mt-2">
          <AppIcon name="arrow-left" size={20} className="rotate-90 sm:rotate-0" />
        </span>
      </div>

      <section
        aria-labelledby="city-to-village"
        className="rounded-[var(--radius-lg)] border-2 border-primary/15 bg-surface p-4"
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-[var(--color-warning)]">
            <AppIcon name="building" size={19} />
          </span>
          <div>
            <h3 id="city-to-village" className="text-sm font-extrabold text-primary">
              {interdependensi.cityToVillage.title}
            </h3>
            <p className="text-xs font-semibold text-text-muted">{interdependensi.cityToVillage.subtitle}</p>
          </div>
        </div>
        <ul className="space-y-1.5 text-sm text-text">
          {interdependensi.cityToVillage.items.map((item) => (
            <li key={item} className="flex gap-1.5">
              <AppIcon name="factory" size={15} className="mt-0.5 shrink-0 text-[var(--color-warning)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
