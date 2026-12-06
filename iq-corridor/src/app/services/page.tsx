'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaGlobe, FaBuilding, FaFileSignature, FaTruck } from 'react-icons/fa';

interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  short_description: string;
  icon: string;
  features: string[];
  benefits: string[];
  process_steps: string[];
  order: number;
}

const iconMap: { [key: string]: React.ElementType } = {
  'globe': FaGlobe,
  'building': FaBuilding,
  'file': FaFileSignature,
  'truck': FaTruck,
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Services';
    
    const fetchServices = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/services');
        if (response.ok) {
          const data = await response.json();
          setServices(data);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        // Fallback data
        setServices([
          {
            id: 1,
            title: 'Embassy Legalization',
            slug: 'embassy',
            short_description: 'Official embassy stamp and signature on your documents for international recognition.',
            description: 'Embassy legalization is the process of having your documents authenticated by the embassy of the destination country.',
            icon: 'globe',
            features: ['Authentication', 'Stamping', 'Verification'],
            benefits: ['International recognition', 'Legal validity'],
            process_steps: ['Prepare documents', 'Submit to embassy', 'Receive legalized documents'],
            order: 1
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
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
          {[1, 2, 3, 4].map((i) => (
            <section key={i} className="py-16 bg-gray-50">
              <Container>
                <div className="grid md:grid-cols-2 gap-12 animate-pulse">
                  <div className="space-y-4">
                    <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="h-80 bg-gray-200 rounded-2xl"></div>
                </div>
              </Container>
            </section>
          ))}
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
                Our <span className="text-green">Services</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Comprehensive document legalization services tailored for African immigrants and students.
              </p>
            </motion.div>
          </Container>
        </section>

        {services.map((service, idx) => {
          const IconComponent = iconMap[service.icon] || FaGlobe;
          return (
            <section key={service.id} className={`py-16 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
              <Container>
                <motion.div
                  className={`grid md:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className={idx % 2 === 1 ? 'md:col-start-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-green rounded-full flex items-center justify-center text-white text-2xl">
                        <IconComponent />
                      </div>
                      <h2 className="text-3xl font-bold text-navy">{service.title}</h2>
                    </div>
                    <p className="text-xl text-gray-700 mb-6">{service.short_description}</p>
                    <p className="text-gray-600 mb-6">{service.description}</p>

                    {service.process_steps && service.process_steps.length > 0 && (
                      <>
                        <h3 className="text-xl font-semibold text-navy mb-4">Our Process</h3>
                        <ul className="space-y-3 mb-8">
                          {service.process_steps.map((step, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="text-gray-700">{step}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    <Button href="/apply" size="lg">
                      Start {service.title}
                    </Button>
                  </div>
                  <div className={`hidden md:block ${idx % 2 === 1 ? 'md:col-start-1' : ''}`}>
                    <div className="bg-gradient-to-br from-navy to-green h-80 rounded-2xl flex items-center justify-center">
                      <IconComponent className="text-white text-6xl opacity-80" />
                    </div>
                  </div>
                </motion.div>
              </Container>
            </section>
          );
        })}

        <section className="py-16 bg-navy text-white text-center">
          <Container>
            <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Our expert team is here to guide you through the entire document legalization process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/apply"
                className="bg-white text-navy px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Apply Now
              </motion.a>
              <motion.a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-navy transition-all duration-300 inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
