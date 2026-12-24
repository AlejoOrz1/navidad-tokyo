import { IMG } from '../data/images.js'

export default function Footer() {
  return (
    <footer className="bg-scrim border-t border-white/[0.08]">
      <div className="px-5 py-9 flex flex-col items-center text-center gap-4">
        <img
          src={IMG.logo}
          alt="Hello Navidad — Tokyo"
          className="h-12 w-32 object-cover object-center"
        />

        <p className="font-mono text-label-sm uppercase text-on-surface-variant text-balance">
          TOKYO PRODUCCIONES · FINCA LA MARIANA · 24 DIC
        </p>

        <a
          href="https://www.instagram.com/navidad.tokyo/"
          className="font-label text-label-lg text-on-surface border border-white/30 px-6 py-2.5 rounded-full hover:bg-white/[0.06] transition-colors duration-state-change"
        >
          @navidad.tokyo
        </a>
      </div>
    </footer>
  )
}