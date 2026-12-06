'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaFileContract } from 'react-icons/fa';

export default function TermsOfService() {
  useEffect(() => {
    document.title = 'Terms of Service';
  }, []);

  return (
    <>
      <Navbar />
      <Breadcrumb />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center mb-8"
              >
                <FaFileContract className="text-green text-4xl mx-auto mb-4" />
                <h1 className="text-4xl font-bold text-navy mb-4">Terms of Service</h1>
                <p className="text-gray-600 text-lg">Last updated: {new Date().toLocaleDateString()}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-8 text-gray-700"
              >
                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">1. Acceptance of Terms</h2>
                  <p className="mb-4">
                    By accessing and using IQ Corridor's services, you accept and agree to be bound by the terms and provision of this agreement.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">2. Services</h2>
                  <p className="mb-4">
                    IQ Corridor provides document legalization services for African immigrants and students. Our services include embassy legalization, document apostille, and related processing.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">3. User Responsibilities</h2>
                  <ul className="list-disc list-inside space-y-2 mb-4">
                    <li>Provide accurate and complete information</li>
                    <li>Submit authentic documents only</li>
                    <li>Maintain the confidentiality of your account</li>
                    <li>Comply with all applicable laws and regulations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">4. Payment Terms</h2>
                  <p className="mb-4">
                    All fees are due upon submission of application. Payment is required before processing begins. Refunds are provided only in cases of service failure on our part.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">5. Privacy Policy</h2>
                  <p className="mb-4">
                    Your privacy is important to us. Please review our{' '}
                    <Link href="/privacy" className="text-green hover:text-green-light font-semibold">
                      Privacy Policy
                    </Link>{' '}
                    for details on how we collect, use, and protect your information.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">6. Limitation of Liability</h2>
                  <p className="mb-4">
                    IQ Corridor shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">7. Contact Information</h2>
                  <p className="mb-4">
                    If you have any questions about these Terms of Service, please{' '}
                    <Link href="/contact" className="text-green hover:text-green-light font-semibold">
                      contact us
                    </Link>
                    .
                  </p>
                </section>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
