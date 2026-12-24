import { IMG } from '../data/images.js'

export default function Momentos() {
  return (
    <section id="momentos" className="bg-surface">
      <div className="px-5 py-16">
        <div className="inline-flex items-center gap-2 font-mono text-mono-md uppercase text-primary-accent">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            ac_unit
          </span>
          <span>MOMENTOS</span>
        </div>

        <h2 className="mt-2 font-display text-display-lg-mobile text-on-surface">
          Láseres, fuego y pista llena
        </h2>

        <div className="mt-8 flex flex-col gap-5">
          <article className="relative h-[360px] overflow-hidden rounded-xl border border-white/[0.08]">
            <img
              src={IMG.vip}
              alt="Público frente al escenario bajo láseres de colores en la zona VIP Campo"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-x-0 bottom-0 pt-14 px-5 pb-5"
              style={{
                background: 'linear-gradient(to top, rgba(8,4,30,0.92), transparent)',
              }}
            >
              <h3 className="font-title text-title-lg text-on-surface">VIP Campo</h3>
              <p className="mt-0.5 font-body text-body-md text-white/85">
                La pista, de frente al escenario
              </p>
            </div>
          </article>

          <article className="relative h-[360px] overflow-hidden rounded-xl border border-white/[0.08]">
            <img
              src={IMG.fuego}
              alt="Show de fuego y láseres verdes con el logo Hello Navidad"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-x-0 bottom-0 pt-14 px-5 pb-5"
              style={{
                background: 'linear-gradient(to top, rgba(8,4,30,0.92), transparent)',
              }}
            >
              <h3 className="font-title text-title-lg text-on-surface">Fuego y láseres</h3>
              <p className="mt-0.5 font-body text-body-md text-white/85">
                El show visual de la noche
              </p>
            </div>
          </article>

          <a
            href="#fotos"
            className="group relative h-[320px] overflow-hidden rounded-xl p-6 flex flex-col justify-between bg-primary border border-secondary/30 transition-transform duration-state-change ease-state-change active:scale-[0.99]"
          >
            <div className="absolute -right-[50px] -top-[50px] w-[220px] h-[220px] rounded-full bg-white/[0.12] pointer-events-none" />

            <svg
              className="absolute top-6 right-6 w-12 h-12 text-white/25 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1M9 4l3 3 3-3M9 20l3-3 3 3" />
            </svg>

            <div className="relative font-mono text-mono-md uppercase text-on-primary">
              GALERÍA COMPLETA
            </div>

            <div className="relative">
              <h3 className="font-display font-extrabold text-[30px] leading-tight text-on-surface">
                Todas las fotos del evento
              </h3>

              <div className="mt-3 inline-flex items-center gap-2 font-label text-label-lg text-on-surface">
                <span>Abrir galería</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}