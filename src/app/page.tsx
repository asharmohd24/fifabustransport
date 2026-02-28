// app/page.tsx
import Hero from '../components/Hero'
import ServiceSection from '../components/ServiceSection'
import WhyChooseUs from '../components/WhyChooseUsSection'
import HowItWorks from '../components/HowItWorksSection'
import FinalCta from '../components/FinalCtaSection'
import PartnersSwiper from '../components/Partners'
import BigNumbersSection from '../components/BigNumbersSection'

export const metadata = {
  title: "FIFA World Cup 2026 Transport | Coach & Bus Hire for All 16 Host Cities",
  description: "Book reliable coach hire, minibus rental, and match-day shuttle services for the FIFA World Cup 2026. We cover all 16 host cities across the USA, Canada, and Mexico — New York, Los Angeles, Dallas, Miami, Houston, Atlanta, and more. Professional drivers, modern fleet, 24/7 support from June 11 to July 19, 2026.",
  keywords: [
    "FIFA World Cup 2026 transport",
    "World Cup 2026 bus hire",
    "World Cup 2026 coach rental USA",
    "match day shuttle bus FIFA 2026",
    "World Cup 2026 airport transfers",
    "group transport World Cup 2026",
    "World Cup fan bus hire",
    "FIFA 2026 host city transport",
    "World Cup New York transport",
    "World Cup Los Angeles coach hire",
    "World Cup Dallas bus hire",
    "World Cup Miami transport",
    "World Cup Houston shuttle",
    "World Cup Atlanta bus hire",
    "World Cup Kansas City transport",
    "World Cup Philadelphia shuttle",
    "World Cup Boston transport",
    "World Cup Seattle coach hire",
    "World Cup San Francisco transport",
    "World Cup Toronto bus hire",
    "World Cup Vancouver transport",
    "World Cup Mexico City coach hire",
    "World Cup Guadalajara transport",
    "World Cup Monterrey shuttle",
    "MetLife Stadium transport 2026",
    "SoFi Stadium shuttle 2026",
    "AT&T Stadium transport 2026"
  ],
  openGraph: {
    title: "FIFA World Cup 2026 Transport | Coach & Bus Hire for All 16 Host Cities",
    description: "Reliable coach hire, minibus rental, airport transfers, and match-day shuttles for fans and groups at all 16 FIFA World Cup 2026 host cities.",
    type: "website",
    url: "https://worldcuptransport.com",
  }
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceSection />
      <PartnersSwiper />
      <WhyChooseUs />
      <HowItWorks />
      <BigNumbersSection />
      <FinalCta />
    </>
  );
}