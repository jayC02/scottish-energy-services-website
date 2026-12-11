export const siteConfig = {
  name: 'Scottish Energy Services',
  phone: '0141 255 1360',
  email: 'info@scottishenergyservices.co.uk',
  address: '272 Bath St, Glasgow G2 4JR',
  serviceArea: 'Based in Scotland, delivering energy and compliance services for residential and non-domestic projects across Scotland and the north of England.',
  /**
   * Official profiles for the business (Google Business Profile, LinkedIn, Companies House…).
   * Emitted as schema.org sameAs on every page. Add only URLs SES has confirmed it owns.
   */
  sameAs: [] as string[],
  /** WhatsApp is on the mobile 07960 041069, not the office line (owner confirmed, Dec 2026). International format, digits only. */
  whatsapp: '447960041069'
};

/** Opens a WhatsApp chat with the office, with a short greeting ready to send. */
export const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Hi, I’d like to ask about an assessment.')}`;

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' }
];

// Headline service promise, used across service cards, service pages and FAQs.
export const turnaroundPromise = {
  hours: 48,
  headline: '48-hour turnaround',
  line: 'Reports within 48 hours of our site visit, on every service.'
};
