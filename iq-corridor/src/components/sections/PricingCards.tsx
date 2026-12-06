'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';

interface PricingPlan {
  id: number;
  name: string;
  plan_type: string;
  price: string;
  description: string;
  features: string[];
  is_popular: boolean;
  order: number;
}

const PricingCards = () => {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const selectedCountry = typeof window !== 'undefined' ? window.localStorage.getItem('selected_country_id') : null;
        const q = selectedCountry ? `?country_id=${selectedCountry}` : '';
        const response = await fetch(`http://127.0.0.1:8000/api/pricing${q}`);
        if (response.ok) {
          const data = await response.json();
          setPlans(data);
        }
      } catch (error) {
        console.error('Error fetching pricing:', error);
        // Fallback
        setPlans([
          { id: 1, name: 'Basic', plan_type: 'basic', price: 'From $900', description: 'Essential legalization', features: ['Embassy legalization only', 'Standard timeline'], is_popular: false, order: 1 },
          { id: 2, name: 'Standard', plan_type: 'standard', price: '$1,100 – $1,500', description: 'Complete service package', features: ['Notary', 'MOFA', 'Embassy', 'Courier', 'Updates'], is_popular: true, order: 2 },
          { id: 3, name: 'Premium', plan_type: 'premium', price: '$2,500 – $3,000', description: 'Premium fast-track service', features: ['Full chain', 'Fast-track', 'Dedicated manager', 'Express courier'], is_popular: false, order: 3 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <Container>
          <SectionTitle>Service Packages</SectionTitle>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border border-gray-200 rounded-xl p-6 animate-pulse">
                <div className="h-8 bg-gray-200 rounded mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="h-4 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <Container>
        <SectionTitle>Service Packages</SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mt-10"
        >
          {plans.map((plan, idx) => (
            <div key={plan.id} className={`border border-navy rounded-xl p-6 ${idx % 2 === 0 ? 'bg-navy' : 'bg-green'} ${plan.is_popular ? 'ring-2 ring-green shadow-lg' : ''}`}>
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="text-green font-semibold mt-2">{plan.price}</p>
              <p className="text-white/80 text-sm mt-1">{plan.description}</p>
              <ul className="mt-4 space-y-2">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white">
                    <span className="text-green">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <Button href="/apply" variant={plan.is_popular ? 'primary' : 'outline-white'} className="w-full mt-6">
                Select {plan.name}
              </Button>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default PricingCards;
