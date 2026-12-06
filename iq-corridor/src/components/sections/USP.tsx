'use client';

import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';

const usps = [
  { title: 'Nigeria as Diplomatic Hub', desc: 'Access to embassies not available in your country.' },
  { title: 'Bilingual Support', desc: 'English & French service.' },
  { title: 'Secure Compliance', desc: 'CAC, FIRS, NDPC registered.' },
  { title: 'Real-time Tracking', desc: 'Portal with status updates.' },
];

const USP = () => (
  <section className="py-16 bg-gray-50">
    <Container>
      <SectionTitle>Why IQ Corridor</SectionTitle>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10"
      >
        {usps.map((u, i) => (
          <div key={i} className="p-4 text-center bg-navy/5 border border-navy rounded-xl">
            <h4 className="font-semibold text-navy">{u.title}</h4>
            <p className="text-sm text-gray-500 mt-2">{u.desc}</p>
          </div>
        ))}
      </motion.div>
    </Container>
  </section>
);

export default USP;