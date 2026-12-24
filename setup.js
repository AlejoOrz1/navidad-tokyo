const fs = require('node:fs')
const path = require('node:path')

const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content, 'utf8')
  console.log('✅', file)
}

write('package.json', `{
  "name": "navidad-tokyo",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "vite": "^6.0.0"
  }
}`)

write('vite.config.js', `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`)

write('postcss.config.js', `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`)

write('tailwind.config.js', `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#D1102C',
        'on-primary': '#FFFFFF',
        'primary-bright': '#E8112E',
        'on-primary-bright': '#FFFFFF',
        'primary-soft': '#FF8896',
        'primary-accent': '#FF5A6E',
        'secondary': '#FFF3DC',
        'on-secondary': '#140B2E',
        'surface': '#0D0A24',
        'surface-container-low': '#14102F',
        'surface-container': '#1F1842',
        'surface-container-high': '#2B1659',
        'on-surface': '#FFFFFF',
        'on-surface-variant': '#C7C3D9',
        'outline': '#494368',
        'outline-subtle': '#231E3E',
        'scrim': '#08061A',
        'hero-bg': '#140B2E',
        'hero-scrim': '#14083C',
        'lineup-eyebrow': '#2B0A3D',
        'pine': '#0E3325',
        'burgundy': '#4A0817',
      },
      borderRadius: {
        'sm': '4px',
        DEFAULT: '8px',
        'md': '12px',
        'lg': '18px',
        'xl': '22px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-sm': '48px',
        'section-lg': '96px',
        'page-margin': '32px',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        headline: ['Outfit', 'sans-serif'],
        title: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Outfit', 'sans-serif'],
        mono: ['Outfit', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['72px', { lineHeight: '74px', letterSpacing: '-1px', fontWeight: '800' }],
        'display-xl-mobile': ['38px', { lineHeight: '42px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'display-lg': ['60px', { lineHeight: '64px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'display-lg-mobile': ['34px', { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'headline-lg': ['48px', { lineHeight: '50px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'headline-lg-mobile': ['32px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '800' }],
        'headline-md': ['22px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '700' }],
        'title-lg': ['22px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '700' }],
        'title-md': ['19px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '700' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['16px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '2.5px', fontWeight: '700' }],
        'mono-md': ['13px', { lineHeight: '18px', letterSpacing: '3px', fontWeight: '700' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '280ms',
        'marquee-loop': '28000ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'marquee-loop': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'marquee-loop': 'linear',
      },
    },
  },
  plugins: [],
}`)

write('index.html', `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Navidad Tokyo — Hello Navidad | Finca La Mariana</title>

    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet" />
  </head>
  <body class="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`)

write('vercel.json', `{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}`)

write('.gitignore', `node_modules
dist
.env
.env.local
`)

