'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import Card from '@/components/ui/Card';

interface Service {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  icon: string;
  order: number;
}

const ServicesOverview = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const selectedCountry = typeof window !== 'undefined' ? window.localStorage.getItem('selected_country_id') : null;
        const q = selectedCountry ? `?country_id=${selectedCountry}` : '';
        const response = await fetch(`http://127.0.0.1:8000/api/services${q}`);
        if (response.ok) {
          const data = await response.json();
          setServices(data.slice(0, 4)); // Show first 4 services
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        // Fallback
        setServices([
          { id: 1, title: 'Embassy Legalization', slug: 'embassy', short_description: 'Official embassy document legalization', icon: '🏛️', order: 1 },
          { id: 2, title: 'Ministry Authentication', slug: 'mofa', short_description: 'MOFA authentication services', icon: '📜', order: 2 },
          { id: 3, title: 'Notary Services', slug: 'notary', short_description: 'Professional notarization', icon: '✍️', order: 3 },
          { id: 4, title: 'Translation', slug: 'translation', short_description: 'Certified document translation', icon: '🌐', order: 4 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <Container>
          <SectionTitle>Our Services</SectionTitle>
          <div className="flex overflow-x-auto space-x-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:space-x-0 md:overflow-visible">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="min-w-[200px] md:min-w-0 animate-pulse">
                <div className="h-10 w-10 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <Container>
        <SectionTitle>Our Services</SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex overflow-x-auto space-x-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:space-x-0 md:overflow-visible"
        >
          {services.map((service) => (
            <Card key={service.id} className="min-w-[200px] md:min-w-0 hover:shadow-lg transition-shadow cursor-pointer" href={`/services/${service.slug}`}>
              <div className="text-4xl mb-4">{service.icon || '🔹'}</div>
              <h3 className="font-semibold text-navy mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.short_description}</p>
            </Card>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default ServicesOverview;
