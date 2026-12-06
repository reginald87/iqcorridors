'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaUser, FaFileAlt, FaClock, FaCheckCircle, FaExclamationTriangle, FaPhone, FaEnvelope, FaSpinner } from 'react-icons/fa';
import { useAuth } from '@/components/auth/AuthContext';
import { useRouter } from 'next/navigation';

interface Application {
  id: number;
  application_type: string;
  status: string;
  payment_status: string;
  amount: number;
  currency: string;
  submitted_at: string;
  updated_at: string;
  completed_at: string | null;
  notes: string;
  documents: Document[];
  data: any;
}

interface Document {
  id: number;
  document_type: string;
  file_url: string | null;
  verified: boolean;
  uploaded_at: string;
}

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Dashboard';
  }, []);

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  useEffect(() => {
    if (token) {
      fetchApplications();
    }
  }, [token]);

  const fetchApplications = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/my-applications', {
        credentials: 'include',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setApplications(data);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'text-yellow-600 bg-yellow-100';
      case 'submitted': return 'text-blue-600 bg-blue-100';
      case 'under_review': return 'text-blue-600 bg-blue-100';
      case 'approved': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft': return <FaClock className="text-yellow-600" />;
      case 'submitted': return <FaFileAlt className="text-blue-600" />;
      case 'under_review': return <FaFileAlt className="text-blue-600" />;
      case 'approved': return <FaCheckCircle className="text-green-600" />;
      case 'rejected': return <FaExclamationTriangle className="text-red-600" />;
      default: return <FaExclamationTriangle className="text-gray-600" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <FaSpinner className="animate-spin text-4xl text-green mx-auto mb-4" />
            <p className="text-lg text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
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
                Welcome Back, <span className="text-green">{user ? `${user.first_name} ${user.last_name}` : 'User'}</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Track your application progress and manage your document legalization journey.
              </p>
            </motion.div>
          </Container>
        </section>

        <section className="py-20 bg-white">
          <Container>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Application Status */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg"
                >
                  <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                    <FaFileAlt className="text-green" />
                    Application Status
                  </h2>

                  {applications.length === 0 ? (
                    <p className="text-gray-600">No applications found. <Link href="/apply" className="text-green hover:underline">Create your first application</Link></p>
                  ) : (
                    applications.map((app: Application) => (
                      <div key={app.id} className="space-y-4 mb-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-navy">{app.application_type}</h3>
                            <p className="text-sm text-gray-600">Application ID: {app.id}</p>
                          </div>
                          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                            {getStatusIcon(app.status)}
                            {app.status.replace('_', ' ').toUpperCase()}
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Submitted</p>
                            <p className="font-medium">{formatDate(app.submitted_at)}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Last Updated</p>
                            <p className="font-medium">{formatDate(app.updated_at)}</p>
                          </div>
                        </div>

                        {app.status === 'draft' && (
                          <div className="mt-4">
                            <Link href={`/apply?app=${app.id}`}>
                              <Button size="sm">Continue Application</Button>
                            </Link>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                {/* Profile Info */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-navy to-green text-white rounded-xl p-6"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaUser className="text-2xl" />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{user ? `${user.first_name} ${user.last_name}` : 'User'}</h3>
                    <p className="text-white/80 text-sm">{user?.email || 'user@example.com'}</p>
                  </div>
                  <div className="mt-6 space-y-3">
                    <Link
                      href="/profile"
                      className="block w-full bg-white text-navy py-2 px-4 rounded-lg text-center font-medium hover:bg-gray-100 transition"
                    >
                      Edit Profile
                    </Link>
                    <Link
                      href="/support"
                      className="block w-full border border-white text-white py-2 px-4 rounded-lg text-center font-medium hover:bg-white hover:text-navy transition"
                    >
                      Get Support
                    </Link>
                  </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-lg font-bold text-navy mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <Link
                      href="/apply"
                      className="block w-full bg-green text-white py-3 px-4 rounded-lg text-center font-medium hover:bg-green-light transition"
                    >
                      New Application
                    </Link>
                    <Link
                      href="/documents"
                      className="block w-full border border-navy text-navy py-3 px-4 rounded-lg text-center font-medium hover:bg-navy hover:text-white transition"
                    >
                      Upload Documents
                    </Link>
                    <Link
                      href="/contact"
                      className="block w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg text-center font-medium hover:bg-gray-50 transition"
                    >
                      Contact Support
                    </Link>
                  </div>
                </motion.div>

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold text-navy mb-4">Need Help?</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-green" />
                      <span>+234 123 456 7890</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-green" />
                      <span>support@iqcorridor.com</span>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="block w-full bg-navy text-white py-2 px-4 rounded-lg text-center font-medium hover:bg-navy-dark transition mt-4"
                  >
                    Contact Us
                  </Link>
                </motion.div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
