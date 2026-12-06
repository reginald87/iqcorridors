'use client';

import React, { useEffect, useState } from 'react';

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
}

interface SiteSettings {
  facebook_url: string;
  twitter_url: string;
  instagram_url: string;
  linkedin_url: string;
  youtube_url: string;
}

const FacebookIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);

const TwitterIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
);

const InstagramIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.409-.06 3.809-.06zm0 1.838c-2.337 0-2.687.008-3.637.046-.858.039-1.324.178-1.636.293-.411.16-.704.352-1.014.661-.309.31-.501.603-.661 1.014-.115.312-.254.778-.293 1.636-.038.95-.046 1.3-.046 3.637s.008 2.687.046 3.637c.039.858.178 1.324.293 1.636.16.411.352.704.661 1.014.31.309.603.501 1.014.661.312.115.778.254 1.636.293.95.038 1.3.046 3.637.046s2.687-.008 3.637-.046c.858-.039 1.324-.178 1.636-.293.411-.16.704-.352 1.014-.661.309-.31.501-.603.661-1.014.115-.312.254-.778.293-1.636.038-.95.046-1.3.046-3.637s-.008-2.687-.046-3.637c-.039-.858-.178-1.324-.293-1.636-.16-.411-.352-.704-.661-1.014a2.777 2.777 0 00-1.014-.661c-.312-.115-.778-.254-1.636-.293-.95-.038-1.3-.046-3.637-.046zM12 7.837a4.163 4.163 0 100 8.326 4.163 4.163 0 000-8.326zm0 6.838a2.675 2.675 0 110-5.35 2.675 2.675 0 010 5.35zm4.83-6.946a1.036 1.036 0 11-2.072 0 1.036 1.036 0 012.072 0z"/></svg>
);

const LinkedInIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

const YouTubeIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
  { name: 'Twitter', href: 'https://twitter.com', Icon: TwitterIcon },
  { name: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com', Icon: LinkedInIcon },
  { name: 'YouTube', href: 'https://youtube.com', Icon: YouTubeIcon },
];

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export default function SocialLinks({ className = '', iconClassName = '' }: SocialLinksProps) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_URL}/site-settings`);
        if (response.ok) {
          const data = await response.json();
          setSettings(data);
        }
      } catch (error) {
        console.error('Failed to fetch site settings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Default URLs if not set in backend
  const defaultSettings: SiteSettings = {
    facebook_url: 'https://facebook.com',
    twitter_url: 'https://twitter.com',
    instagram_url: 'https://instagram.com',
    linkedin_url: 'https://linkedin.com',
    youtube_url: 'https://youtube.com',
  };

  const activeSettings = settings || defaultSettings;

  // Build social links array dynamically based on which URLs are set
  const links = [
    { name: 'Facebook', href: activeSettings.facebook_url, Icon: FacebookIcon },
    { name: 'Twitter', href: activeSettings.twitter_url, Icon: TwitterIcon },
    { name: 'Instagram', href: activeSettings.instagram_url, Icon: InstagramIcon },
    { name: 'LinkedIn', href: activeSettings.linkedin_url, Icon: LinkedInIcon },
    { name: 'YouTube', href: activeSettings.youtube_url, Icon: YouTubeIcon },
  ].filter(link => link.href && link.href.trim() !== '');

  if (loading) {
    return <div className={`flex space-x-4 ${className}`}>Loading...</div>;
  }

  if (links.length === 0) {
    return null;
  }

  return (
    <div className={`flex space-x-4 ${className}`}>
      {links.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`hover:text-green transition-colors ${iconClassName}`}
          aria-label={name}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
