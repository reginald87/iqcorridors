'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

const CTABanner = () => (
  <section className="py-16 bg-green text-white">
    <Container className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-4">Ready to legalize your documents?</h2>
        <p className="mb-8">Start your application today and let us handle the rest.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/apply" variant="secondary" size="lg">Start Application</Button>
          <Button href="/contact" variant="outline-white" size="lg">Request Consultation</Button>
        </div>
      </motion.div>
    </Container>
  </section>
);

export default CTABanner;