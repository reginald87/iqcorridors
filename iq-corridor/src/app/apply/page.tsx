'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaFileAlt, FaUser, FaMapMarkerAlt, FaCalendarAlt, FaUpload } from 'react-icons/fa';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthContext';

interface Service {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  price?: number;
  currency?: string;
}

interface Country {
  id: number;
  name: string;
  flag?: string | null;
}

interface StateItem {
  id: number;
  name: string;
}

export default function Apply() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<StateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    serviceType: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    state: '',
    documentType: '',
    urgency: '',
    additionalNotes: '',
  });

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  useEffect(() => {
    document.title = 'Apply for Document Legalization';

    const fetchCountries = async () => {
      try {
        const resp = await fetch('http://127.0.0.1:8000/api/countries');
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.length > 0) setCountries(data);
        }
      } catch (err) {
        console.error('Error fetching countries', err);
      }
    };

    const fetchServices = async (countryId?: number | string) => {
      try {
        const q = countryId ? `?country_id=${countryId}` : '';
        const response = await fetch(`http://127.0.0.1:8000/api/services${q}`);
        if (response.ok) {
          const data = await response.json();
          setServices(data);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        // Fallback
        setServices([
          { id: 1, title: 'Embassy Legalization', slug: 'embassy', short_description: 'Official embassy stamp' },
          { id: 2, title: 'MOFA Authentication', slug: 'mofa', short_description: 'Ministry authentication' },
          { id: 3, title: 'Notary Services', slug: 'notary', short_description: 'Professional notarization' },
          { id: 4, title: 'Full Package', slug: 'full', short_description: 'Complete service chain' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
    fetchServices();
  }, []);

  useEffect(() => {
    const packageParam = searchParams.get('package');
    if (packageParam) {
      setFormData(prev => ({
        ...prev,
        serviceType: packageParam,
      }));
    }
  }, [searchParams]);

  // If serviceType was set using a slug (package query), map it to the corresponding service id
  useEffect(() => {
    if (!formData.serviceType || services.length === 0) return;
    // if it's numeric already, nothing to do
    if (!Number.isNaN(Number(formData.serviceType))) return;
    const match = services.find(s => s.slug === formData.serviceType || s.title === formData.serviceType);
    if (match) {
      setFormData(prev => ({ ...prev, serviceType: String(match.id) }));
    }
  }, [formData.serviceType, services]);

  // When country changes, fetch states and refresh services with country-specific prices
  useEffect(() => {
    const cid = formData.country;
    if (!cid) return;

    const fetchStates = async () => {
      try {
        const resp = await fetch(`http://127.0.0.1:8000/api/states/${cid}`);
        if (resp.ok) {
          const data = await resp.json();
          setStates(data);
        }
      } catch (err) {
        console.error('Error fetching states', err);
        setStates([]);
      }
    };

    const fetchServicesWithCountry = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/services?country_id=${cid}`);
        if (response.ok) {
          const data = await response.json();
          setServices(data);
        }
      } catch (err) {
        console.error('Error fetching country services', err);
      }
    };

    fetchStates();
    fetchServicesWithCountry();
  }, [formData.country]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'country') {
      try {
        window.localStorage.setItem('selected_country_id', value);
      } catch (e) {
        // ignore
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setUploadedFiles(Array.from(files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Application submitted:', formData, 'Files:', uploadedFiles);
    submitApplication();
  };

  const submitApplication = async () => {
    try {
      // Create application (backend will determine amount/currency based on service & country)
      const payload = {
        application_type: 'document_legalization',
        data: formData,
        service_id: formData.serviceType ? parseInt(formData.serviceType) : null,
        country_id: formData.country ? parseInt(formData.country) : null,
      };

      const headers: any = { 'Content-Type': 'application/json' };
      const token = (window as any).localStorage?.getItem('token');
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const resp = await fetch('http://127.0.0.1:8000/api/applications', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });

      if (!resp.ok) {
        console.error('Failed to create application', await resp.text());
        return;
      }

      const created = await resp.json();

      // Determine payment amount from selected service (services were fetched with price when country selected)
      const selectedService = services.find(s => String(s.id) === String(formData.serviceType));
      const priceValue = selectedService && (selectedService as any).price ? Number((selectedService as any).price) : null;
      const currency = selectedService && (selectedService as any).currency ? (selectedService as any).currency : 'NGN';

      if (priceValue === null || isNaN(priceValue)) {
        // No price available; redirect to dashboard
        router.push('/dashboard');
        return;
      }

      handlePayment(priceValue, currency, created.id);
    } catch (err) {
      console.error('Application submit error', err);
    }
  };

  const handlePayment = (amount: number, currency: string, applicationId?: number) => {
    // Mock payment flow: confirm with user then mark application as paid via API
    const proceed = window.confirm(`Proceed with mock payment of ${amount} ${currency}?`);
    if (!proceed) {
      console.log('Mock payment cancelled');
      return;
    }

    (async () => {
      try {
        if (!applicationId) {
          console.warn('No application id provided for payment confirmation');
          router.push('/dashboard');
          return;
        }
        const token = (window as any).localStorage?.getItem('token');
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const resp = await fetch(`http://127.0.0.1:8000/api/applications/${applicationId}`, {
          method: 'PUT',
          headers,
          body: JSON.stringify({ status: 'paid' }),
        });

        if (!resp.ok) {
          console.error('Failed to update application status', await resp.text());
          router.push('/dashboard');
          return;
        }

        console.log('Mock payment successful, application marked as paid');
        router.push('/dashboard');
      } catch (err) {
        console.error('Error during mock payment flow', err);
        router.push('/dashboard');
      }
    })();
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Breadcrumb />
        <main>
          <section className="pt-24 pb-16 bg-gradient-to-br from-navy via-navy-dark to-green text-white">
            <Container>
              <div className="text-center max-w-4xl mx-auto animate-pulse">
                <div className="h-16 bg-white/20 rounded mb-6"></div>
                <div className="h-8 bg-white/20 rounded w-3/4 mx-auto"></div>
              </div>
            </Container>
          </section>
          <section className="py-20 bg-white">
            <Container>
              <div className="max-w-4xl mx-auto animate-pulse">
                <div className="bg-gray-50 p-6 rounded-xl mb-8">
                  <div className="h-8 bg-gray-200 rounded mb-4 w-1/3"></div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="h-12 bg-gray-200 rounded"></div>
                    <div className="h-12 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            </Container>
          </section>
        </main>
        <Footer />
      </>
    );
  }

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
                Start Your <span className="text-green">Application</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Begin your document legalization journey. Fill out the form below and our team will guide you through the process.
              </p>
            </motion.div>
          </Container>
        </section>

        <section className="py-20 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                    <FaFileAlt className="text-green" />
                    Service Selection
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-2">
                        Service Type *
                      </label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        required
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service.id} value={String(service.id)}>
                            {service.title} {service.price ? ` - ${service.price} ${service.currency || ''}` : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-2">
                        Urgency Level
                      </label>
                      <select
                        id="urgency"
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                      >
                        <option value="">Select urgency</option>
                        <option value="standard">Standard (4-6 weeks)</option>
                        <option value="expedited">Expedited (2-3 weeks)</option>
                        <option value="rush">Rush (1-2 weeks)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                    <FaUser className="text-green" />
                    Personal Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="John"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="Doe"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="+234 123 456 7890"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                    <FaMapMarkerAlt className="text-green" />
                    Address Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="123 Main Street"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        placeholder="Lagos"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                        Country *
                      </label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        required
                      >
                        <option value="">Select country</option>
                        {countries.map((country) => (
                          <option key={country.id} value={String(country.id)}>
                            {country.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                        State/Province *
                      </label>
                      <select
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        required
                        disabled={!formData.country}
                      >
                        <option value="">Select state/province</option>
                        {states.map((state) => (
                          <option key={state.id} value={state.name}>
                            {state.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                    <FaCalendarAlt className="text-green" />
                    Document Information
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="documentType" className="block text-sm font-medium text-gray-700 mb-2">
                        Document Type *
                      </label>
                      <select
                        id="documentType"
                        name="documentType"
                        value={formData.documentType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                        required
                      >
                        <option value="">Select document type</option>
                        <option value="birth-certificate">Birth Certificate</option>
                        <option value="marriage-certificate">Marriage Certificate</option>
                        <option value="diploma">Educational Diploma</option>
                        <option value="transcript">Academic Transcript</option>
                        <option value="passport">Passport</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="additionalNotes" className="block text-sm font-medium text-gray-700 mb-2">
                        Additional Notes
                      </label>
                      <textarea
                        id="additionalNotes"
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent resize-none"
                        placeholder="Any special requirements or additional information..."
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                    <FaUpload className="text-green" />
                    Document Upload
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="documents" className="block text-sm font-medium text-gray-700 mb-2">
                        Upload Documents *
                      </label>
                      <input
                        type="file"
                        id="documents"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green file:text-white hover:file:bg-green-light"
                      />
                      <p className="text-sm text-gray-600 mt-2">
                        Accepted formats: PDF, JPG, JPEG, PNG. Maximum 10MB per file.
                      </p>
                    </div>
                    {uploadedFiles.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-navy mb-4">Uploaded Files</h3>
                        <div className="space-y-2">
                          {uploadedFiles.map((file, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                              <FaFileAlt className="text-green" />
                              <div>
                                <p className="font-medium text-navy">{file.name}</p>
                                <p className="text-sm text-gray-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green to-navy text-white py-4 rounded-lg font-semibold hover:from-green-light hover:to-navy-dark transition-all duration-300"
                >
                  Submit Application
                </button>
              </form>
              {/* Price preview */}
              {formData.serviceType && (
                (() => {
                  const sel = services.find(s => String(s.id) === String(formData.serviceType));
                  if (!sel) return null;
                  return (
                    <div className="mt-6 p-4 border rounded-lg bg-white">
                      <h3 className="text-lg font-semibold text-navy mb-2">Price Summary</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{sel.title}</div>
                          <div className="text-sm text-gray-600">{sel.short_description}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-navy">{sel.price ? `${sel.price} ${sel.currency || ''}` : 'Price on request'}</div>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}
            </motion.div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
