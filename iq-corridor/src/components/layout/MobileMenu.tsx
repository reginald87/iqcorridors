'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { User } from '@/components/auth/AuthContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogout: () => void;
}

const MobileMenu = ({ isOpen, onClose, user, onLogout }: MobileMenuProps) => {
  return (
    <div
      className={`md:hidden fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      onClick={onClose}
    >
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-end mb-6">
            <button onClick={onClose} className="text-navy">
              ✕
            </button>
          </div>
          <nav className="space-y-4">
            <Link href="/services" className="text-navy hover:text-green py-2 block" onClick={onClose}>
              Services
            </Link>
            <Link href="/blog" className="text-navy hover:text-green py-2 block" onClick={onClose}>
              News & Blog
            </Link>
            <Link href="/how-it-works" className="text-navy hover:text-green py-2 block" onClick={onClose}>
              How It Works
            </Link>
            <Link href="/pricing" className="text-navy hover:text-green py-2 block" onClick={onClose}>
              Pricing
            </Link>
            <Link href="/about" className="text-navy hover:text-green py-2 block" onClick={onClose}>
              About
            </Link>
            <Link href="/contact" className="block text-navy hover:text-green" onClick={onClose}>
              Contact
            </Link>
            {user ? (
              <>
                <Link href="/dashboard" className="block text-navy hover:text-green" onClick={onClose}>
                  Dashboard
                </Link>
                <Link href="/profile" className="block text-navy hover:text-green" onClick={onClose}>
                  Profile
                </Link>
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="block text-navy hover:text-green text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="block text-navy hover:text-green" onClick={onClose}>
                Login
              </Link>
            )}
            <div className="pt-4">
              <Button href="/apply" variant="primary" className="w-full" onClick={onClose}>
                Start Application
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
