import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { panel } from './ui'

interface Row {
  id: number
  name: string
  hours: string
  rate: string
}

const START: Row[] = [
  { id: 1, name: 'Curs de grup', hours: '40', rate: '100' },
  { id: 2, name: 'Oră privată', hours: '10', rate: '160' },
  { id: 3, name: 'Repetiție', hours: '6', rate: '90' },
]

const num = (v: string) => {
  const n = Number(v.replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : 0
}
const lei = (v: number) => `${v.toLocaleString('ro-RO', { maximumFractionDigits: 2 })} lei`

const input =
  'w-full rounded-xl border border-ink/[.12] bg-white px-3 py-2.5 text-base text-ink outline-none transition-shadow placeholder:text-ink-muted focus:border-primary focus:ring-2 focus:ring-primary/25'

/** Everything stays in the browser: nothing is sent or stored. */
export default function PayCalculator() {
  const [rows, setRows] = useState<Row[]>(START)
  const [nextId, setNextId] = useState(START.length + 1)

  const set = (id: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  const sums = rows.map((r) => num(r.hours) * num(r.rate))
  const total = sums.reduce((t, s) => t + s, 0)
  const hours = rows.reduce((t, r) => t + num(r.hours), 0)

  return (
    <div className={`${panel} p-[clamp(18px,3vw,30px)]`}>
      <div className="mb-3 grid grid-cols-[1fr_88px_96px_104px_32px] gap-2 text-[11px] font-semibold uppercase tracking-[.1em] text-ink-muted max-[640px]:hidden">
        <span>Activitate</span><span>Ore în lună</span><span>Tarif (lei/h)</span><span className="text-right">Sumă</span><span />
      </div>
      <div className="space-y-3">
        {rows.map((r, i) => (
          <div key={r.id} className="grid grid-cols-[1fr_88px_96px_104px_32px] items-center gap-2 max-[640px]:grid-cols-2 max-[640px]:rounded-2xl max-[640px]:border max-[640px]:border-ink/[.08] max-[640px]:p-3">
            <input aria-label="Activitate" className={`${input} max-[640px]:col-span-2`} value={r.name} placeholder="Activitate" onChange={(e) => set(r.id, { name: e.target.value })} />
            <label>
              <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[.1em] text-ink-muted min-[641px]:hidden">Ore în lună</span>
              <input aria-label="Ore în lună" className={input} inputMode="decimal" value={r.hours} placeholder="Ore" onChange={(e) => set(r.id, { hours: e.target.value })} />
            </label>
            <label>
              <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[.1em] text-ink-muted min-[641px]:hidden">Tarif (lei/h)</span>
              <input aria-label="Tarif pe oră, în lei" className={input} inputMode="decimal" value={r.rate} placeholder="lei/h" onChange={(e) => set(r.id, { rate: e.target.value })} />
            </label>
            <output className="text-right text-[15px] font-semibold tabular-nums text-ink max-[640px]:text-left">{lei(sums[i])}</output>
            <button type="button" aria-label="Șterge rândul" disabled={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} className="grid size-8 place-items-center rounded-full text-ink-muted hover:bg-ink/[.06] hover:text-ink disabled:opacity-30 max-[640px]:justify-self-end">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          setRows((rs) => [...rs, { id: nextId, name: '', hours: '', rate: '' }])
          setNextId((n) => n + 1)
        }}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
      >
        <Plus size={16} /> Adaugă o activitate
      </button>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-ink/[.12] pt-5">
        <div className="text-[13px] leading-[1.6] text-ink-muted">
          <div>{hours.toLocaleString('ro-RO', { maximumFractionDigits: 2 })} ore în total</div>
          {hours > 0 && <div>Tarif mediu: {lei(total / hours)}/h</div>}
        </div>
        <div className="text-right">
          <div className="text-[11px] font-semibold uppercase tracking-[.1em] text-ink-muted">Total lunar de plată (brut)</div>
          <div aria-live="polite" className="text-[clamp(28px,4vw,38px)] font-bold tabular-nums tracking-[-.02em] text-primary">{lei(total)}</div>
        </div>
      </div>
    </div>
  )
}
