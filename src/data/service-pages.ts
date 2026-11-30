import { services } from './services';
import content from './service-content.json';
import { productionSite } from './seo-routing.mjs';
import { getServicePrice, quoteLink } from './pricing';
export type ServiceSlug = keyof typeof content;

// What each service is, in the words a search engine or assistant would match.
const serviceTypes: Record<ServiceSlug, string> = {
  'section-63-assessments': 'Section 63 assessment and Action Plan',
  'commercial-epcs': 'Non-domestic Energy Performance Certificate (EPC) assessment',
  'sbem-calculations': 'SBEM energy calculation',
  saps: 'SAP energy calculation',
  'dynamic-simulation-modelling-dsm': 'Dynamic simulation modelling',
  'overheating-assessments-tm59': 'TM59 overheating assessment',
  decs: 'Display Energy Certificate (DEC) assessment',
  fras: 'Fire risk assessment',
  'domestic-epcs-and-legionellas': 'Domestic EPC and Legionella risk assessment'
};

// Only commercial EPC pages say the service runs into the north of England; the
// others describe Scottish rules (Section 63, building warrants), so they stay Scotland.
const area = (name: string) => ({ '@type': 'AdministrativeArea', name });
const areasServed: Partial<Record<ServiceSlug, string[]>> = {
  'commercial-epcs': ['Scotland', 'North West England', 'North East England', 'Yorkshire and the Humber']
};

export function getServicePage(slug: ServiceSlug) {
  const original = services.find(service => service.slug === slug)!;
  const detail = content[slug];
  const service = { ...original, title: slug === 'saps' ? 'SAP calculations' : original.title, intro: detail.intro, highlights: detail.highlights };
  if (slug === 'decs') {
    service.forWho = ['Owners using the Section 63 operational-rating route', 'Property and facilities managers coordinating energy data', 'Estates teams reviewing operational performance'];
    service.whatIncluded = ['Operational energy data review', 'DEC assessment and certificate scope', 'Reporting and improvement advice as agreed'];
  }
  if (slug === 'domestic-epcs-and-legionellas') service.whatIncluded = ['Domestic EPC assessment and lodgement', 'Legionella risk review', 'Risk-control and review advice'];
  const url = `${productionSite}/services/${slug}`;
  const price = getServicePrice(slug);
  const regions = areasServed[slug] ?? ['Scotland'];

  const serviceNode = { '@type': 'Service', '@id': `${url}#service`, url, name: detail.title,
    description: detail.description, serviceType: serviceTypes[slug],
    provider: { '@id': `${productionSite}/#organisation` },
    areaServed: regions.length === 1 ? area(regions[0]) : regions.map(area),
    // Owner-supplied starting fee from data/pricing.ts, the same figure shown on the page.
    ...(price ? { offers: { '@type': 'Offer', url: new URL(quoteLink(slug), productionSite).href, priceCurrency: 'GBP',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: price.amount, priceCurrency: 'GBP', valueAddedTaxIncluded: false },
      description: 'Starting fee for a standard assessment, excluding VAT. The full fee is confirmed before work begins.' } } : {}),
    mainEntityOfPage: { '@id': `${url}#webpage` } };

  // The questions shown in "Your questions, answered." on the page, word for word.
  const questions = [
    ...detail.sections.filter(section => section.heading.trim().endsWith('?'))
      .map(section => ({ q: section.heading, a: section.paragraphs.join(' ') })),
    { q: 'What information should I send?', a: `${detail.inputs.join('. ')}.` }
  ];
  const faqNode = { '@type': 'FAQPage', '@id': `${url}#faq`, isPartOf: { '@id': `${url}#webpage` },
    mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

  return { service, detail, schema: [serviceNode, faqNode] };
}
