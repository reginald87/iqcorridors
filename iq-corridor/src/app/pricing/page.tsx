'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaCheck, FaStar } from 'react-icons/fa';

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

export default function Pricing() {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Pricing';
    
    const fetchPricing = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/pricing');
        if (response.ok) {
          const data = await response.json();
          setPlans(data);
        }
      } catch (error) {
        console.error('Error fetching pricing:', error);
        // Fallback
        setPlans([
          {
            id: 1,
            name: 'Basic',
            plan_type: 'basic',
            price: 'From $900',
            description: 'Essential legalization for single documents',
            features: ['Embassy legalization only', 'Standard timeline (4-6 weeks)', 'Document verification', 'Basic support'],
            is_popular: false,
            order: 1
          },
          {
            id: 2,
            name: 'Standard',
            plan_type: 'standard',
            price: '$1,100 – $1,500',
            description: 'Comprehensive service for most needs',
            features: ['Notary services', 'MOFA authentication', 'Embassy legalization', 'Courier services', 'Updates and tracking', 'Priority support'],
            is_popular: true,
            order: 2
          },
          {
            id: 3,
            name: 'Premium',
            plan_type: 'premium',
            price: '$2,500 – $3,000',
            description: 'Full-service package with dedicated support',
            features: ['Complete document chain', 'Fast-track processing (2-3 weeks)', 'Dedicated account manager', 'Express courier', 'Real-time updates', 'Premium support'],
            is_popular: false,
            order: 3
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <Breadcrumb />
        <main>
          <section className="pt-24 pb-16 bg-gradient-to-br from-navy via-navy-dark to-green text-white">
            <Container>
              <div className="text-center max-w-4xl mx-auto animate-pulse">
                <div className="h-16 bg-white/20 rounded mb-6"></div>
                <div className="h-8 bg-white/20 rounded w-3/4 mx-auto"></div>
              </div>
            </Container>
          </section>
          <section className="py-20 bg-white">
            <Container>
              <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200 animate-pulse">
                    <div className="h-8 bg-gray-200 rounded mb-2"></div>
                    <div className="h-12 bg-gray-200 rounded mb-4"></div>
                    <div className="space-y-3">
                      {[1, 2, 3, 4].map((j) => (
                        <div key={j} className="h-4 bg-gray-200 rounded"></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Breadcrumb />
      <main>
        <section className="pt-24 pb-16 bg-gradient-to-br from-navy via-navy-dark to-green text-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Transparent <span className="text-green">Pricing</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Clear pricing with no hidden fees. Choose the package that fits your document legalization needs.
              </p>
            </motion.div>
          </Container>
        </section>

        <section className="py-20 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-navy mb-6">Choose Your Package</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                All packages include professional handling and secure processing.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((pkg, idx) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border-2 ${
                    pkg.is_popular ? 'border-green transform scale-105' : 'border-gray-200'
                  }`}
                >
                  {pkg.is_popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-green text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1">
                        <FaStar className="text-xs" />
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-navy mb-2">{pkg.name}</h3>
                    <div className="text-4xl font-bold text-green mb-2">{pkg.price}</div>
                    <p className="text-gray-600">{pkg.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <FaCheck className="text-green text-lg mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => window.location.href = `/apply?package=${pkg.plan_type}`}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                      pkg.is_popular
                        ? 'bg-green text-white hover:bg-green-light'
                        : 'bg-navy text-white hover:bg-navy-dark'
                    }`}
                  >
                    Select {pkg.name}
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-20 bg-navy text-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Contact our team for a personalized quote.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/contact"
                  className="bg-white text-navy px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Us
                </motion.a>
                <motion.a
                  href="/apply"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-navy transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Apply Now
                </motion.a>
              </div>
            </motion.div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
