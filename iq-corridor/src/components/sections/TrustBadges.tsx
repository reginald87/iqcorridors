'use client';

import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';

const badges = [
  { text: 'CAC Registered', icon: '🏛️' },
  { text: 'FIRS Compliant', icon: '📋' },
  { text: 'NDPC Certified', icon: '🔒' },
  { text: '500+ Clients Served', icon: '👥' },
  { text: 'Secure Processing', icon: '🛡️' },
  { text: 'Fast Turnaround', icon: '⚡' },
];

const TrustBadges = () => {
  return (
    <section className="py-8 bg-white border-b">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="text-3xl mb-2">{badge.icon}</div>
              <p className="text-sm font-medium text-navy">{badge.text}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default TrustBadges;
