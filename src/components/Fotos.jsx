const steps = [
  {
    number: '01',
    title: 'Abrí la carpeta',
    text: 'No necesitás cuenta ni contraseña: alcanza con el link.',
  },
  {
    number: '02',
    title: 'Buscá tus fotos',
    text: 'Recorré la galería y encontrá tus mejores momentos.',
  },
  {
    number: '03',
    title: 'Descargalas',
    text: 'Guardalas y compartilas con quien estuvo ahí.',
  },
]

export default function Fotos() {
  return (
    <section id="fotos" className="relative overflow-hidden bg-burgundy">
      <div className="candy-cane-strip" aria-hidden="true" />

      <svg
        className="absolute top-12 left-4 w-12 h-12 text-white/[0.08] pointer-events-none"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1M9 4l3 3 3-3M9 20l3-3 3 3" />
      </svg>

      <svg
        className="absolute top-28 right-5 w-14 h-14 text-white/[0.08] pointer-events-none"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </svg>

      <svg
        className="absolute bottom-14 left-6 w-10 h-10 text-white/[0.07] pointer-events-none"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </svg>

      <div className="relative px-5 py-16 text-center flex flex-col items-center gap-5">
        <div className="inline-flex items-center gap-2 font-mono text-mono-md uppercase text-secondary">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            ac_unit
          </span>
          <span>FOTOS DEL EVENTO</span>
        </div>

        <h2 className="font-display text-display-xl-mobile text-on-surface">
          Encontrate en la
          <br />
          noche del 24
        </h2>

        <p className="max-w-[340px] font-body text-body-lg text-white/85">
          Todas las fotos de Navidad Tokyo están en una carpeta compartida de Google Drive.
          Entrá, buscá tus momentos y descargalas en su calidad original.
        </p>

        <a
          href="https://drive.google.com/drive/folders/REEMPLAZAR_CON_EL_ID_DE_TU_CARPETA"
          className="mt-1 w-full max-w-[340px] inline-flex items-center justify-center gap-3 bg-primary text-on-primary font-label text-label-lg px-7 py-4 rounded-full shadow-[0_14px_40px_rgba(0,0,0,0.4)] transition-transform duration-state-change ease-state-change active:scale-[0.98]"
        >
          <span>Abrir galería en Google Drive</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_outward
          </span>
        </a>

        <div className="mt-6 w-full flex flex-col gap-4 text-left">
          {steps.map((step) => (
            <article
              key={step.number}
              className="bg-white/[0.08] border border-secondary/25 rounded-lg p-5"
            >
              <div className="font-display font-extrabold text-[28px] leading-none text-secondary">
                {step.number}
              </div>
              <h3 className="mt-1.5 font-title text-title-md text-on-surface">{step.title}</h3>
              <p className="mt-1 font-body text-body-md text-white/80">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}