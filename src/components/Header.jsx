import { IMG } from '../data/images.js'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-white/[0.08]">
      <div className="px-4 h-16 flex items-center justify-between gap-2">
        <a href="#" className="inline-flex items-center shrink-0" aria-label="Hello Navidad — Tokyo">
          <img
            src={IMG.logo}
            alt="Hello Navidad — Tokyo"
            className="h-10 w-24 object-cover object-center"
          />
        </a>

        <nav className="flex items-center gap-3 shrink-0 min-w-0">
          <a
            href="#lineup"
            className="font-body text-body-md text-white/85 hover:text-white transition-colors duration-state-change"
          >
            Line-up
          </a>
          <a
            href="#momentos"
            className="font-body text-body-md text-white/85 hover:text-white transition-colors duration-state-change"
          >
            Momentos
          </a>
          <a
            href="#fotos"
            className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-4 py-2 rounded-full transition-transform duration-state-change ease-state-change active:scale-[0.98]"
          >
            Ver fotos
          </a>
        </nav>
      </div>
    </header>
  )
}