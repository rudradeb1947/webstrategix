export interface SiteSettings {
  name: string; tagline: string; description: string; url: string;
  email: string; phone: string; location: string;
  socials: { label: string; url: string }[];
}
export const site: SiteSettings = {
  name: 'WebStrategix', tagline: 'Smart Strategy. Real Growth.',
  description: 'From Marketing & Branding to Web & Software Solutions, we build strategies that turn clicks into customers and businesses into brands.',
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://webstrategix.example',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '', phone: '', location: '', socials: [],
};
export const apiConfig = { baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '' };
export const navigation = [
  { href: '/about', label: 'About' }, { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Our Work' }, { href: '/process', label: 'Process' }, { href: '/insights', label: 'Insights' },
];
