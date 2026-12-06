'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  working_hours: string;
}

export default function Contact() {
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    phone: '+234 123 456 7890',
    email: 'info@iqcorridor.com',
    address: '123 Legal Avenue, Abuja, Nigeria',
    working_hours: 'Mon-Fri: 9AM-6PM',
  });
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    service_interest: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us';
    
    const fetchContactInfo = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/company-info/contact');
        if (response.ok) {
          const data = await response.json();
          if (data.data) {
            setContactInfo(prev => ({
              ...prev,
              ...data.data,
            }));
          }
        }
      } catch (error) {
        console.error('Error fetching contact info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactInfo();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '', service_interest: '' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setSubmitting(false);
    }
  };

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
                Contact <span className="text-green">Us</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Get in touch with our expert team. We're here to answer your questions.
              </p>
            </motion.div>
          </Container>
        </section>

        <section className="py-20 bg-white">
          <Container>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-navy mb-6">Get in Touch</h2>
                {loading ? (
                  <div className="space-y-6 animate-pulse">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                        <div className="space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-20"></div>
                          <div className="h-4 bg-gray-200 rounded w-48"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaPhone className="text-green text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy mb-1">Phone</h3>
                        <p className="text-gray-600">{contactInfo.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaEnvelope className="text-green text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy mb-1">Email</h3>
                        <p className="text-gray-600">{contactInfo.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaMapMarkerAlt className="text-green text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy mb-1">Address</h3>
                        <p className="text-gray-600">{contactInfo.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaClock className="text-green text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy mb-1">Working Hours</h3>
                        <p className="text-gray-600">{contactInfo.working_hours}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-navy mb-6">Send us a Message</h2>
                {submitted ? (
                  <div className="bg-green/10 border border-green rounded-lg p-6 text-center">
                    <p className="text-green font-semibold">Thank you! Your message has been sent.</p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-navy underline hover:text-green"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="+234 xxx xxx xxxx"
                      />
                    </div>

                    <div>
                      <label htmlFor="service_interest" className="block text-sm font-medium text-gray-700 mb-2">
                        Service Interest (Optional)
                      </label>
                      <select
                        id="service_interest"
                        value={formData.service_interest}
                        onChange={(e) => setFormData({...formData, service_interest: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                      >
                        <option value="">Select a service...</option>
                        <option value="Document Legalization">Document Legalization</option>
                        <option value="Business Registration">Business Registration</option>
                        <option value="Trademark Registration">Trademark Registration</option>
                        <option value="Tax Services">Tax Services</option>
                        <option value="Legal Consulting">Legal Consulting</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="How can we help?"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent resize-none"
                        placeholder="Tell us about your document legalization needs..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-green text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-light transition-colors disabled:opacity-50"
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
