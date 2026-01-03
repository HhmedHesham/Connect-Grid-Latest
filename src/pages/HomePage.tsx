import { Seo } from '@/components/shared/Seo';
import { HeroSection } from '@/components/homepage/HeroSection';
import { ServicesGrid } from '@/components/homepage/ServicesGrid';
import { TestimonialsCarousel } from '@/components/homepage/TestimonialsCarousel';
import { PortfolioSection } from '@/components/homepage/PortfolioSection';
import { CtaSection } from '@/components/homepage/CtaSection';
import { CONTACT_DETAILS } from '@/constants';
export function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Connect Grid",
    "url": "https://connectgrid.com/",
    "logo": "https://connectgrid.com/logo.png",
    "founder": "Mohammed Abu Khamseen",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": CONTACT_DETAILS.phone,
      "contactType": "customer service",
      "areaServed": "SA",
      "availableLanguage": ["English", "Arabic"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Olaya",
      "addressLocality": "Riyadh",
      "addressRegion": "Riyadh Province",
      "addressCountry": "SA"
    },
    "sameAs": [
      "https://www.linkedin.com/company/connect-grid/",
      "https://facebook.com/connectgrid",
      "https://instagram.com/connectgrid"
    ]
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://connectgrid.com/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://connectgrid.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };
  return (
    <>
      <Seo
        title="Connect Grid | Top Digital Marketing Agency in Riyadh"
        description="Connect Grid drives growth with data-driven SEO, PPC, and social media marketing. Partner with Riyadh's leading agency for measurable digital excellence."
        keywords="digital marketing agency Riyadh, SEO services Saudi Arabia, social media marketing Riyadh, marketing agency Olaya, PPC management SA"
        type="website"
        schema={{
          "@context": "https://schema.org",
          "@graph": [organizationSchema, websiteSchema]
        }}
      />
      <HeroSection />
      <ServicesGrid />
      <TestimonialsCarousel />
      <PortfolioSection />
      <CtaSection />
    </>
  );
}