'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
  step_number: number;
}

const HowItWorks = () => {
  const [steps, setSteps] = useState<Step[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
          { id: 1, title: 'Submit Documents', description: 'Upload scans, select package, and pay online.', icon: '1', step_number: 1 },
          { id: 2, title: 'We Process', description: 'Notarization → MOFA → Embassy legalization.', icon: '2', step_number: 2 },
          { id: 3, title: 'Receive via Courier', description: 'Quality checked and shipped to your doorstep.', icon: '3', step_number: 3 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchSteps();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-green">
        <Container>
          <SectionTitle>How It Works</SectionTitle>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mt-10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-1 w-full animate-pulse">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/20"></div>
                  <div className="h-6 bg-white/20 rounded w-32"></div>
                </div>
                <div className="h-4 bg-white/20 rounded w-3/4 ml-14"></div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 bg-green">
      <Container>
        <SectionTitle>How It Works</SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mt-10"
        >
          {steps.map((item, idx) => (
            <div key={item.id} className="flex-1 w-full">
              <div className="flex items-center gap-4 mb-4">
                <span className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center font-bold">
                  {item.step_number}
                </span>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                {idx < steps.length - 1 && (
                  <HiArrowRight className="hidden md:block text-white/60 ml-4" />
                )}
              </div>
              <p className="text-white ml-14">{item.description}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default HowItWorks;
