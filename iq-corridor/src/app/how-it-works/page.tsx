'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaUpload, FaCogs, FaTruck, FaCheckCircle } from 'react-icons/fa';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
  step_number: number;
  detailed_content?: string;
  image?: string;
}

const iconMap: { [key: string]: React.ElementType } = {
  'upload': FaUpload,
  'cogs': FaCogs,
  'truck': FaTruck,
  'check': FaCheckCircle,
};

const colorMap: { [key: number]: string } = {
  1: 'from-navy to-navy-dark',
  2: 'from-green to-green-light',
  3: 'from-navy-dark to-navy',
  4: 'from-green-light to-green',
};

export default function HowItWorks() {
  const [steps, setSteps] = useState<Step[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'How It Works';
    
    const fetchSteps = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/how-it-works');
        if (response.ok) {
          const data = await response.json();
          setSteps(data);
        }
      } catch (error) {
        console.error('Error fetching steps:', error);
        // Fallback
        setSteps([
          {
            id: 1,
            title: 'Submit Your Documents',
            description: 'Upload high-quality scans or photos of your documents through our secure online portal.',
            icon: 'upload',
            step_number: 1,
            detailed_content: 'Prepare original documents, take clear photos, upload through dashboard'
          },
          {
            id: 2,
            title: 'Document Processing',
            description: 'Our expert team handles all legalization steps with precision and care.',
            icon: 'cogs',
            step_number: 2,
            detailed_content: 'Verification, notarization, MOFA, embassy legalization'
          },
          {
            id: 3,
            title: 'Secure Delivery',
            description: 'Receive your legalized documents safely through our trusted courier partners.',
            icon: 'truck',
            step_number: 3,
            detailed_content: 'Tracked shipping, secure packaging, worldwide delivery'
          },
          {
            id: 4,
            title: 'Completion & Support',
            description: 'Get confirmation of successful legalization and ongoing support.',
            icon: 'check',
            step_number: 4,
            detailed_content: 'Digital confirmation, delivery confirmation, post-delivery support'
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchSteps();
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
              <div className="space-y-16">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex flex-col md:flex-row items-center gap-12 animate-pulse">
                    <div className="flex-1 space-y-4">
                      <div className="h-10 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-4 bg-gray-200 rounded"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                    <div className="flex-1 h-80 bg-gray-200 rounded-2xl"></div>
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
                How It <span className="text-green">Works</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Our streamlined process ensures your documents are legalized efficiently and securely.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/apply"
                  className="bg-white text-navy px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Application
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
              <h2 className="text-4xl font-bold text-navy mb-6">Our Process</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From submission to delivery, we guide you through every step with transparency.
              </p>
            </motion.div>

            <div className="space-y-16">
              {steps.map((step, idx) => {
                const IconComponent = iconMap[step.icon] || FaCheckCircle;
                const colorClass = colorMap[step.step_number] || 'from-navy to-green';
                
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: idx * 0.2 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center gap-12"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-6 mb-6">
                        <div className={`w-20 h-20 bg-gradient-to-br ${colorClass} rounded-full flex items-center justify-center text-white text-3xl font-bold`}>
                          {step.step_number}
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-navy mb-2">{step.title}</h3>
                          <div className={`w-16 h-1 bg-gradient-to-r ${colorClass} rounded-full`}></div>
                        </div>
                      </div>
                      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                        {step.description}
                      </p>
                      {step.detailed_content && (
                        <ul className="space-y-3">
                          {step.detailed_content.split(',').map((detail, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <IconComponent className="text-green text-xl mt-1 flex-shrink-0" />
                              <span className="text-gray-600">{detail.trim()}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className={`bg-gradient-to-br ${colorClass} rounded-2xl p-8 h-80 flex items-center justify-center shadow-lg overflow-hidden`}>
                        {step.image ? (
                          <img 
                            src={`http://127.0.0.1:8000${step.image}`} 
                            alt={step.title}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        ) : (
                          <IconComponent className="text-white text-8xl opacity-80" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="py-20 bg-gradient-to-r from-green to-navy text-white">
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
                Join hundreds of satisfied clients who have successfully navigated their document legalization journey.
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
                  href="/services"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-navy transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Our Services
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
