'use client';

import { motion } from 'framer-motion';
import { FaGlobe, FaPlane, FaClock } from 'react-icons/fa';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';

const problems = [
  { icon: FaGlobe, title: 'No embassy in your country?', desc: 'Many African nations lack diplomatic representation for popular destinations.' },
  { icon: FaPlane, title: 'Avoid travel costs', desc: 'No need to fly to Abuja or beyond just for paperwork.' },
  { icon: FaClock, title: 'Bureaucratic delays', desc: 'We navigate the red tape so you don\'t have to.' },
];

const Problem = () => {
  return (
    <section className="py-16 bg-navy">
      <Container>
        <SectionTitle>The Problem We Solve</SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
        >
          {problems.map((item, idx) => (
            <div key={idx} className="p-6 border border-green rounded-xl hover:shadow-lg transition bg-green/10">
              <item.icon className="text-green text-4xl mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-green-light">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default Problem;