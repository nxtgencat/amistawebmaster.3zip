import TopBanner from "../components/TopBanner"
import Header from "../components/Header"
import HeroSection from "../components/HeroSection"
import OverviewSection from "../components/OverviewSection"
import ServicesGrid from "../components/ServicesGrid"
import GallerySection from "../components/GallerySection"
import FeaturesSection from "../components/FeaturesSection"
import CTASection from "../components/CTASection"
import TestimonialsSection from "../components/TestimonialsSection"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <>

      <Header />
      <main id="main-content">
        <HeroSection />
        <OverviewSection />
        <GallerySection />
        <ServicesGrid />
        <FeaturesSection />
        <CTASection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  )
}
