function Snowflake({ className, detailed = true }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      {detailed ? (
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1M9 4l3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3" />
      ) : (
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      )}
    </svg>
  )
}

export default function Lineup() {
  return (
    <section id="lineup" className="relative overflow-hidden bg-burgundy">
      <Snowflake className="absolute top-6 right-5 w-16 h-16 text-white/[0.08] pointer-events-none" />
      <Snowflake
        className="absolute top-1/2 left-3 w-10 h-10 text-white/[0.07] pointer-events-none"
        detailed={false}
      />
      <Snowflake className="absolute bottom-8 right-8 w-12 h-12 text-white/[0.07] pointer-events-none" />

      <div className="relative px-5 py-16">
        <div className="inline-flex items-center gap-2 font-mono text-mono-md uppercase text-secondary">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            ac_unit
          </span>
          <span>LINE-UP</span>
        </div>

        <h2 className="mt-2 font-display text-display-lg-mobile text-on-surface">
          La noche que pasó por el escenario
        </h2>

        <div className="mt-8 flex flex-col gap-5">
          <article className="relative min-h-[280px] overflow-hidden rounded-xl p-6 flex flex-col justify-end bg-white/[0.07] border border-secondary/25 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <span
              className="font-display font-extrabold text-[110px] leading-none text-white/[0.12] absolute top-2 right-5 select-none pointer-events-none"
              aria-hidden="true"
            >
              01
            </span>

            <span className="self-start bg-primary text-on-primary font-label text-label-sm px-3 py-1 rounded-sm uppercase">
              FULL CACHENGUE
            </span>

            <h3 className="mt-3.5 font-display text-display-lg-mobile leading-none text-on-surface uppercase">
              ZETA
              <br />
              FARINA
            </h3>
          </article>

          <article className="relative min-h-[280px] overflow-hidden rounded-xl p-6 flex flex-col justify-end bg-white/[0.07] border border-secondary/25 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <span
              className="font-display font-extrabold text-[110px] leading-none text-white/[0.12] absolute top-2 right-5 select-none pointer-events-none"
              aria-hidden="true"
            >
              02
            </span>

            <span className="self-start bg-primary text-on-primary font-label text-label-sm px-3 py-1 rounded-sm uppercase">
              FULL CACHENGUE
            </span>

            <h3 className="mt-3.5 font-display text-headline-lg-mobile leading-none text-on-surface uppercase">
              NICO OLGUÍN
              <br />
              <span className="text-[18px] tracking-widest text-secondary inline-block my-1">
                B2B
              </span>
              <br />
              DIEGO MARTÍNEZ
            </h3>
          </article>
        </div>
      </div>
    </section>
  )
}