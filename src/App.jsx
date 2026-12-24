import Header from './components/Header.jsx'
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
}