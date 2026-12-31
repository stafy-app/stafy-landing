import { Play, X } from 'lucide-react'

/** Opens the film. The moving thumbnail grows into the dialog (`landing.ts`); without JS the link plays the file itself. */
export function FilmButton() {
  return (
    <a
      href="/video/prezentare.mp4"
      data-open-film
      aria-haspopup="dialog"
      className="group inline-flex items-center gap-4 rounded-[20px] border border-line-soft bg-white/80 p-2 pr-6 shadow-sm transition-[box-shadow,translate] duration-500 ease-soft hover:-translate-y-0.5 hover:shadow-md"
    >
      <span data-film-thumb className="relative block aspect-video w-[132px] flex-none overflow-hidden rounded-[13px] bg-[#0b0908]">
        <video data-film-preview className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-110" muted loop playsInline preload="none" poster="/video/preview.jpg" src="/video/preview.mp4" aria-hidden="true" tabIndex={-1} />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-9 place-items-center rounded-full bg-white text-primary shadow-md transition-transform duration-500 ease-soft group-hover:scale-115">
            <Play size={15} className="ml-0.5 fill-current" />
          </span>
        </span>
      </span>
      <span>
        <b className="block text-[15.5px] font-semibold tracking-[-.01em] text-ink">Vezi cum merge</b>
        <span className="text-[13px] text-ink-muted">O zi de lucru cu Maria</span>
      </span>
    </a>
  )
}

/** Native <dialog> with the product film. `landing.ts` gives it the wide or, on an upright screen, the vertical cut (`data-tall`); nothing of it loads until it is opened. Closed by the X, the backdrop or Esc. */
export default function FilmDialog() {
  return (
    <dialog
      id="film"
      aria-label="Film de prezentare Stafy"
      className="group/film fixed inset-0 m-auto w-[min(1200px,calc(100vw-24px),calc((100dvh-136px)*16/9))] data-tall:w-[min(calc(100vw-24px),calc((100dvh-136px)*9/16))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[#0b0908]/80 backdrop:opacity-0 backdrop:backdrop-blur-md backdrop:transition-opacity backdrop:duration-300 data-shown:backdrop:opacity-100"
    >
      <div data-film-box className="overflow-hidden rounded-[20px] bg-[#0b0908] shadow-[0_40px_120px_rgb(0_0_0/.55)]">
        <video className="block aspect-video w-full group-data-tall/film:aspect-[9/16]" controls playsInline preload="none" aria-label="Film de prezentare Stafy, 41 de secunde, cu voce">
          <track kind="captions" src="/video/prezentare.vtt" srcLang="ro" label="Română" />
        </video>
      </div>
      <button type="button" data-close-film aria-label="Închide filmul" className="btn btn-circle absolute -top-14 right-0 border-0 bg-white/15 text-white shadow-none hover:bg-white/30">
        <X size={20} />
      </button>
    </dialog>
  )
}
