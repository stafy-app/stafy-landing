import { Check, ChevronDown, ChevronLeft, ChevronRight, Download, FileText, House, Mail, MessageSquare, Plus, Search, Settings, Tags, Users, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import ReportPaper from './ReportPaper'
import { BrowserBar } from './Frames'
import { useMotionOk, useTweens } from './motion'
import { vars } from './util'

// Mirrors stafy-web-app's company Dashboard (period bar, KPI strip, activity donut) with school data.
// The ring uses the same palette/geometry as the app's ActivityDonut.

interface Slice {
  name: string
  hours: number
  color: string
}

interface Ev {
  act: number
  who: string
  sub: string
  mins: number
  pay: number
  rate: string
}

const SLICES: Slice[] = [
  { name: 'Curs Scratch', hours: 120, color: '#2a78d6' },
  { name: 'Curs Robotică', hours: 86, color: '#008300' },
  { name: 'Recuperare', hours: 54, color: '#e87ba4' },
  { name: 'Lecții demo', hours: 32, color: '#eda100' },
  { name: 'Altele', hours: 20, color: '#94a3b8' },
]
const BASE_HOURS = SLICES.reduce((s, x) => s + x.hours, 0) // 312
const BASE_PAY = 32560

// One simulated timesheet arriving at a time; the loop cycles through them, then resets.
const EVENTS: Ev[] = [
  { act: 0, who: 'Andrei M.', sub: 'Curs Scratch', mins: 90, pay: 180, rate: '120 lei/h' },
  { act: 1, who: 'Dana S.', sub: 'Curs Robotică', mins: 120, pay: 200, rate: '100 lei/h' },
  { act: 2, who: 'Mihai P.', sub: 'Recuperare', mins: 60, pay: 100, rate: '100 lei/h' },
  { act: 3, who: 'Ioana R.', sub: 'Lecție demo', mins: 30, pay: 80, rate: '80 lei/sesiune' },
]

const DAILY = [0, 55, 70, 62, 80, 0, 0, 48, 66, 90, 74, 58, 0, 0, 72, 64, 84, 70, 52, 0, 0, 60, 78, 68, 86, 74, 0, 0, 56, 70]
const PEOPLE: [string, boolean][] = [['AM', true], ['DS', true], ['MP', true], ['IR', true], ['CV', false]]
const ATTENTION: [LucideIcon, string, string][] = [
  [Wallet, 'Radu Ionescu', 'Fără tarif · nu poate ponta'],
  [Mail, 'ioana@scoala-delta.ro', 'Invitație fără răspuns din 24 sept.'],
]

/** Cumulative pay curve of the Pay card (static shape; the figure above it is live). */
function PayCurve() {
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="mt-2 block h-8 w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="hero-pay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-primary)" stopOpacity=".22" />
          <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 30 C10 29 14 26 24 24 S40 20 50 16 S70 9 80 6 S94 3 100 2 V32 H0 Z" fill="url(#hero-pay)" />
      <path d="M0 30 C10 29 14 26 24 24 S40 20 50 16 S70 9 80 6 S94 3 100 2" fill="none" stroke="var(--color-primary)" strokeWidth="1.75" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const NAV: [LucideIcon, string][] = [[House, 'Acasă'], [Users, 'Echipă'], [Download, 'Rapoarte'], [FileText, 'Audit'], [Settings, 'Setări']]

const fmtMoney = (n: number) => Math.round(n).toLocaleString('ro-RO') + ' RON'

const floatChip =
  'absolute z-[3] flex items-center gap-[11px] whitespace-nowrap rounded-2xl border border-line-soft bg-white px-4 py-[13px] text-[13px] font-semibold text-ink shadow-md animate-bob max-[1040px]:hidden'
const chipIcon = 'grid size-[30px] flex-none place-items-center rounded-[9px] bg-accent text-on-soft'
const chipSub = 'block text-[11.5px] font-medium text-ink-muted'

const card = 'rounded-lg border border-line-soft bg-white'
const kpiLabel = 'text-[11px] font-semibold text-ink-muted @xl:text-[12px]'
const kpiFoot = 'mt-1.5 block truncate text-[9.5px] text-ink-muted @xl:text-[10.5px]'
const kpiValue = 'mt-1 whitespace-nowrap text-[length:clamp(18px,5vw,24px)] font-bold leading-[1.1] tracking-[-.03em] tabular-nums text-ink'

export default function HeroApp() {
  const motionOk = useMotionOk()
  const [started, setStarted] = useState(false)
  const [ev, setEv] = useState(0)
  const [dur, setDur] = useState(0)
  const [hot, setHot] = useState<Ev | null>(null)
  const [page, setPage] = useState<0 | 1>(0)
  const [picked, setPicked] = useState(false)
  const [grabbing, setGrabbing] = useState(false)
  const reportRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; top: number } | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const startedRef = useRef(false)

  // 'armed' = JS is up and motion is allowed but the intro hasn't played yet (everything starts empty).
  const armed = motionOk && !started

  const targets = useMemo(() => {
    if (armed) return [...SLICES.map(() => 0), 0]
    const applied = EVENTS.slice(0, ev)
    return [
      ...SLICES.map((s, i) => s.hours + applied.filter((e) => e.act === i).reduce((a, e) => a + e.mins / 60, 0)),
      BASE_PAY + applied.reduce((a, e) => a + e.pay, 0),
    ]
  }, [armed, ev])
  const vals = useTweens(targets, dur)

  useEffect(() => {
    if (!motionOk) return
    let timer: ReturnType<typeof setTimeout> | undefined
    let n = 0

    const tick = () => {
      n = (n + 1) % (EVENTS.length + 1)
      setDur(n === 0 ? 700 : 900)
      setEv(n)
      setHot(n === 0 ? null : EVENTS[n - 1])
      timer = setTimeout(tick, n === 0 ? 2400 : 3400)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        clearTimeout(timer)
        timer = undefined
        if (!e.isIntersecting) return
        const first = !startedRef.current
        if (first) {
          startedRef.current = true
          setDur(1300)
          setStarted(true)
        }
        timer = setTimeout(tick, first ? 3400 : 1800)
      },
      { threshold: 0.25 },
    )
    if (rootRef.current) io.observe(rootRef.current)
    return () => {
      io.disconnect()
      clearTimeout(timer)
    }
  }, [motionOk])

  // Opening the report glides it down to show the rest of the page; any wheel/touch/drag hands control to the user.
  useEffect(() => {
    const el = reportRef.current
    if (page !== 1 || !motionOk || !el) return
    el.scrollTop = 0
    let raf = 0
    let stopped = false
    const t0 = performance.now() + 1200
    const step = (t: number) => {
      if (stopped) return
      const p = Math.min(1, Math.max(0, (t - t0) / 9000))
      const k = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
      el.scrollTop = (el.scrollHeight - el.clientHeight) * 0.45 * k
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    const stop = () => {
      stopped = true
      cancelAnimationFrame(raf)
    }
    el.addEventListener('wheel', stop, { passive: true })
    el.addEventListener('pointerdown', stop)
    el.addEventListener('touchstart', stop, { passive: true })
    return () => {
      stop()
      el.removeEventListener('wheel', stop)
      el.removeEventListener('pointerdown', stop)
      el.removeEventListener('touchstart', stop)
    }
  }, [page, motionOk])

  const hours = vals.slice(0, SLICES.length)
  const pay = vals[SLICES.length]
  const sum = hours.reduce((a, b) => a + b, 0)
  const denom = Math.max(sum, BASE_HOURS) // keeps the ring sweeping open during the intro

  const enter = (i: number) => ({
    className: armed ? 'opacity-0' : motionOk ? 'animate-slidein [animation-delay:calc(var(--i)*110ms)] [animation-fill-mode:backwards]' : '',
    style: vars({ '--i': i }),
  })


  const chips = (
    <>
      <div className={`${floatChip} -left-[30px] -top-[40px]`}>
        <span className={chipIcon}><Check size={15} strokeWidth={2.6} /></span>
        <span key={hot?.who ?? 'rest'} className={`flex flex-col gap-0.5 ${hot ? 'animate-slidein' : ''}`}>
          Pontat acum<span className={chipSub}>{hot ? `${hot.who} · ${hot.sub}` : 'Andrei M. · Curs Scratch'}</span>
        </span>
      </div>
      <div className={`${floatChip} -bottom-6 -right-[26px] [animation-delay:-2s] [animation-duration:8.4s]`}>
        <span className={chipIcon}><Tags size={15} strokeWidth={2.4} /></span>
        <span key={ev} className={`flex flex-col gap-0.5 ${hot ? 'animate-slidein' : ''}`}>
          Tarif aplicat<span className={chipSub}>{hot ? `${hot.rate} · ${hot.sub}` : '120 lei/h · Curs Scratch'}</span>
        </span>
      </div>
    </>
  )

  return (
    <>
    {chips}
    <div id="app" ref={rootRef} className="@container overflow-hidden rounded-[22px] border border-line-soft bg-white shadow-lg will-change-transform">
      <BrowserBar
        tabs={['Acasă · Stafy', 'Rapoarte · Stafy']}
        active={page}
        hint={!picked}
        onSelect={(i) => {
          setPage(i)
          setPicked(true)
        }}
      />

      <div className="relative">
      <div className={`flex bg-[#f5f6f8] transition-opacity duration-500 ease-soft ${page === 1 ? 'invisible opacity-0' : ''}`}>
        <aside className="relative hidden w-[56px] flex-none flex-col border-r border-line bg-white px-[7px] py-3.5 @sm:flex">
          <span aria-hidden="true" className="absolute -right-2.5 top-3.5 z-10 grid size-5 place-items-center rounded-full border border-line bg-white text-ink-soft shadow-sm"><ChevronRight size={11} /></span>
          <img src="/assets/stafy_logo.svg" alt="" width={22} height={22} className="mx-auto mb-4 size-[22px] rounded-[6px]" />
          <span title="Caută" className="mb-2 grid h-7 place-items-center rounded-lg bg-[#f0f3f7] text-ink-muted"><Search size={13} /></span>
          <nav className="flex flex-col gap-0.5">
            {NAV.map(([Icon, label], i) => (
              <span key={label} title={label} className={`grid h-8 place-items-center rounded-md ${i === 0 ? 'bg-ink/10 text-ink' : 'text-ink-soft'}`}>
                <Icon size={15} strokeWidth={i === 0 ? 2.3 : 2} />
              </span>
            ))}
          </nav>
          <div className="mt-auto flex flex-col items-center gap-1.5 pt-3">
            <span title="Feedback" className="grid size-7 place-items-center text-ink-muted"><MessageSquare size={13} /></span>
            <span className="grid size-[26px] place-items-center rounded-full bg-accent text-[9px] font-bold text-on-soft">MP</span>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex h-11 items-center justify-between gap-3 border-b border-line-soft bg-[#f5f6f8] px-3.5 @xl:px-[18px]">
            <div className="min-w-0 truncate text-[13px] font-semibold tracking-[-.01em] text-ink">Bună ziua, Maria</div>
            <div className="flex flex-none items-center gap-2">
              <span className="flex items-center gap-0.5">
                <span className="grid size-6 place-items-center rounded-full bg-[#f0f3f7] text-ink-soft"><ChevronLeft size={12} /></span>
                <span className="flex h-6 items-center gap-1 rounded-[8px] px-1.5 text-[12px] font-semibold tracking-tight text-ink">
                  Septembrie 2026
                  <ChevronDown size={11} className="text-ink-muted" />
                </span>
                <span className="grid size-6 place-items-center rounded-full bg-[#f0f3f7] text-ink-soft"><ChevronRight size={12} /></span>
              </span>
              <span className="hidden h-6 items-center gap-1 rounded-md bg-primary px-2.5 text-[11px] font-semibold text-white @lg:flex"><Plus size={11} strokeWidth={2.6} />Invită angajat</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 p-2.5 @xl:gap-3 @xl:p-3.5">
            <div className="grid items-stretch gap-2.5 @xl:grid-cols-3 @xl:gap-3">
              <div className="grid grid-cols-2 gap-2.5 @xl:col-span-2 @xl:gap-3">
                <div
                  className={`${card} relative px-3.5 pb-2.5 pt-3 transition-shadow duration-700 ease-soft ${enter(0).className} ${hot ? 'shadow-[0_0_0_1.5px_rgb(255_107_0/.45),0_10px_24px_rgb(255_107_0/.14)]' : ''}`}
                  style={enter(0).style}
                >
                  <div className={kpiLabel}>De plată (brut)</div>
                  <div className={`${kpiValue} ${hot ? 'text-primary' : ''} transition-colors duration-700`}>{fmtMoney(pay)}</div>
                  <PayCurve />
                  <span className={kpiFoot}>Estimat la final de lună: 40.000 RON</span>
                </div>
                <div className={`${card} px-3.5 pb-2.5 pt-3 ${enter(1).className}`} style={enter(1).style}>
                  <div className={kpiLabel}>Ore pontate</div>
                  <div className={kpiValue}>{sum.toFixed(1)} <span className="text-[11px] font-semibold text-ink-soft">h</span></div>
                  <span className="mt-2 flex h-6 items-end gap-px" aria-hidden="true">
                    {DAILY.map((h, i) => <i key={i} className={`block flex-1 rounded-t-[2px] ${h ? 'bg-primary/70' : 'bg-line-soft'}`} style={{ height: `${Math.max(h, 8)}%` }} />)}
                  </span>
                  <span className={kpiFoot}>22 de zile cu pontaje · vârf 14 sept.</span>
                </div>
                <div className={`${card} px-3.5 pb-2.5 pt-3 ${enter(2).className}`} style={enter(2).style}>
                  <div className={kpiLabel}>Tarif mediu</div>
                  <div className={kpiValue}>{sum ? Math.round(pay / sum) : 0} <span className="text-[11px] font-semibold text-ink-soft">RON/h</span></div>
                  <span className="mt-2 flex h-1.5 gap-[3px]" aria-hidden="true">
                    {SLICES.map((x, i) => <i key={x.name} className="block rounded-full" style={{ background: x.color, flexGrow: Math.max(hours[i], 0.01) }} />)}
                  </span>
                  <span className={kpiFoot}>între 80 și 130 RON/h</span>
                </div>
                <div className={`${card} px-3.5 pb-2.5 pt-3 ${enter(3).className}`} style={enter(3).style}>
                  <div className={kpiLabel}>Angajați activi</div>
                  <div className={kpiValue}>9</div>
                  <span className="mt-2 flex items-center" aria-hidden="true">
                    {PEOPLE.map(([ini, on], i) => (
                      <span key={ini} className={`grid size-[22px] place-items-center rounded-full bg-accent text-[8.5px] font-bold text-on-soft ring-2 ${i ? '-ml-1.5' : ''} ${on ? 'ring-success' : 'ring-line'}`}>{ini}</span>
                    ))}
                    <span className="ml-1.5 text-[10px] text-ink-muted">+4</span>
                  </span>
                  <span className={kpiFoot}>7 din 9 au pontat luna aceasta</span>
                </div>
              </div>

              <div className={`${card} flex flex-col overflow-hidden ${enter(4).className}`} style={enter(4).style}>
                <div className="px-3.5 pb-2.5 pt-3">
                  <div className="text-[11.5px] font-medium text-ink-soft">Necesită atenție</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[22px] font-bold leading-tight tracking-[-.02em] tabular-nums text-ink">2</span>
                    <span className="text-[11px] font-medium text-ink-soft">lucruri de rezolvat</span>
                  </div>
                </div>
                {ATTENTION.map(([Icon, title, sub]) => (
                  <div key={title} className="flex items-center gap-2 border-t border-line-soft px-3 py-2">
                    <span className="grid size-6 flex-none place-items-center rounded-full bg-base-200 text-ink-muted"><Icon size={12} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11.5px] font-semibold text-ink">{title}</span>
                      <span className="block truncate text-[10px] text-ink-muted">{sub}</span>
                    </span>
                    <ChevronRight size={12} className="flex-none text-ink-muted" />
                  </div>
                ))}
              </div>
            </div>

            <div className={`${card} p-3 @xl:p-3.5 ${enter(5).className}`} style={enter(5).style}>
              <div className="mb-2.5 flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-semibold text-ink">Ore pe activitate</span>
                <span className="text-[10px] text-ink-muted">septembrie 2026</span>
              </div>
              <span className="mb-3 flex h-2 gap-[3px]" aria-hidden="true">
                {SLICES.map((x, i) => <i key={x.name} className="block rounded-full transition-[flex-grow] duration-700 ease-soft" style={{ background: x.color, flexGrow: Math.max(hours[i], 0.01) }} />)}
              </span>
              <div className="grid gap-1.5 @md:grid-cols-2">
                {SLICES.map((s, i) => (
                  <div
                    key={s.name}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition-colors duration-700 ease-soft ${hot?.act === i ? 'bg-accent' : 'bg-base-200'}`}
                  >
                    <span className="size-2 flex-none rounded-full" style={{ background: s.color }} />
                    <span className="min-w-0 flex-1 truncate text-[11.5px] text-ink">{s.name}</span>
                    <span className="text-[11.5px] font-semibold tabular-nums text-ink">{hours[i].toFixed(1)}h</span>
                    <span className="w-8 flex-none text-right text-[10.5px] tabular-nums text-ink-muted">{Math.round((hours[i] / denom) * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={reportRef}
        aria-hidden={page === 0}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') return
          drag.current = { y: e.clientY, top: e.currentTarget.scrollTop }
          e.currentTarget.setPointerCapture(e.pointerId)
          setGrabbing(true)
        }}
        onPointerMove={(e) => {
          if (drag.current) e.currentTarget.scrollTop = drag.current.top - (e.clientY - drag.current.y)
        }}
        onPointerUp={() => {
          drag.current = null
          setGrabbing(false)
        }}
        onPointerCancel={() => {
          drag.current = null
          setGrabbing(false)
        }}
        className={`absolute inset-0 select-none overflow-y-auto bg-[#dde1e7] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-opacity duration-500 ease-soft ${
          grabbing ? 'cursor-grabbing' : 'cursor-grab'
        } ${page === 1 ? '' : 'pointer-events-none opacity-0'}`}
      >
        <div className="mx-auto my-4 w-[min(78%,420px)]">
          <ReportPaper />
        </div>
      </div>
      </div>
    </div>
    </>
  )
}
