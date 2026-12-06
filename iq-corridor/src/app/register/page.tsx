'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserPlus, FaLock, FaEye, FaEyeSlash, FaPhone, FaEnvelope, FaCheck } from 'react-icons/fa';
import { useAuth } from '@/components/auth/AuthContext';

const GoogleIcon = () => (
  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
    <path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const AppleIcon = () => (
  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
    <path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

export default function Register() {
  const { register, isLoading } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: registration, 2: verification
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [socialLoading, setSocialLoading] = useState<string | null>(null);
  const [codeSent, setCodeSent] = useState(false);

  useEffect(() => {
    document.title = 'Register Account';
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.agreeToTerms) {
      setError('Please agree to the terms and conditions');
      return;
    }

    // Register user
    const success = await register(formData);
    if (success) {
      // Send verification code
      await sendVerificationCode();
      setStep(2);
    } else {
      setError('Registration failed. Please try again.');
    }
  };

  const sendVerificationCode = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/email/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email }),
      });
      
      if (response.ok) {
        setCodeSent(true);
      }
    } catch (err) {
      console.error('Failed to send verification code:', err);
    }
  };

  const verifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/email/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, code: verificationCode }),
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        setError('Invalid verification code');
      }
    } catch (err) {
      setError('Verification failed. Please try again.');
    }
  };

  const handleSocialRegister = async (provider: string) => {
    setSocialLoading(provider);
    setError('');
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/social/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider,
          token: `mock_${provider}_token_${Date.now()}`,
        }),
      });
      
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('refresh_token', data.refresh);
        router.push('/dashboard');
      } else {
        setError(`${provider} registration failed. Please try again.`);
      }
    } catch (err) {
      setError(`${provider} registration failed. Please try again.`);
    } finally {
      setSocialLoading(null);
    }
  };

  return (
    <>
      <Navbar />
      <Breadcrumb />
      <main>
        <section className="min-h-screen bg-gradient-to-br from-navy via-navy-dark to-green flex items-center justify-center py-24">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-md mx-auto"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-center mb-8"
                >
                  <div className="bg-white p-4 rounded-full mx-auto mb-4 inline-block">
                    <img src="/logo.png" alt="IQ Corridor Logo" className="h-25 w-auto" />
                  </div>
                  <h1 className="text-3xl font-bold text-navy mb-2">
                    {step === 1 ? 'Create Account' : 'Verify Email'}
                  </h1>
                  <p className="text-gray-600">
                    {step === 1 
                      ? 'Join us to start your document legalization journey' 
                      : `Enter the 6-digit code sent to ${formData.email}`}
                  </p>
                </motion.div>

                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Social Login Buttons */}
                      <div className="space-y-3 mb-6">
                        <button
                          type="button"
                          disabled={socialLoading !== null}
                          onClick={() => handleSocialRegister('google')}
                          className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors disabled:opacity-50 flex items-center justify-center"
                        >
                          {socialLoading === 'google' ? <span className="animate-spin mr-2">⚪</span> : <GoogleIcon />}
                          Sign up with Google
                        </button>

                        <button
                          type="button"
                          disabled={socialLoading !== null}
                          onClick={() => handleSocialRegister('facebook')}
                          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                        >
                          {socialLoading === 'facebook' ? <span className="animate-spin mr-2">⚪</span> : <FacebookIcon />}
                          Sign up with Facebook
                        </button>

                        <button
                          type="button"
                          disabled={socialLoading !== null}
                          onClick={() => handleSocialRegister('apple')}
                          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center"
                        >
                          {socialLoading === 'apple' ? <span className="animate-spin mr-2">⚪</span> : <AppleIcon />}
                          Sign up with Apple
                        </button>
                      </div>

                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                          <span className="px-2 bg-white text-gray-500">Or register with email</span>
                        </div>
                      </div>

                      {/* Registration Form */}
                      <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {error}
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                            <input
                              type="text"
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                              placeholder="John"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                            <input
                              type="text"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                              placeholder="Doe"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                          <div className="relative">
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                              placeholder="your@email.com"
                              required
                            />
                            <FaEnvelope className="absolute right-3 top-3.5 text-gray-400" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                          <div className="relative">
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                              placeholder="+234 123 456 7890"
                            />
                            <FaPhone className="absolute right-3 top-3.5 text-gray-400" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              name="password"
                              value={formData.password}
                              onChange={handleChange}
                              className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                              placeholder="••••••••"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                            >
                              {showPassword ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
                            </button>
                            <FaLock className="absolute right-10 top-3.5 text-gray-400 text-sm" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                          <div className="relative">
                            <input
                              type={showConfirmPassword ? 'text' : 'password'}
                              name="confirmPassword"
                              value={formData.confirmPassword}
                              onChange={handleChange}
                              className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                              placeholder="••••••••"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                            >
                              {showConfirmPassword ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
                            </button>
                            <FaLock className="absolute right-10 top-3.5 text-gray-400 text-sm" />
                          </div>
                        </div>

                        <div className="flex items-start">
                          <input
                            type="checkbox"
                            name="agreeToTerms"
                            checked={formData.agreeToTerms}
                            onChange={handleChange}
                            className="mt-1 rounded border-gray-300 text-green focus:ring-green"
                            required
                          />
                          <label className="ml-2 text-sm text-gray-600">
                            I agree to the{' '}
                            <Link href="/terms" className="text-green hover:text-green-light">Terms of Service</Link>
                            {' '}and{' '}
                            <Link href="/privacy" className="text-green hover:text-green-light">Privacy Policy</Link>
                          </label>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full bg-gradient-to-r from-green to-navy text-white py-4 rounded-lg font-semibold hover:from-green-light hover:to-navy-dark transition-all duration-300 disabled:opacity-50"
                        >
                          {isLoading ? 'Creating Account...' : 'Create Account'}
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Verification Form */}
                      <form onSubmit={verifyCode} className="space-y-6">
                        {error && (
                          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {error}
                          </div>
                        )}

                        {codeSent && (
                          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
                            <FaCheck />
                            Verification code sent to your email!
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
                          <input
                            type="text"
                            value={verificationCode}
                            onChange={(e) => setVerificationCode(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent text-center text-2xl tracking-widest"
                            placeholder="000000"
                            maxLength={6}
                            required
                          />
                          <p className="text-sm text-gray-500 mt-2 text-center">
                            Didn't receive the code?{' '}
                            <button
                              type="button"
                              onClick={sendVerificationCode}
                              className="text-green hover:text-green-light font-medium"
                            >
                              Resend
                            </button>
                          </p>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-green to-navy text-white py-4 rounded-lg font-semibold hover:from-green-light hover:to-navy-dark transition-all duration-300"
                        >
                          Verify & Continue
                        </button>

                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="w-full text-gray-600 py-2 hover:text-navy transition-colors"
                        >
                          Back to registration
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                {step === 1 && (
                  <div className="text-center mt-8">
                    <p className="text-gray-600">
                      Already have an account?{' '}
                      <Link href="/login" className="text-green hover:text-green-light font-semibold">
                        Sign in
                      </Link>
                    </p>
                  </div>
                )}
              </div>

              <div className="text-center mt-8">
                <p className="text-white/80 text-sm">
                  Secure registration with industry-standard encryption
                </p>
              </div>
            </motion.div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
