import { COMMERCIAL_MODE, CONTACT_EMAIL, LOGIN_URL, PRIVACY_URL, SHOW_COMPANY_INFO, TERMS_URL, SHOW_PILOT_PROGRAM, UNDER_CONSTRUCTION_URL as WIP } from '../config'
import { NICHES, RESOURCES } from '../niches'
import Brand from './Brand'
import { wrap } from './ui'

const COLS = [
  // Section links are root-anchored ("/#…") so the footer also works on the legal pages.
  ['Produs', [['/#how-it-works', 'Cum merge'], ['/#manager', 'Pentru tine'], ['/#features', 'Funcții'], ['/#pricing', COMMERCIAL_MODE ? 'Prețuri' : 'Cât costă'], ['/#faq', 'Întrebări frecvente'], ...RESOURCES, [LOGIN_URL, 'Intră în cont']]],
  ['Pentru', NICHES.map((n) => [`/${n.slug}`, n.label])],
  ['Companie', [['/#final', SHOW_PILOT_PROGRAM ? 'Program pilot' : 'Încearcă gratuit'], [`mailto:${CONTACT_EMAIL}`, 'Contact']]],
  ['Legal', [[TERMS_URL, 'Termeni și condiții'], [PRIVACY_URL, 'Politica de confidențialitate'], [`${PRIVACY_URL}#cookies`, 'Politica de cookies'], ...(COMMERCIAL_MODE ? [[WIP, 'Acord de prelucrare date (DPA)']] : []), [`${PRIVACY_URL}#drepturi`, 'Drepturile tale GDPR']]],
] as const

const anpc =
  'whitespace-nowrap rounded-lg bg-white/[.07] px-[11px] py-1.5 text-[11.5px] font-semibold text-white/70 transition-colors hover:bg-white/[.14] hover:text-white'

export default function Footer() {
  return (
    <footer className="relative z-[2] bg-[linear-gradient(180deg,#1d2739,#141b28)] pb-8 pt-[clamp(56px,6vw,80px)] text-white">
      <div className={wrap}>
        <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] gap-x-8 gap-y-10 pb-12 max-[860px]:grid-cols-2">
          <div className="max-[860px]:col-span-full">
            <Brand href="/#top" light />
            <p className="my-4 max-w-[320px] text-[14.5px] leading-[1.6] text-white/60">
              Pontaj pe oră pentru școli și centre cu instructori. Tarife pe om și pe activitate, rapoarte gata la final de lună.
            </p>
            <a className="text-[14.5px] font-semibold text-white hover:text-[#FFB877]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          {COLS.map(([title, links]) => (
            <div key={title}>
              <h5 className="mb-4 text-xs font-bold uppercase tracking-[.12em] text-[#FFB877]">{title}</h5>
              <ul className="flex flex-col gap-[11px]">
                {links.map(([href, label]) => (
                  <li key={label}><a href={href} {...(label === 'Contact' ? { 'data-open-contact': '' } : {})} className="text-[14.5px] text-white/65 transition-colors hover:text-white">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-4 border-t border-white/10 pt-6 text-[12.5px] text-white/45">
          <div className="flex min-w-0 flex-1 flex-wrap gap-x-3.5 gap-y-1.5 [&>span]:whitespace-nowrap">
            <span>© 2026 Stafy</span>
            {!COMMERCIAL_MODE && <span>Versiune de test · gratuită</span>}
            {SHOW_COMPANY_INFO && (
              <>
                <span>[Denumire firmă SRL]</span><span>CUI [—]</span><span>Reg. Com. [—]</span>
              </>
            )}
          </div>
          {COMMERCIAL_MODE && (
            <div className="flex flex-wrap gap-2.5">
              <a className={anpc} href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener">ANPC · SAL</a>
              <a className={anpc} href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener">SOL · litigii online</a>
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}
