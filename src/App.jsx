import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import WhyChoosingUs from './components/WhyChoosingUs'
import BestSellingProducts from './components/BestSellingProducts'
import ExperiencesAndMaterials from './components/ExperiencesAndMaterials'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <WhyChoosingUs />
      <BestSellingProducts />
      <ExperiencesAndMaterials />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App
