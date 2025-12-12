import Navbar from './components/Navbar'
import Hero from "./components/Hero.tsx";
import Features from "./components/Features.tsx";
import Pricing from "./components/Pricing.tsx";
import Testimonials from "./components/Testimonials.tsx";
import Footer from "./components/Footer.tsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
        <Navbar />
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <Footer />
    </div>
  )
}

export default App
