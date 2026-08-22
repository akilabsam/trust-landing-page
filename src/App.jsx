import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import GiveReceive from './components/GiveReceive'
import TrustSecurity from './components/TrustSecurity'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-body text-slate-900 bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <GiveReceive />
      <TrustSecurity />
      <Footer />
    </div>
  )
}
