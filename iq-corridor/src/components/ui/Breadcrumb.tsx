'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HomeIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const pathNames: Record<string, string> = {
  '': 'Home',
  'services': 'Services',
  'about': 'About Us',
  'how-it-works': 'How It Works',
  'pricing': 'Pricing',
  'contact': 'Contact',
  'login': 'Login',
};

export default function Breadcrumb() {
  const pathname = usePathname();
  console.log('Breadcrumb rendering for path:', pathname);

  // Remove leading slash and split by '/'
  const pathSegments = pathname.split('/').filter(Boolean);

  if (pathSegments.length === 0) {
    return null; // Don't show on home page
  }

  const breadcrumbs = [{ name: 'Home', href: '/' }];

  let currentPath = '';
  pathSegments.forEach((segment) => {
    currentPath += `/${segment}`;
    const name = pathNames[segment] || segment;
    breadcrumbs.push({ name, href: currentPath });
  });

  return (
    <nav aria-label="Breadcrumb" className="bg-gray-100 py-3">
      <div className="container mx-auto px-4">
        <ol className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <li key={crumb.href} className="flex items-center">
              {index > 0 && (
                <ChevronRightIcon className="h-4 w-4 text-gray-400 mx-2" />
              )}
              {index === breadcrumbs.length - 1 ? (
                <span className="text-navy font-medium" aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="text-gray-600 hover:text-navy transition-colors flex items-center"
                >
                  {index === 0 && <HomeIcon className="h-4 w-4 mr-1" />}
                  {crumb.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
