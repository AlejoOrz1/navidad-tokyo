import React, { useEffect, useRef, useState } from 'react';

const djs = [
  {
    number: '01',
    name: 'Zeta Farina - Full Cachengue',
    src: '/img/dj-zeta.jpg',
  },
  {
    number: '02',
    name: 'Nico Olguín B2B Diego Martínez - Full Cachengue',
    src: '/img/dj-nico-diego.jpg',
  },
];

export default function Lineup() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="lineup"
      ref={sectionRef}
      className={`lineup-section ${active ? 'is-visible' : ''}`}
    >
      <div className="lineup-header">
        <span className="lineup-eyebrow">LINE-UP</span>
        <h2 className="lineup-title">La noche que pasó por el escenario</h2>
      </div>

      <div className="lineup-timeline">
        {/* Nodo de inicio con estrella */}
        <div className="timeline-start-row">
          <div className="start-node" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.85 9.15L22 12L14.85 14.85L12 22L9.15 14.85L2 12L9.15 9.15L12 2Z" />
            </svg>
          </div>
          <span className="timeline-start-label">INICIO DEL SHOW</span>
        </div>

        {/* Tarjetas de los DJs con su propio tramo de línea vertical */}
        <div className="timeline-items">
          {djs.map((dj, index) => (
            <div key={dj.number} className={`timeline-item item-${index + 1}`}>
              <div className="item-line-bg" />
              <div className="item-line-fill" />

              <div className="timeline-dot" />
              <div className="timeline-connector" />
              <article className={`dj-card dj-card-${index + 1}`}>
                <span className="dj-badge">{dj.number}</span>
                <img
                  src={dj.src}
                  alt={dj.name}
                  className="dj-card-img"
                  loading="lazy"
                />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}