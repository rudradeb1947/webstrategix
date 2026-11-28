import type { Project, ProjectCategory } from './types';

const allCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Projects' }, { id: 'software', label: 'Software Solutions' }, { id: 'web-development', label: 'Web Development' }, { id: 'seo', label: 'SEO' }, { id: 'branding', label: 'Branding' }, { id: 'digital-marketing', label: 'Digital Marketing' }, { id: 'creative', label: 'Creative Campaigns' },
];

export const projects: Project[] = [
  {
    id: 'p1', slug: 'trainifyhub', title: 'TrainifyHub', client: 'TrainifyHub', featured: true, sample: false,
    sector: 'EdTech — Learning Management System',
    tagline: 'One platform for individual course sales and company-wide compliance training.',
    category: ['software', 'web-development', 'seo'],
    summary: 'One platform for individual course sales and company-wide compliance training.',
    description: 'TrainifyHub runs both sides of professional training from a single system: learners browse, buy and complete accredited courses, while organisations manage employees, license seats and track certification from a central admin console.',
    accent: '#22a55b',
    coverImage: '/images/projects/trainifyhub.webp', heroImage: '/images/projects/trainifyhub.webp',
    highlights: [
      'Video and document lessons, quizzes, mock tests and auto-issued certificates',
      'Organisation, manager, employee, instructor and super-admin roles with seat-based course licensing',
      'Stripe checkout with coupons, VAT handling, orders and invoicing',
      'Server-side rendering and dynamic sitemaps built for course-page SEO at scale',
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Vike SSR', 'Tailwind CSS', 'TanStack Query', 'Zustand'] },
      { group: 'Backend', items: ['Django', 'Django REST Framework'] },
      { group: 'Data & infra', items: ['PostgreSQL', 'Redis', 'Celery', 'AWS S3'] },
      { group: 'Payments', items: ['Stripe'] },
    ],
    services: ['Product engineering', 'Full-stack development', 'Technical SEO'],
    technologies: ['React', 'Vike SSR', 'Django', 'PostgreSQL', 'Stripe'],
    challenge: 'Professional training has two very different customers. Individual learners want to find a course, pay and start learning in minutes. Organisations need to enrol whole teams, control who has access to what, and prove compliance when an auditor asks. Most platforms serve one of them well and bolt on the other.',
    strategy: 'Build one system with two front doors. A single course catalogue, checkout and learning engine sits underneath, while a role model of organisation, manager, employee, instructor and super-admin decides what each person sees. Course pages are server-rendered from day one, because organic search is how most learners arrive.',
    solution: 'A full learning management system: video and document lessons, quizzes, mock tests and certificates issued automatically on completion. Organisations buy seat-based licences and assign them from an admin console. Stripe checkout handles coupons, VAT, orders and invoices. Vike SSR and dynamic sitemaps keep hundreds of course pages indexable, and Celery workers handle background jobs such as certificate generation.',
    results: 'TrainifyHub sells accredited courses to individuals and runs compliance training for organisations from one codebase, one catalogue and one admin team.',
    gallery: [{ id: 't1', src: '/images/projects/trainifyhub.webp', alt: 'TrainifyHub homepage with course search, accreditation partners and the hero message “Empowering Minds, Transforming Lives.”', type: 'image', layout: 'full', caption: 'The public storefront: search-first course discovery, accreditation partners and a live seasonal offer.' }],
  },
  {
    id: 'p2', slug: 'spindine', title: 'SpinDine', client: 'SpinDine', featured: true, sample: false,
    sector: 'RestaurantTech — Customer Engagement',
    tagline: 'Turns first-time diners into repeat customers, without a third-party app.',
    category: ['software', 'digital-marketing'],
    summary: 'Turns first-time diners into repeat customers, without a third-party app.',
    description: 'SpinDine gives restaurants a direct line to their own customers: a QR-triggered spin-to-win reward loop, a self-growing customer database, and WhatsApp campaigns to bring people back — with an owner dashboard tracking every visit and redemption.',
    accent: '#3b82f6',
    coverImage: '/images/projects/spindine.webp', heroImage: '/images/projects/spindine.webp',
    highlights: [
      'QR-based spin-and-reward loop with configurable cooldowns and redemption tracking',
      'Customer database with Excel/CSV import and automatic phone-number linking',
      'WhatsApp Business Cloud API campaigns with per-message delivery tracking',
      'Restaurant-level data isolation with role-based staff permissions',
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript'] },
      { group: 'Backend', items: ['Django', 'Django REST Framework'] },
      { group: 'Data', items: ['PostgreSQL'] },
      { group: 'Integrations', items: ['WhatsApp Cloud API', 'OpenPyXL'] },
    ],
    services: ['Product strategy', 'SaaS development', 'Messaging integration'],
    technologies: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'WhatsApp Cloud API'],
    challenge: 'Restaurants serve hundreds of guests but rarely know who they are. Delivery and loyalty apps own that relationship and charge for it. Owners needed a way to capture their own diners, give them a reason to return and reach them again, without asking anyone to download an app.',
    strategy: 'Make the first interaction fun and immediate: scan a QR code at the table, spin, and win. Each spin quietly builds the restaurant’s own customer list. The owner can then bring people back through the channel they already use every day — WhatsApp.',
    solution: 'A multi-restaurant SaaS with a QR-triggered spin-to-win flow, configurable prizes, weights and cooldowns, and staff-side code validation for redemptions. Owners import existing customers from Excel or CSV and phone numbers are linked automatically. Campaigns go out through the WhatsApp Business Cloud API with per-message delivery tracking, and every restaurant’s data stays isolated behind role-based staff permissions.',
    results: 'Restaurants own their customer relationships end to end: from the first scan at the table to the WhatsApp message that brings a guest back, with every spin, visit and redemption visible on the owner dashboard.',
    gallery: [{ id: 's1', src: '/images/projects/spindine.webp', alt: 'SpinDine owner dashboard showing customers, total spins, redemptions, campaigns, redemption rate and quick actions', type: 'image', layout: 'full', caption: 'The owner dashboard: customers, spins, redemptions and campaigns at a glance.' }],
  },
  {
    id: 'p3', slug: 'sudhra', title: 'Sudhra', client: 'Sudhra Facility Care', featured: true, sample: false,
    sector: 'Facility Services — Brand Website',
    tagline: 'A calm, trustworthy home online for a cleaning and housekeeping company.',
    category: ['web-development', 'seo'],
    summary: 'A calm, trustworthy home online for a cleaning and housekeeping company.',
    description: 'Sudhra Facility Care provides professional cleaning and housekeeping for homes, businesses and institutions in Burdwan, West Bengal. We designed and built a website that feels as clean as the service itself and makes booking a cleaning effortless.',
    domain: 'sudhra.com', accent: '#2a9db5', websiteUrl: 'https://sudhra.com',
    coverImage: '/images/projects/sudhra.webp', heroImage: '/images/projects/sudhra.webp',
    highlights: [
      'Editorial hero and calm visual language that signal care and trust',
      'Two clear conversion paths: book a cleaning, or request a custom quote',
      'Dedicated pages for services, service areas, blog and contact',
      'Click-to-call numbers and a floating WhatsApp chat for instant enquiries',
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'Vite'] },
      { group: 'Experience', items: ['Responsive design', 'Local SEO', 'WhatsApp chat'] },
    ],
    services: ['Web design', 'Frontend development', 'Local SEO'],
    technologies: ['React', 'Vite', 'Responsive design', 'Local SEO'],
    challenge: 'Inviting someone into your home or workplace takes trust. A local cleaning company has a few seconds to show it is professional, reliable and easy to reach, and most competitors still rely on word of mouth and a phone number.',
    strategy: 'Let the design do what the service promises: clean space, clear communication. A restrained navy-and-teal palette, generous white space and confident typography carry the brand, while every page points to one of two simple next steps.',
    solution: 'A fast React and Vite website with an editorial homepage, service and service-area pages for local search, a blog, and a contact flow. Visitors can book a cleaning, request a custom quote, call either number directly or start a WhatsApp conversation from any page.',
    results: 'Sudhra is live at sudhra.com, giving the business a professional, search-friendly presence and direct booking and enquiry channels across Burdwan.',
    gallery: [{ id: 'd1', src: '/images/projects/sudhra.webp', alt: 'Sudhra homepage with the headline “A cleaner space. A better everyday.” beside a bright, tidy living room', type: 'image', layout: 'full', caption: 'Homepage: an editorial headline, two clear calls to action and a WhatsApp shortcut.' }],
  },
];

/** Only show filters that actually contain work. */
export const categories = allCategories.filter(c => c.id === 'all' || projects.some(p => p.category.includes(c.id as ProjectCategory)));
