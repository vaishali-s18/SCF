import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ImpactCard from './components/ImpactCard'
import PlayButton from './components/PlayButton'
import AboutSection from './components/AboutSection'
import FeaturesSection from './components/FeaturesSection'
import ImpactStatsSection from './components/ImpactStatsSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="page-wrapper">
      
      <Navbar />

      
      <main>
        <section aria-label="Hero">
          <HeroSection />
          
          <ImpactCard />
          <PlayButton />
        </section>

      
        <div className="section-separator" />

        <AboutSection />

        
        <div className="section-separator" />

       
        <FeaturesSection />

        
        <ImpactStatsSection />

        
        <CTASection />
      </main>

      
      <Footer />
    </div>
  )
}

export default App
