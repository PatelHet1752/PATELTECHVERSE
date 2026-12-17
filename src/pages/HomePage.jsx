import Seo from '../components/common/Seo'
import HeroSection from '../components/home/HeroSection'
import AboutPreview from '../components/home/AboutPreview'
import ServicesPreview from '../components/home/ServicesPreview'
import WhyChooseUs from '../components/home/WhyChooseUs'
import FeaturedProjects from '../components/home/FeaturedProjects'
import WorkProcess from '../components/home/WorkProcess'
import FinalCta from '../components/home/FinalCta'

export default function HomePage() {
  return (
    <>
      <Seo
        path="/"
        description="Patel Tech Verse builds powerful websites, e-commerce platforms, custom web applications, and 3D interactive digital solutions. Build. Innovate. Transform."
      />
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <FeaturedProjects />
      <WorkProcess />
      <FinalCta />
    </>
  )
}
