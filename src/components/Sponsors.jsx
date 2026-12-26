import React from 'react';

const sponsors = [
  { name: 'Absolut', src: '/img/absolut.png' },
  { name: 'Corona', src: '/img/corona.png' },
  { name: 'Jägermeister', src: '/img/jager.png' },
  { name: 'Skyy', src: '/img/skyy.png' },
];

export default function Sponsors() {
  return (
    <section className="sponsors-section">
      <p className="sponsors-title">CON EL ACOMPAÑAMIENTO DE</p>

      <div className="marquee-container">
        <div className="marquee-track">
          {/* Grupo 1 */}
          {sponsors.map((sponsor) => (
            <div key={sponsor.name} className="sponsor-item">
              <img src={sponsor.src} alt={sponsor.name} className="sponsor-logo" />
            </div>
          ))}

          {/* Grupo 2 (duplicado para loop infinito sin cortes) */}
          {sponsors.map((sponsor) => (
            <div key={`${sponsor.name}-dup`} className="sponsor-item" aria-hidden="true">
              <img src={sponsor.src} alt={sponsor.name} className="sponsor-logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}