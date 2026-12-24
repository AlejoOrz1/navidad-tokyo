const sponsors = ['ABSOLUT', 'CORONA', 'JÄGERMEISTER', 'SKYY']

export default function Sponsors() {
  return (
    <section className="bg-surface-container-low border-y border-white/[0.08]">
      <div className="px-5 py-9 flex flex-col items-center gap-4 text-center">
        <span className="font-mono text-label-sm uppercase text-on-surface-variant">
          CON EL ACOMPAÑAMIENTO DE
        </span>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {sponsors.map((sponsor) => (
            <span
              key={sponsor}
              className="font-headline text-[18px] font-extrabold tracking-widest text-white/90"
            >
              {sponsor}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}