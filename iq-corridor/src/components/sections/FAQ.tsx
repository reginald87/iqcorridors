'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import { FaChevronDown } from 'react-icons/fa';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  order: number;
}

const FAQ = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/faqs');
        if (response.ok) {
          const data = await response.json();
          setFaqs(data.slice(0, 6)); // Show first 6 FAQs on homepage
        }
      } catch (error) {
        console.error('Error fetching FAQs:', error);
        // Fallback
        setFaqs([
          {
            id: 1,
            question: 'How long does document legalization take?',
            answer: 'Standard processing takes 4-6 weeks. Expedited service is available for 2-3 weeks, and rush processing for 1-2 weeks.',
            category: 'general',
            order: 1
          },
          {
            id: 2,
            question: 'What documents do I need to legalize?',
            answer: 'Common documents include birth certificates, marriage certificates, educational diplomas, transcripts, and passports. The specific requirements depend on your destination country and purpose.',
            category: 'general',
            order: 2
          },
          {
            id: 3,
            question: 'Is my personal information secure?',
            answer: 'Yes, we use industry-standard encryption and secure handling procedures. Your documents and personal information are protected throughout the entire process.',
            category: 'general',
            order: 3
          },
          {
            id: 4,
            question: 'Can I track my application status?',
            answer: 'Yes, you can track your application in real-time through our client dashboard. You will also receive email updates at each stage of the process.',
            category: 'general',
            order: 4
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <Container>
          <SectionTitle>Frequently Asked Questions</SectionTitle>
          <div className="max-w-3xl mx-auto space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  if (faqs.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gray-50">
      <Container>
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-navy pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaChevronDown className="text-green flex-shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <a
              href="/faq"
              className="inline-flex items-center gap-2 text-navy hover:text-green font-medium transition-colors"
            >
              View All FAQs
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default FAQ;
