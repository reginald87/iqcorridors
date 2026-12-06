'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Button from '@/components/ui/Button';
import MobileMenu from './MobileMenu';
import { useAuth } from '@/components/auth/AuthContext';
import SocialLinks from './SocialLinks';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="IQ Corridor Logo" className="h-20 w-auto" />
          </Link>

          {/* Desktop Menu (hidden on mobile) */}
          <div className="hidden md:flex space-x-8 items-center">
            {/* Add menu items - will be expanded later */}
            <Link href="/services" className="text-navy hover:text-green">Services</Link>
            <Link href="/blog" className="text-navy hover:text-green">News & Blog</Link>
            <Link href="/how-it-works" className="text-navy hover:text-green">How It Works</Link>
            <Link href="/pricing" className="text-navy hover:text-green">Pricing</Link>
            <Link href="/about" className="text-navy hover:text-green">About</Link>
            <Link href="/contact" className="text-navy hover:text-green">Contact</Link>
            {user ? (
              <>
                <Link href="/dashboard" className="text-navy hover:text-green">Dashboard</Link>
                <Link href="/profile" className="text-navy hover:text-green">Profile</Link>
                <button
                  onClick={handleLogout}
                  className="text-navy hover:text-green"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="text-navy hover:text-green">Login</Link>
            )}
            <Button href="/apply" variant="primary" size="sm">Start Application</Button>
            <div className="border-l border-gray-300 pl-4 ml-2">
              <SocialLinks iconClassName="text-navy hover:text-green" />
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-navy"
          >
            {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (slide-in) */}
      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} user={user} onLogout={handleLogout} />
    </nav>
  );
};

export default Navbar;