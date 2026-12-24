const items = [
  { icon: 'calendar_today', label: 'FECHA', value: '24 de diciembre' },
  { icon: 'location_on', label: 'LUGAR', value: 'Finca La Mariana' },
  { icon: 'music_note', label: 'FORMATO', value: 'Full Cachengue' },
  { icon: 'star', label: 'ZONA', value: 'VIP Campo' },
]

export default function Info() {
  return (
    <section className="bg-surface-container-low">
      <div className="px-5 py-10 grid grid-cols-1 gap-6">
        {items.map((item) => (
          <div key={item.label} className="flex gap-3.5 items-start">
            <span
              className="material-symbols-outlined text-[28px] text-primary-accent shrink-0"
              aria-hidden="true"
            >
              {item.icon}
            </span>

            <div>
              <div className="font-mono text-label-sm uppercase text-primary-soft">
                {item.label}
              </div>
              <div className="mt-0.5 font-title text-title-md text-on-surface">
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}