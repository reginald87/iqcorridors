'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaCheckCircle, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

type ResetMethod = 'email' | 'sms';
type Step = 'method' | 'request' | 'verify' | 'reset' | 'success';

export default function ForgotPassword() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('method');
  const [method, setMethod] = useState<ResetMethod>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetToken, setResetToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Forgot Password';
  }, []);

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const payload = method === 'email' 
        ? { email, method: 'email' }
        : { phone_number: phone, method: 'sms' };

      const response = await fetch('http://127.0.0.1:8000/api/auth/password/reset-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reset_token) {
          setResetToken(data.reset_token);
        }
        setStep('verify');
      } else {
        setError('Failed to send reset code. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode.length !== 6) {
      setError('Please enter the 6-digit code');
      return;
    }
    setStep('reset');
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/password/reset-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: resetToken,
          code: verificationCode,
          new_password: newPassword,
        }),
      });

      if (response.ok) {
        setStep('success');
      } else {
        setError('Failed to reset password. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Breadcrumb />
      <main className="min-h-screen bg-gradient-to-br from-navy via-navy-dark to-green flex items-center justify-center py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <AnimatePresence mode="wait">
                {/* Step 1: Choose Method */}
                {step === 'method' && (
                  <motion.div
                    key="method"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="text-center"
                  >
                    <h1 className="text-3xl font-bold text-navy mb-2">Reset Password</h1>
                    <p className="text-gray-600 mb-8">Choose how you want to reset your password</p>

                    <div className="space-y-4">
                      <button
                        onClick={() => { setMethod('email'); setStep('request'); }}
                        className="w-full flex items-center p-4 border-2 border-gray-200 rounded-xl hover:border-green transition-colors"
                      >
                        <div className="w-12 h-12 bg-green/10 rounded-lg flex items-center justify-center mr-4">
                          <FaEnvelope className="text-green text-xl" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-semibold text-navy">Email</h3>
                          <p className="text-sm text-gray-500">Reset via email verification</p>
                        </div>
                      </button>

                      <button
                        onClick={() => { setMethod('sms'); setStep('request'); }}
                        className="w-full flex items-center p-4 border-2 border-gray-200 rounded-xl hover:border-green transition-colors"
                      >
                        <div className="w-12 h-12 bg-green/10 rounded-lg flex items-center justify-center mr-4">
                          <FaPhone className="text-green text-xl" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-semibold text-navy">SMS</h3>
                          <p className="text-sm text-gray-500">Reset via SMS code</p>
                        </div>
                      </button>
                    </div>

                    <div className="mt-8">
                      <Link href="/login" className="text-green hover:text-green-light font-semibold">
                        Back to Login
                      </Link>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Enter Email/Phone */}
                {step === 'request' && (
                  <motion.div
                    key="request"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold text-navy mb-2">
                        {method === 'email' ? 'Enter Your Email' : 'Enter Your Phone'}
                      </h1>
                      <p className="text-gray-600">
                        We'll send a verification code to your {method}
                      </p>
                    </div>

                    <form onSubmit={handleRequestReset} className="space-y-6">
                      {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                          {error}
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {method === 'email' ? 'Email Address' : 'Phone Number'}
                        </label>
                        <div className="relative">
                          <input
                            type={method === 'email' ? 'email' : 'tel'}
                            value={method === 'email' ? email : phone}
                            onChange={(e) => method === 'email' ? setEmail(e.target.value) : setPhone(e.target.value)}
                            className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                            placeholder={method === 'email' ? 'your@email.com' : '+234 123 456 7890'}
                            required
                          />
                          {method === 'email' ? (
                            <FaEnvelope className="absolute right-3 top-3.5 text-gray-400" />
                          ) : (
                            <FaPhone className="absolute right-3 top-3.5 text-gray-400" />
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-green to-navy text-white py-4 rounded-lg font-semibold hover:from-green-light hover:to-navy-dark transition-all duration-300 disabled:opacity-50"
                      >
                        {isLoading ? 'Sending...' : 'Send Code'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep('method')}
                        className="w-full text-gray-600 py-2 hover:text-navy transition-colors"
                      >
                        Choose different method
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* Step 3: Verify Code */}
                {step === 'verify' && (
                  <motion.div
                    key="verify"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold text-navy mb-2">Enter Verification Code</h1>
                      <p className="text-gray-600">
                        Enter the 6-digit code sent to your {method}
                      </p>
                    </div>

                    <form onSubmit={handleVerifyCode} className="space-y-6">
                      {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                          {error}
                        </div>
                      )}

                      <div>
                        <input
                          type="text"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent text-center text-2xl tracking-widest"
                          placeholder="000000"
                          maxLength={6}
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green to-navy text-white py-4 rounded-lg font-semibold hover:from-green-light hover:to-navy-dark transition-all duration-300"
                      >
                        Verify Code
                      </button>

                      <p className="text-center text-sm text-gray-600">
                        Didn't receive the code?{' '}
                        <button
                          type="button"
                          onClick={() => setStep('request')}
                          className="text-green hover:text-green-light font-semibold"
                        >
                          Resend
                        </button>
                      </p>
                    </form>
                  </motion.div>
                )}

                {/* Step 4: New Password */}
                {step === 'reset' && (
                  <motion.div
                    key="reset"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold text-navy mb-2">Create New Password</h1>
                      <p className="text-gray-600">Enter your new password</p>
                    </div>

                    <form onSubmit={handleResetPassword} className="space-y-6">
                      {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                          {error}
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                            placeholder="••••••••"
                            minLength={8}
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                          >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                          <FaLock className="absolute right-10 top-3.5 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                            placeholder="••••••••"
                            required
                          />
                          <FaLock className="absolute right-3 top-3.5 text-gray-400" />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-green to-navy text-white py-4 rounded-lg font-semibold hover:from-green-light hover:to-navy-dark transition-all duration-300 disabled:opacity-50"
                      >
                        {isLoading ? 'Resetting...' : 'Reset Password'}
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* Step 5: Success */}
                {step === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <FaCheckCircle className="text-green text-6xl mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-navy mb-4">Password Reset Successful!</h1>
                    <p className="text-gray-600 mb-6">
                      Your password has been reset successfully. You can now log in with your new password.
                    </p>
                    <button
                      onClick={() => router.push('/login')}
                      className="w-full bg-gradient-to-r from-green to-navy text-white py-4 rounded-lg font-semibold hover:from-green-light hover:to-navy-dark transition-all duration-300"
                    >
                      Go to Login
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
