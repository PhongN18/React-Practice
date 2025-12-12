import Navbar from './components/Navbar'
import Hero from "./components/Hero.tsx";
import Features from "./components/Features.tsx";
import Pricing from "./components/Pricing.tsx";
import Testimonials from "./components/Testimonials.tsx";
import Footer from "./components/Footer.tsx";
import {useEffect, useState} from "react";

function App() {
  const [scrolled, setScrolled] = useState(false);

  function handleScroll() {
      setScrolled(window.scrollY > 50);

      return () => window.removeEventListener('scroll', handleScroll)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
        <Navbar scrolled={scrolled} />
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <Footer />
    </div>
  )
}

export default App
