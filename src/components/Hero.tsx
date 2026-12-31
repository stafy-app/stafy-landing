import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { REGISTER_URL } from '../config'
import { arrow, btnQuiet, btnPrimary, Halo, Reveal, section, wrap } from './ui'

export default function Hero({ children, heading, lead, note, film }: { children?: ReactNode; film?: ReactNode; heading?: [string, string, string]; lead?: string; note?: ReactNode }) {
  return (
    <section id="top" className={`${section} !pt-[clamp(48px,6vw,84px)] !pb-[clamp(60px,7vw,96px)]`}>
      <Halo tone="a" par={0.14} className="-right-36 -top-60" />
      <Halo tone="b" par={-0.08} className="-left-52 top-80" />
      <div className={`${wrap} grid grid-cols-[1fr_1.08fr] items-center gap-[clamp(32px,5vw,72px)] max-[900px]:grid-cols-1`}>
        <div>
          <Reveal i={1}>
            <h1 className="mb-6 mt-[26px] text-balance text-[length:clamp(30px,4.4vw,56px)] font-bold leading-[1.03] tracking-[-.035em]">
              {heading ? <>{heading[0]}<em className="not-italic text-primary">{heading[1]}</em>{heading[2]}</> : <><em className="not-italic text-primary">Pontaj pe oră</em> pentru școli și centre cu instructori.</>}
            </h1>
          </Reveal>
          <Reveal i={2}>
            {!heading && <p className="mb-3 text-[length:clamp(18px,1.8vw,22px)] font-semibold tracking-[-.015em] text-ink">Finalul de lună nu mai trebuie să fie o zi pierdută.</p>}
            <p className="mb-9 max-w-[560px] text-pretty text-[length:clamp(17px,1.7vw,20.5px)] leading-[1.6] text-ink-soft">
              {lead ?? 'Instructorii își pontează orele din browser, de pe telefon sau laptop, fără să instaleze nimic. Aleg activitatea, ora de început și ora de final, iar Stafy aplică tariful fiecăruia, adaugă bonusul și scoate raportul lunar în PDF. Tu doar îl verifici.'}
            </p>
          </Reveal>
          <Reveal i={3} className="mb-[26px] flex flex-wrap gap-3">
            <a className={`${btnPrimary} btn-lg`} href={REGISTER_URL}>
              Creează un cont
            </a>
            <button className={`${btnQuiet} btn-lg`} data-open-report>
              Vezi cum arată un raport <ArrowRight size={17} className={arrow} />
            </button>
          </Reveal>
          {film && <Reveal i={4} className="mb-[26px]">{film}</Reveal>}
          <Reveal i={film ? 5 : 4}>
            <p className="max-w-[520px] text-[13.5px] leading-[1.6] text-ink-muted">
              {note ?? (
                <>
                  Făcut pentru școli de programare, muzică, arte marțiale, robotică și limbi străine, dar și pentru{' '}
                  <a className="font-medium text-ink-soft underline decoration-ink/20 underline-offset-2 hover:text-primary" href="/scoli-de-dans">școli de dans</a>,{' '}
                  <a className="font-medium text-ink-soft underline decoration-ink/20 underline-offset-2 hover:text-primary" href="/after-school">after-school</a>,{' '}
                  <a className="font-medium text-ink-soft underline decoration-ink/20 underline-offset-2 hover:text-primary" href="/cluburi-sportive">cluburi sportive</a> și{' '}
                  <a className="font-medium text-ink-soft underline decoration-ink/20 underline-offset-2 hover:text-primary" href="/meditatori">meditatori</a>.
                </>
              )}
            </p>
          </Reveal>
        </div>

        <Reveal i={2} className="relative">
          {children}
        </Reveal>
      </div>
    </section>
  )
}
