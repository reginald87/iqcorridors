import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Problem from '@/components/sections/Problem';
import HowItWorks from '@/components/sections/HowItWorks';
import ServicesOverview from '@/components/sections/ServicesOverview';
import PricingCards from '@/components/sections/PricingCards';
import USP from '@/components/sections/USP';
import Testimonials from '@/components/sections/Testimonials';
import CTABanner from '@/components/sections/CTABanner';
import TrustBadges from '@/components/sections/TrustBadges';
import CountriesSection from '@/components/sections/CountriesSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <Problem />
        <CountriesSection />
        <HowItWorks />
        <ServicesOverview />
        <PricingCards />
        <USP />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}