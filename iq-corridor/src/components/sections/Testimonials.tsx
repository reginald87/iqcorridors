'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';

interface Testimonial {
  id: number;
  client_name: string;
  client_position: string;
  client_company: string;
  content: string;
  rating: number;
  is_featured: boolean;
}

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/testimonials');
        if (response.ok) {
          const data = await response.json();
          setTestimonials(data.slice(0, 3)); // Show first 3
        }
      } catch (error) {
        console.error('Error fetching testimonials:', error);
        // Fallback
        setTestimonials([
          { id: 1, client_name: 'Sarah Johnson', client_position: 'Student', client_company: 'Kenya', content: 'IQ Corridor made legalizing my documents for university abroad so easy. No more traveling to embassies!', rating: 5, is_featured: true },
          { id: 2, client_name: 'Ahmed Hassan', client_position: 'Business Owner', client_company: 'Tanzania', content: 'Professional service and excellent communication. Highly recommend for anyone needing document legalization.', rating: 5, is_featured: true },
          { id: 3, client_name: 'Grace Okafor', client_position: 'Consultant', client_company: 'Nigeria', content: 'Their process is seamless and secure. Got my embassy legalization done in record time.', rating: 5, is_featured: true },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <Container>
          <SectionTitle>What Our Clients Say</SectionTitle>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-navy/5 p-6 rounded-xl border border-navy animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-24 mb-4"></div>
                <div className="h-20 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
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
        <SectionTitle>What Our Clients Say</SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mt-10"
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-navy/5 p-6 rounded-xl border border-navy">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-navy">{testimonial.client_name}</p>
                <p className="text-sm text-gray-500">{testimonial.client_company}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default Testimonials;
