import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturesSection } from "@/components/home/features-section"
import { ProductCategoriesSection } from "@/components/home/product-categories-section"
import { ServicesSection } from "@/components/home/services-section"
import { StandardsSection } from "@/components/home/standards-section"
import { PortfolioPreviewSection } from "@/components/home/portfolio-preview-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTASection } from "@/components/home/cta-section"
import { ScrollToTop } from "@/components/scroll-to-top"
import { StructuredData } from "@/components/structured-data"
import { organizationSchema } from "@/lib/seo-data"

export default function HomePage() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ProductCategoriesSection />
        <ServicesSection />
        <StandardsSection />
        <PortfolioPreviewSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
