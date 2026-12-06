'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaShieldAlt } from 'react-icons/fa';

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'Privacy Policy';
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
                <FaShieldAlt className="text-green text-4xl mx-auto mb-4" />
                <h1 className="text-4xl font-bold text-navy mb-4">Privacy Policy</h1>
                <p className="text-gray-600 text-lg">Last updated: {new Date().toLocaleDateString()}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-8 text-gray-700"
              >
                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">1. Information We Collect</h2>
                  <p className="mb-4">
                    We collect information you provide directly to us, such as when you create an account, submit documents, or contact us for support.
                  </p>
                  <ul className="list-disc list-inside space-y-2 mb-4">
                    <li>Personal information (name, email, phone number)</li>
                    <li>Document information for legalization services</li>
                    <li>Payment information (processed securely by third parties)</li>
                    <li>Usage data and analytics</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">2. How We Use Your Information</h2>
                  <ul className="list-disc list-inside space-y-2 mb-4">
                    <li>To provide and maintain our services</li>
                    <li>To process your document legalization requests</li>
                    <li>To communicate with you about your applications</li>
                    <li>To improve our services and user experience</li>
                    <li>To comply with legal obligations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">3. Information Sharing</h2>
                  <p className="mb-4">
                    We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
                  </p>
                  <p className="mb-4">
                    We may share information with:
                  </p>
                  <ul className="list-disc list-inside space-y-2 mb-4">
                    <li>Government agencies for document legalization purposes</li>
                    <li>Service providers who assist in processing your requests</li>
                    <li>Legal authorities when required by law</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">4. Data Security</h2>
                  <p className="mb-4">
                    We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">5. Cookies and Tracking</h2>
                  <p className="mb-4">
                    We use cookies and similar technologies to enhance your experience, analyze usage, and provide personalized content.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">6. Your Rights</h2>
                  <ul className="list-disc list-inside space-y-2 mb-4">
                    <li>Access and update your personal information</li>
                    <li>Request deletion of your data</li>
                    <li>Opt out of marketing communications</li>
                    <li>Data portability</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">7. Contact Us</h2>
                  <p className="mb-4">
                    If you have questions about this Privacy Policy, please{' '}
                    <Link href="/contact" className="text-green hover:text-green-light font-semibold">
                      contact us
                    </Link>
                    .
                  </p>
                  <p className="mb-4">
                    For more details, see our{' '}
                    <Link href="/terms" className="text-green hover:text-green-light font-semibold">
                      Terms of Service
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
