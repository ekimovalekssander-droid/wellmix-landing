import Header from './components/Header'
import Hero from './components/Hero'
import Complectation from './components/Complectation'
import Silence from './components/Silence'
import Warranty from './components/Warranty'
import Selection from './components/Selection'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Complectation />
      <Silence />
      <Warranty />
      <Selection />
      <CTA />
      <Footer />
    </div>
  )
}
