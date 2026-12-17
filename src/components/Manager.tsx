import { ArrowUp, ChartPie, ChevronDown, ChevronLeft, ChevronRight, Eye, History, House, MoreHorizontal, Pencil, Plus, Trash2, User, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { DONUT_COLORS } from './ActivityDonut'
import { IPhone, MacWindow } from './Frames'
import { useMotionOk, useTweens } from './motion'
import { SectionHead, section, wrap } from './ui'
import { vars } from './util'

// Right-hand panel: one instructor, seen by the manager (profile + Pontaje tab) and by the instructor
// (personal "Pontajul meu" screen). Figures match ReportModal: 28 sessions, 43 h, 4.790 lei.

const BULLETS: [LucideIcon, string][] = [
  [ChartPie, 'Ore, sume și activități pe fiecare om, comparate cu luna trecută'],
  [Pencil, 'Corectezi orice pontaj, inclusiv tariful lui, iar instructorul vede „Modificat de …” și „Tarif modificat”'],
  [Plus, 'Bonus lunar pe instructor, inclus automat în total'],
  [Eye, 'Instructorul își vede singur orele și câștigurile, deci mai puține întrebări la final de lună'],
  [History, 'Jurnal de modificări: cine a schimbat tarife, bonusuri sau pontaje, și când'],
]

// Rates: Curs Scratch 120 lei/h, Curs Python 130, Recuperări 100, Lecții demo 80, Tabără de vară 75. Same figures as ReportPaper.
interface Row {
  date: string
  from: string
  to: string
  toFixed?: string
  act: string
  /** lei per hour */
  rate: number
  h: number
  hFixed?: number
  edit?: boolean
  /** Rate set by hand on this one entry (lei per hour). */
  over?: number
}

const ROWS: Row[] = [
  { date: 'mie., 30 sept.', from: '16:30', to: '18:00', toFixed: '18:30', act: 'Curs Scratch', rate: 120, h: 1.5, hFixed: 2, edit: true },
  { date: 'mar., 29 sept.', from: '17:20', to: '18:20', act: 'Lecții demo', rate: 80, h: 1, over: 90 },
  { date: 'lun., 28 sept.', from: '16:45', to: '17:45', act: 'Recuperări', rate: 100, h: 1 },
  { date: 'vin., 25 sept.', from: '10:00', to: '12:00', act: 'Curs Python', rate: 130, h: 2 },
  { date: 'joi., 24 sept.', from: '16:30', to: '18:00', act: 'Curs Scratch', rate: 120, h: 1.5 },
]

const DONUT = [
  { name: 'Curs Scratch', hours: 18 },
  { name: 'Curs Python', hours: 12 },
  { name: 'Tabără de vară', hours: 6 },
  { name: 'Lecții demo', hours: 4 },
  { name: 'Altele', hours: 3 },
]

const TABS: [string, string?][] = [['Pontaje', '28'], ['Tarife', '5'], ['Istoric lunar']]
const PHONE_NAV: [LucideIcon, string][] = [[House, 'Acasă'], [Wallet, 'Tarife'], [Plus, ''], [History, 'Istoric'], [User, 'Profil']]

// Same outline as the app's BottomNav: a floating glass bar whose top swells to cradle the round entry button.
const NAV_W = 260
const NAV_H = 46
const NAV_B = 10
const NAV_R = 18
const NAV_HW = 40
const NAV_T = NAV_H + NAV_B
const NAV_CX = NAV_W / 2
const NAV_D = [
  `M0,${NAV_B + NAV_R}`,
  `A${NAV_R},${NAV_R} 0 0 1 ${NAV_R},${NAV_B}`,
  `L${NAV_CX - NAV_HW},${NAV_B}`,
  `C${NAV_CX - NAV_HW * 0.42},${NAV_B} ${NAV_CX - NAV_HW * 0.5},0 ${NAV_CX},0`,
  `C${NAV_CX + NAV_HW * 0.5},0 ${NAV_CX + NAV_HW * 0.42},${NAV_B} ${NAV_CX + NAV_HW},${NAV_B}`,
  `L${NAV_W - NAV_R},${NAV_B}`,
  `A${NAV_R},${NAV_R} 0 0 1 ${NAV_W},${NAV_B + NAV_R}`,
  `L${NAV_W},${NAV_T - NAV_R}`,
  `A${NAV_R},${NAV_R} 0 0 1 ${NAV_W - NAV_R},${NAV_T}`,
  `L${NAV_R},${NAV_T}`,
  `A${NAV_R},${NAV_R} 0 0 1 0,${NAV_T - NAV_R}`,
  'Z',
].join(' ')

function PhoneNav() {
  return (
    <div className="relative mx-2.5 mb-4 mt-1 flex-none" style={{ aspectRatio: `${NAV_W} / ${NAV_T}` }}>
      <svg viewBox={`0 0 ${NAV_W} ${NAV_T}`} className="absolute inset-0 block size-full overflow-visible" aria-hidden="true">
        <path d={NAV_D} fill="rgb(15 23 42 / .1)" style={{ filter: 'blur(5px)' }} transform="translate(0 4)" />
        <path d={NAV_D} fill="#f0f3f7" fillOpacity=".92" stroke="rgb(15 23 42 / .1)" strokeWidth="1" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-5 px-1" style={{ height: `${(NAV_H / NAV_T) * 100}%` }}>
        {PHONE_NAV.map(([Icon, name], i) => {
          if (!name) return <span key="add" />
          return (
            <span key={name} className={`flex flex-col items-center justify-center gap-px text-[8.5px] font-medium ${i === 0 ? 'text-ink' : 'text-ink-muted'}`}>
              <span className={`grid h-[22px] w-9 place-items-center rounded-full ${i === 0 ? 'bg-ink/10' : ''}`}>
                <Icon size={16} strokeWidth={i === 0 ? 2 : 1.6} />
              </span>
              <span className={i === 0 ? 'font-semibold' : ''}>{name}</span>
            </span>
          )
        })}
      </div>
      <div className="absolute -top-px -translate-x-1/2" style={{ left: '50%' }}>
        <span className="grid size-9 place-items-center rounded-full bg-primary text-white"><i className="size-[11px] rounded-[2px] bg-white" /></span>
        <span className="absolute left-1/2 top-9 -translate-x-1/2 whitespace-nowrap text-[8.5px] font-bold tabular-nums text-[#a84800]">42:10</span>
      </div>
    </div>
  )
}
const ACT_COLOR: Record<string, string> = { 'Curs Scratch': '#2a78d6', 'Curs Python': '#008300', Recuperări: '#e87ba4', 'Lecții demo': '#eda100' }

const money = (n: number) => Math.round(n).toLocaleString('ro-RO')
const th = 'h-7 whitespace-nowrap pr-3 text-[9px] font-semibold uppercase tracking-[.08em] text-ink-muted'
const stagger = (i: number) => ({ style: vars({ '--i': i }), className: 'animate-slidein [animation-delay:calc(var(--i)*70ms)] [animation-fill-mode:backwards]' })
const roundBtn = 'grid size-6 flex-none place-items-center rounded-full bg-[#f0f3f7] text-ink-soft'
const kpiLabel = 'text-[10.5px] font-semibold text-ink-muted'
const kpiValue = 'mt-1 whitespace-nowrap text-[19px] font-bold leading-[1.1] tracking-[-.03em] tabular-nums text-ink'
const kpiFoot = 'mt-1.5 block truncate text-[9.5px] text-ink-muted'

type View = 'manager' | 'instructor'

/** Static cumulative curve used by the pay cards (the figure above it is live). */
function Curve({ className = 'h-7' }: { className?: string }) {
  const d = 'M0 30 C10 29 14 26 24 24 S40 20 50 16 S70 9 80 6 S94 3 100 2'
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className={`block w-full overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="mgr-pay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-primary)" stopOpacity=".22" />
          <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} V32 H0 Z`} fill="url(#mgr-pay)" />
      <path d={d} fill="none" stroke="var(--color-primary)" strokeWidth="1.75" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const BARS = [0, 60, 72, 64, 82, 0, 0, 50, 68, 92, 76, 60, 0, 0, 74, 66, 86, 72, 54, 0]
const WORKED = new Set([0, 1, 2, 3, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18])

function ManagerView({ stage }: { stage: number }) {
  const fixed = stage === 2
  const targets = useMemo(() => [fixed ? 43 : 42.5, fixed ? 4790 : 4730], [fixed])
  const [hours, pay] = useTweens(targets, 900)
  const card = 'rounded-lg border border-line-soft bg-white'

  return (
    <div className="flex flex-col gap-2.5">
      <div {...stagger(0)} className={`${stagger(0).className} flex items-center justify-between gap-2`}>
        <span className="flex min-w-0 items-center gap-1.5 text-[12px] font-semibold text-ink-muted">
          Echipă <ChevronRight size={11} />
          <span className="truncate tracking-[-.01em] text-ink">Andrei Mihalache</span>
        </span>
        <span className="flex flex-none items-center gap-0.5">
          <span className={roundBtn}><ChevronLeft size={12} /></span>
          <span className="flex h-6 items-center gap-1 rounded-[8px] px-1.5 text-[12px] font-semibold tracking-tight text-ink">Septembrie 2026<ChevronDown size={11} className="text-ink-muted" /></span>
          <span className={roundBtn}><ChevronRight size={12} /></span>
          <span className={`${roundBtn} ml-1`}><MoreHorizontal size={12} /></span>
        </span>
      </div>

      <div {...stagger(1)} className={`${stagger(1).className} flex items-center gap-2.5`}>
        <span className="grid size-10 flex-none place-items-center rounded-full bg-accent text-[13px] font-bold text-on-soft">AM</span>
        <span className="min-w-0">
          <b className="block text-[15px] leading-tight tracking-[-.015em] text-ink">Andrei Mihalache</b>
          <span className="block truncate text-[11px] text-ink-muted">andrei@scoala-delta.ro · Membru din 3 septembrie 2025</span>
        </span>
      </div>

      <div {...stagger(2)} className={`${stagger(2).className} grid grid-cols-2 gap-2 @lg:grid-cols-4`}>
        <div className={`${card} px-3 pb-2.5 pt-2.5`}>
          <div className={kpiLabel}>De plată (brut)</div>
          <div className={`${kpiValue} ${fixed ? 'text-primary' : ''} transition-colors duration-700`}>{money(pay)} <span className="text-[10px] font-semibold text-ink-soft">RON</span></div>
          <div className="mt-1.5"><Curve /></div>
        </div>
        <div className={`${card} px-3 pb-2.5 pt-2.5`}>
          <div className={kpiLabel}>Ore pontate</div>
          <div className={kpiValue}>
            {hours.toFixed(1)} <span className="text-[10px] font-semibold text-ink-soft">h</span>
            <span className="ml-1.5 inline-flex items-center text-[9.5px] font-semibold text-success"><ArrowUp size={9} />6,0h</span>
          </div>
          <span className="mt-1.5 flex h-7 items-end gap-px" aria-hidden="true">
            {BARS.map((h, i) => <i key={i} className={`block flex-1 rounded-t-[2px] ${h ? 'bg-primary/70' : 'bg-line-soft'}`} style={{ height: `${Math.max(h, 8)}%` }} />)}
          </span>
        </div>
        <div className={`${card} hidden px-3 pb-2.5 pt-2.5 @lg:block`}>
          <div className={kpiLabel}>Zile lucrate</div>
          <div className={kpiValue}>14</div>
          <span className="mt-2 flex flex-wrap gap-[3px]" aria-hidden="true">
            {Array.from({ length: 19 }, (_, i) => <i key={i} className={`size-[7px] rounded-[2px] ${WORKED.has(i) ? 'bg-primary/70' : 'bg-line-soft'}`} />)}
          </span>
          <span className={kpiFoot}>din 22 de zile lucrătoare</span>
        </div>
        <div className={`${card} hidden px-3 pb-2.5 pt-2.5 @lg:block`}>
          <div className={kpiLabel}>Tarif mediu</div>
          <div className={kpiValue}>111 <span className="text-[10px] font-semibold text-ink-soft">RON/h</span></div>
          <span className="mt-2 flex h-1.5 gap-[3px]" aria-hidden="true">
            {DONUT.slice(0, 4).map((d, i) => <i key={d.name} className="block rounded-full" style={{ background: DONUT_COLORS[i], flexGrow: d.hours }} />)}
          </span>
          <span className={kpiFoot}>5 tarife active</span>
        </div>
      </div>

      <div {...stagger(3)} className={`${stagger(3).className} relative flex gap-4 border-b border-line-soft`}>
        {TABS.map(([t, n], i) => (
          <span key={t} className={`relative inline-flex h-8 items-center gap-1.5 text-[12px] font-semibold ${i === 0 ? 'text-ink' : 'text-ink-muted'}`}>
            {t}
            {n && <span className={`rounded-full px-1.5 text-[10px] tabular-nums ${i === 0 ? 'bg-ink/[.07] text-ink' : 'bg-ink/[.05]'}`}>{n}</span>}
            {i === 0 && <i className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-ink" />}
          </span>
        ))}
      </div>

      <div {...stagger(4)} className={`${card} ${stagger(4).className} overflow-hidden`}>
        <table className="w-full border-collapse text-left text-[11.5px] tabular-nums">
          <thead>
            <tr className="border-b border-line-soft">
              <th className={`${th} pl-3`}>Data</th>
              <th className={th}>Activitate</th>
              <th className={th}>Interval</th>
              <th className={`${th} hidden text-right @sm:table-cell`}>Durată</th>
              <th className={`${th} hidden text-right @lg:table-cell`}>Tarif</th>
              <th className={`${th} text-right`}>Sumă</th>
              <th className={`${th} w-px !pr-2`} />
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => {
              const edited = !!r.edit
              const done = edited && fixed
              const editing = edited && stage === 1
              const h = (done && r.hFixed) || r.h
              const rate = r.over ?? r.rate
              return (
                <tr key={r.date} className={`group border-b border-line-soft transition-colors duration-700 last:border-0 hover:bg-ink/[.035] ${edited && stage > 0 ? 'bg-[#fff8f2]' : ''}`}>
                  <td className="h-11 whitespace-nowrap py-1 pl-3 pr-3 align-middle text-ink-soft">
                    {r.date}
                    {edited && <span className={`block text-[9px] text-ink-muted transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>Modificat de Maria</span>}
                  </td>
                  <td className="whitespace-nowrap pr-3 align-middle font-semibold text-ink">
                    <span className="inline-flex items-center gap-1.5"><i className="size-1.5 rounded-full" style={{ background: ACT_COLOR[r.act] }} />{r.act}</span>
                  </td>
                  <td className="pr-3 align-middle text-ink-soft">
                    {editing ? (
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-primary bg-white px-1.5 py-0.5 shadow-[0_0_0_3px_rgb(255_107_0/.12)]">
                        {r.from}–{r.to}<i className="h-3 w-px animate-pulse bg-primary" />
                      </span>
                    ) : (
                      <span className="whitespace-nowrap">{r.from}–{done ? (r.toFixed ?? r.to) : r.to}</span>
                    )}
                  </td>
                  <td className="hidden pr-3 text-right align-middle font-semibold text-ink @sm:table-cell">{h.toFixed(1).replace('.', ',')}h</td>
                  <td className="hidden whitespace-nowrap pr-3 text-right align-middle text-ink-muted @lg:table-cell">
                    {rate} RON/h
                    {r.over && <span className="mt-0.5 block"><span className="rounded-full bg-[#fff0e3] px-1.5 py-px text-[8.5px] font-semibold text-[#a84800]">Tarif modificat</span></span>}
                  </td>
                  <td className={`whitespace-nowrap pr-3 text-right align-middle font-semibold transition-colors duration-700 ${done ? 'text-primary' : 'text-ink'}`}>{money(h * rate)} RON</td>
                  <td className="whitespace-nowrap pr-2 text-right align-middle">
                    <span className={`inline-flex items-center gap-1.5 transition-opacity ${stage === 1 && edited ? 'text-primary opacity-100' : 'text-ink-muted opacity-0 group-hover:opacity-100'}`}>
                      <Pencil size={12} /><Trash2 size={12} />
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="border-t border-line-soft py-2 text-center text-[10px] text-ink-muted">încă 23 de pontaje în septembrie 2026</p>
      </div>
    </div>
  )
}

function InstructorView() {
  const motionOk = useMotionOk()
  const [go, setGo] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGo(true), 250)
    return () => clearTimeout(t)
  }, [])
  // Values count up from empty once mounted; reduced motion / server render shows them filled.
  const targets = useMemo(() => DONUT.map((d) => (go || !motionOk ? d.hours : 0)), [go, motionOk])
  const hours = useTweens(targets, 1100)
  const total = DONUT.reduce((a, d) => a + d.hours, 0)
  const card = 'rounded-lg border border-line-soft bg-white'

  return (
    <IPhone className="max-w-[290px]">
      <div className="flex items-center justify-between bg-[#f5f6f8] px-3.5 pb-2 pt-1">
        <b className="text-[14px] leading-tight tracking-[-.015em] text-ink">Bună ziua, Andrei</b>
        <span className="grid size-[30px] place-items-center rounded-full bg-[#fff0e3] text-[10px] font-bold text-[#a84800]">AM</span>
      </div>

      <div className="flex flex-1 flex-col gap-2 px-2.5 pb-2">
        <div {...stagger(0)} className={`flex h-9 items-center gap-2 rounded-full border border-primary/25 bg-white pl-3 pr-1 ${stagger(0).className}`}>
          <i className="size-1.5 flex-none animate-pulse rounded-full bg-primary" />
          <span className="min-w-0 flex-1 truncate text-[10.5px] font-semibold text-ink">Curs Scratch</span>
          <b className="text-[11px] tabular-nums text-ink">00:42:10</b>
          <span className="grid size-[26px] flex-none place-items-center rounded-full bg-primary"><i className="size-2 rounded-[2px] bg-white" /></span>
        </div>

        <div {...stagger(1)} className={`${card} ${stagger(1).className} overflow-hidden bg-[linear-gradient(165deg,#fff4ea_0%,#fff_60%)]`}>
          <div className="px-3 pt-3">
            <div className="flex items-center gap-2 text-[10px] font-semibold text-ink-muted">
              <span>Câștigat în septembrie <span className="font-medium">· brut</span></span>
              <span className="ml-auto inline-flex items-center rounded-full bg-success/10 px-1.5 py-px text-[9px] font-semibold text-success"><ArrowUp size={9} />8% <span className="ml-0.5 font-medium opacity-80">vs aug.</span></span>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-[30px] font-bold leading-[1.05] tracking-[-.035em] tabular-nums text-ink">4.790</span>
              <span className="text-[13px] font-semibold text-ink-soft">RON</span>
            </div>
            <div className="mt-2.5"><Curve className="h-10" /></div>
          </div>
          <div className="m-1.5 mt-2 grid grid-cols-3 gap-1 border-t border-line-soft pt-1.5">
            {[['Ore', '43h', '28 pontaje'], ['Zile', '14', 'din 22'], ['Tarif mediu', '111', 'RON/h']].map(([k, v, sub]) => (
              <span key={k} className="min-w-0 px-1.5 py-0.5">
                <span className="block text-[9.5px] font-semibold text-ink-muted">{k}</span>
                <b className="block truncate text-[13px] tabular-nums text-ink">{v}</b>
                <span className="block truncate text-[9px] text-ink-muted">{sub}</span>
              </span>
            ))}
          </div>
        </div>

        <div {...stagger(2)} className={`${card} ${stagger(2).className}`}>
          <div className="flex items-baseline justify-between border-b border-line-soft px-3 py-2">
            <b className="text-[11.5px] text-ink">Pe activități</b>
            <span className="text-[9px] text-ink-muted">Septembrie 2026</span>
          </div>
          {DONUT.slice(0, 4).map((d, i) => (
            <span key={d.name} className="flex items-center gap-2 border-b border-line-soft px-3 py-1.5 text-[10.5px] last:border-0">
              <i className="size-1.5 flex-none rounded-full" style={{ background: DONUT_COLORS[i] }} />
              <span className="min-w-0 flex-1 truncate text-ink">{d.name}</span>
              <b className="tabular-nums text-ink">{hours[i].toFixed(0)}h</b>
              <span className="w-7 text-right tabular-nums text-ink-muted">{Math.round((d.hours / total) * 100)}%</span>
            </span>
          ))}
        </div>
      </div>

      <PhoneNav />
    </IPhone>
  )
}

export default function Manager() {
  const motionOk = useMotionOk()
  const [view, setView] = useState<View>('manager')
  const [step, setStep] = useState(0)
  // Reduced motion / server render: show the corrected end state.
  const stage = motionOk ? step : 2

  useEffect(() => {
    if (!motionOk || view !== 'manager') return
    const t1 = setTimeout(() => setStep(1), 1800)
    const t2 = setTimeout(() => setStep(2), 3300)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [motionOk, view])

  const pick = (next: View) => {
    setView(next)
    setStep(0)
  }

  return (
    <section id="manager" className={section}>
      <div className={`${wrap} grid grid-cols-2 items-center gap-[clamp(28px,4vw,60px)] max-[900px]:grid-cols-1`}>
        <div className="rv min-[901px]:order-2">
          <div className="mb-4 flex justify-center">
            <div role="tablist" aria-label="Vedere" className="relative inline-grid grid-cols-2 rounded-full bg-base-200 p-1 text-[12.5px] font-semibold">
              <i
                aria-hidden="true"
                className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-500 ease-soft ${view === 'instructor' ? 'translate-x-full' : ''}`}
              />
              {([['manager', 'Managerul vede'], ['instructor', 'Instructorul vede']] as const).map(([key, text]) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={view === key}
                  onClick={() => pick(key)}
                  className={`relative z-[1] whitespace-nowrap rounded-full px-4 py-1.5 transition-colors ${view === key ? 'text-ink' : 'text-ink-muted hover:text-ink'}`}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
          <div key={view} className="flex min-h-[640px] items-center justify-center max-[900px]:min-h-0">
            {view === 'manager' ? (
              <MacWindow tabs={['Profil angajat · Stafy', 'Echipă · Stafy']}>
                <ManagerView stage={stage} />
              </MacWindow>
            ) : (
              <InstructorView />
            )}
          </div>
        </div>

        <SectionHead flush k="Ce vezi ca manager" title="Vezi luna pe parcurs, nu abia la final.">
          <div className="mt-2 divide-y divide-ink/[.07]">
            {BULLETS.map(([Icon, text]) => (
              <div key={text} className="flex items-start gap-3.5 py-[18px]">
                <span className="mt-px grid size-[26px] flex-none place-items-center rounded-lg bg-accent text-on-soft"><Icon size={14} strokeWidth={2.4} /></span>
                <p className="text-base leading-[1.55] text-ink">{text}</p>
              </div>
            ))}
          </div>
        </SectionHead>
      </div>
    </section>
  )
}