write('src/index.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

.material-symbols-outlined,
.material-symbols-rounded,
.material-symbols-sharp,
.material-icons {
  display: inline-block;
  width: 1em;
  height: 1em;
  line-height: 1 !important;
  box-sizing: content-box;
  overflow: hidden;
  white-space: nowrap;
  direction: ltr;
  vertical-align: middle;
}

[hidden] { display: none !important; }

@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.animate-marquee {
  animation: marquee-scroll 24s linear infinite;
}

.candy-cane-strip {
  height: 6px;
  background: repeating-linear-gradient(
    -45deg,
    #D1102C 0px,
    #D1102C 10px,
    #FFF3DC 10px,
    #FFF3DC 20px
  );
}

@media (prefers-reduced-motion: reduce) {
  .animate-marquee { animation: none !important; }
}`)

write('src/main.jsx', `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)`)

write('src/data/images.js', `export const IMG = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDEzNFL78ZM00eFCmdNsQT3Hy_hf4vjiJkNGuC_cC4QAoJvDyudinzQfPUharchu1kknpZ64i9Kbslftpv01hvmL58RmFDiNlNw4Yc0pyo6YMrCzM9qyPVzs3e6u0gQh-44_UFyh2gaFrABTqHM8rPjKdElpLMzl3d56gbFwPyu5JIAewOkQAZ_0AH3m2xnvQc_T5gzD0Ai24RRsk1qILVeqE0_Y0fiNRBGf0uIch1TZCFQfgo6NFQ7zNY',
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrDwxhjXt3zG9-0zzONBbPIW126Z8N0aILZ-6QrXBeAvA-PGbtnNVRh6Xn1Xb5rSeK0HkhHpVqOWssy0QhMZEIveTzOk6DzDmoQPT7VUTmqZ1FnPAKjmjAcGUpT_oQUOM-XEDMg_ax3K2_lYSrk7gRZoNCxG2-QgUmr_-jveSqrxXLCUnBOHfMs8fwqvr8jxLDqzBcscI5iQiR_QcYWsaksD7vsECGRQ8JGx9CIpm6uA5XnSiuApsxtdfuIg2PU',
  vip: 'https://lh3.googleusercontent.com/aida/ALJJyrDgjG7vMz_lRz5ZlcTeJMIg0mKkDHmSW7yq7mN56dkszDavtgtCzev42T1MwnaWMLmWDDrt88SC1JEfuRpJA8K83iILoM4yVQd2SuxPQErlOPwCi6zVKVdp3bPFY_tMDGUu-RhCbGlqICCiN5SPRUiepIdtHFLNOrgvKRgkjoWV30M5_rdrTtADY4DyZ0iinyMQaZzEPcEZPIUyAuMr4HqSMQLuaJWzRj0KrLvp_5lgRYSxQFr13OyeKarrhfzfLk8',
  fuego: 'https://lh3.googleusercontent.com/aida/ALJJyrCPSJZpFzkCx4TPEJQiBGAaUIXZWOAuXLwsHSHY6z9_9ROiPCuCSIeQhm9OTQAdK60WyGl28fxK9GWmwLDN2bBPHeWKfikn4Vg4lfj3KGzjpeeoGyoBn_v3aOWFDGVUzgwMZ3UuLo8oYIVkhwVC4nZx4jW976dyp8tkamL0ugizkhNzlDRVg7HcIsqCF2CvtmlnipxNf_OkhIowcHgKCGGUwHia-IZfwYp5ZqZHriC7MU_IYpcBq13NwGi2R2SpduXJLvmK',
}`)

write('src/App.jsx', `import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Info from './components/Info.jsx'
import Lineup from './components/Lineup.jsx'
import Momentos from './components/Momentos.jsx'
import Sponsors from './components/Sponsors.jsx'
import Fotos from './components/Fotos.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      <Header />

      <main className="flex-1">
        <Hero />
        <Marquee />
        <Info />
        <Lineup />
        <Momentos />
        <Sponsors />
        <Fotos />
      </main>

      <Footer />
    </div>
  )
}`)

write('src/components/Header.jsx', `import { IMG } from '../data/images.js'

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
}`)

write('src/components/Hero.jsx', `import { IMG } from '../data/images.js'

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
}`)

write('src/components/Marquee.jsx', `import { Fragment } from 'react'

const items = [
  '24 DIC',
  'FINCA LA MARIANA',
  'FULL CACHENGUE',
  'HELLO NAVIDAD',
  'TOKYO PRODUCCIONES',
]

function Group({ hidden = false }) {
  return (
    <div className="flex gap-8 pr-8 items-center" aria-hidden={hidden || undefined}>
      {items.map((text, i) => (
        <Fragment key={text + '-' + i}>
          <span>{text}</span>
          <span className="text-white">*</span>
        </Fragment>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <>
      <div className="candy-cane-strip" aria-hidden="true" />

      <div className="bg-primary overflow-hidden">
        <div className="animate-marquee flex w-max font-display font-extrabold text-[15px] tracking-widest text-white py-3 whitespace-nowrap">
          <Group />
          <Group hidden />
        </div>
      </div>

      <div className="candy-cane-strip" aria-hidden="true" />
    </>
  )
}`)

write('src/components/Info.jsx', `const items = [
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
}`)

write('src/components/Lineup.jsx', `function Snowflake({ className, detailed = true }) {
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
}`)

write('src/components/Momentos.jsx', `import { IMG } from '../data/images.js'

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
}`)

write('src/components/Sponsors.jsx', `const sponsors = ['ABSOLUT', 'CORONA', 'JÄGERMEISTER', 'SKYY']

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
}`)

write('src/components/Fotos.jsx', `const steps = [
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
}`)

write('src/components/Footer.jsx', `import { IMG } from '../data/images.js'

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
}`)

console.log('\n✅ Listo. Ahora corré: npm install && npm run dev')