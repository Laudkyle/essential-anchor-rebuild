import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import FeaturedStock from './components/FeaturedStock.jsx'
import StatsTestimonials from './components/StatsTestimonials.jsx'
import CallToAction from './components/CallToAction.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <FeaturedStock />
        <StatsTestimonials />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
