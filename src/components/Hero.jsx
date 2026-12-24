import { IMG } from '../data/images.js'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-bg">
      <div className="relative w-full">
        <img
          src={IMG.hero}
          alt="Hello Navidad, Tokyo Producciones. 24 de diciembre en Finca La Mariana"
          className="block w-full h-auto"
        />

        <svg
          className="absolute top-6 left-5 w-6 h-6 text-white/25 pointer-events-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1M9 4l3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3" />
        </svg>

        <svg
          className="absolute top-16 right-6 w-5 h-5 text-white/20 pointer-events-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
        </svg>

        <div
          className="absolute inset-x-0 bottom-0 pt-24 px-5 pb-6 flex flex-col items-center gap-4 text-center"
          style={{
            background:
              'linear-gradient(to top, rgba(10,6,30,0.92) 0%, rgba(10,6,30,0.62) 60%, transparent 100%)',
          }}
        >
          <p className="m-0 max-w-[340px] font-body text-body-md text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            La noche del 24 ya es historia. Revivila en fotos y encontrate en cada momento del evento.
          </p>

          <div className="flex flex-col w-full max-w-[290px] gap-2.5">
            <a
              href="#fotos"
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label text-label-lg px-6 py-3.5 rounded-full shadow-[0_10px_30px_rgba(209,16,44,0.5)] transition-transform duration-state-change ease-state-change active:scale-[0.98]"
            >
              <span>Ver fotos del evento</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#lineup"
              className="w-full inline-flex items-center justify-center bg-hero-scrim/75 border border-secondary/60 text-white font-label text-label-lg px-6 py-3.5 rounded-full transition-transform duration-state-change ease-state-change active:scale-[0.98]"
            >
              Ver line-up
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}