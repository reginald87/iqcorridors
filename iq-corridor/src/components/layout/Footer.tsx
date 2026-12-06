import Link from 'next/link';
import Container from '@/components/ui/Container';
import SocialLinks from './SocialLinks';

const Footer = () => {
  return (
    <footer className="bg-navy text-white py-12">
      <Container>
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="bg-white p-2 rounded mb-4 inline-block">
              <img src="/logo.png" alt="IQ Corridor Logo" className="h-10 w-auto" />
            </div>
            <h3 className="text-xl font-bold mb-4">IQ Corridor</h3>
            <p className="text-gray-300">
              Bridging Africa to the world through secure document legalization services.
            </p>
            <SocialLinks className="mt-4" iconClassName="text-gray-300" />
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services" className="hover:text-green">Embassy Legalization</Link></li>
              <li><Link href="/services" className="hover:text-green">Ministry Authentication</Link></li>
              <li><Link href="/services" className="hover:text-green">Notary Services</Link></li>
              <li><Link href="/services" className="hover:text-green">Translation</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/about" className="hover:text-green">About Us</Link></li>
              <li><Link href="/how-it-works" className="hover:text-green">How It Works</Link></li>
              <li><Link href="/pricing" className="hover:text-green">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-green">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/help" className="hover:text-green">Help Center</Link></li>
              <li><Link href="/privacy" className="hover:text-green">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-green">Terms of Service</Link></li>
              <li><Link href="/login" className="hover:text-green">Client Portal</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 IQ Corridor. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;