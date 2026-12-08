import { workbookProjects } from './project-workbook';
import { moreCaseStudies } from './project-cases-more';
import { projectImages } from './project-images';

export const projectServices = {
  'commercial-epcs': { label: 'Commercial EPCs', href: '/services/commercial-epcs' },
  saps: { label: 'SAP calculations', href: '/services/saps' },
  'sbem-calculations': { label: 'SBEM calculations', href: '/services/sbem-calculations' },
  'section-63-assessments': { label: 'Section 63', href: '/services/section-63-assessments' },
  decs: { label: 'Display Energy Certificates', href: '/services/decs' },
  'residential-epcs': { label: 'Residential EPCs', href: '/services/domestic-epcs-and-legionellas' },
  'overheating-assessments-tm59': { label: 'TM59 overheating', href: '/services/overheating-assessments-tm59' },
  'dynamic-simulation-modelling-dsm': { label: 'Dynamic simulation modelling', href: '/services/dynamic-simulation-modelling-dsm' }
} as const;

export type ProjectService = keyof typeof projectServices;
export type CaseStudy = {
  slug: string;
  label: string;
  sector: string;
  location: string;
  summary: string;
  services: ProjectService[];
  scope: string[];
  sites?: string[];
  logo?: string;
  /** A short write-up of the building and the work, shown under "About the project". */
  about?: string;
  /** Year, or first and last year, of the work. */
  years?: number | [number, number];
  /** Number of assessments, when more than one. */
  count?: number;
};

// Public project facts only. The supporting workbook rows and owner confirmations
// are recorded in docs/PROJECT-CONTENT.md, not sent to the browser.
const catalogue: CaseStudy[] = [
  {
    slug: 'glasgow-airport', label: 'Glasgow Airport', sector: 'Aviation', location: 'Glasgow',
    summary: 'Commercial EPC assessments for airport buildings.', services: ['commercial-epcs'],
    scope: ['Commercial energy assessments and EPC certification for buildings within the airport estate.']
  },
  {
    slug: 'university-of-edinburgh', label: 'University of Edinburgh', sector: 'Education', location: 'Edinburgh',
    summary: 'EPC assessments for university buildings and accommodation.', services: ['commercial-epcs', 'residential-epcs'],
    scope: ['Commercial EPC work for university buildings.', 'Residential EPC assessments for university accommodation.']
  },
  {
    slug: 'st-james-quarter', label: 'St James Quarter', sector: 'Retail', location: 'Edinburgh',
    summary: 'EPC assessments for retail units at St James Quarter.', services: ['commercial-epcs'],
    scope: ['Commercial EPC assessments for retail premises.', 'As built EPC work for a retail fit out.']
  },
  {
    slug: 'sec-armadillo', label: 'SEC Armadillo', sector: 'Venues', location: 'Glasgow',
    summary: 'Commercial EPC assessment for the SEC Armadillo.', services: ['commercial-epcs'],
    scope: ['Commercial energy assessment and EPC certification for the events venue.']
  },
  {
    slug: 'kelvingrove-art-gallery', label: 'Kelvingrove Art Gallery', sector: 'Arts and culture', location: 'Glasgow',
    summary: 'Commercial EPC work at Kelvingrove Art Gallery and Museum.', services: ['commercial-epcs'],
    scope: ['Commercial EPC assessment for the gallery and museum building.']
  },
  {
    slug: 'glasgow-life', label: 'Glasgow Life', sector: 'Public buildings', location: 'Glasgow',
    summary: 'EPC assessments across museums, cultural venues and leisure facilities.', services: ['commercial-epcs'],
    scope: ['Commercial EPC work across Glasgow Life buildings.', 'Assessment instructions for cultural venues, community buildings, sports centres and leisure facilities.'],
    sites: ['Kelvingrove Art Gallery and Museum', 'Kelvin Hall', 'St Mungo Museum of Religious Life and Art', 'Gallery of Modern Art', 'Sports and leisure facilities'],
    logo: '/images/client-logos/glasgow-life.svg'
  },
  {
    slug: 'vita-edinburgh', label: 'Vita Edinburgh', sector: 'Student accommodation', location: 'Edinburgh',
    summary: 'SBEM calculations for a student accommodation block.', services: ['sbem-calculations'],
    scope: ['SBEM energy calculations for the Fountainbridge accommodation project.']
  },
  {
    slug: 'moda-springside', label: 'Moda Springside', sector: 'Residential development', location: 'Edinburgh',
    summary: 'SAP calculations and EPC work for the residential development.', services: ['saps', 'residential-epcs', 'commercial-epcs'],
    scope: ['Design stage SAP calculations.', 'EPC assessment work, including as built assessments for Block E.']
  },
  {
    slug: 'uws-ayr', label: 'UWS Ayr', sector: 'Education', location: 'Ayr',
    summary: 'Commercial EPC work for the University of the West of Scotland.', services: ['commercial-epcs'],
    scope: ['Commercial EPC assessment work for the university campus in Ayr.'],
    logo: '/images/client-logos/university-of-the-west-of-scotland.svg'
  },
  {
    slug: 'theatre-royal-glasgow', label: 'Theatre Royal Glasgow', sector: 'Venues', location: 'Glasgow',
    summary: 'Commercial EPC work for the theatre.', services: ['commercial-epcs'],
    scope: ['Commercial energy assessment and EPC certification for the theatre building.']
  },
  {
    slug: 'clyde-shopping-centre', label: 'Clyde Shopping Centre', sector: 'Retail', location: 'Clydebank',
    summary: 'EPC assessments for retail units across the centre.', services: ['commercial-epcs'],
    scope: ['Commercial EPC assessments for retail units.', 'As built EPC work for premises at Carinthia Way.'],
    sites: ['Sylvania Way', 'Britannia Way', 'Carinthia Way']
  },
  {
    slug: 'st-enoch-centre', label: 'St Enoch Centre', sector: 'Retail', location: 'Glasgow',
    summary: 'Commercial EPC, Section 63 and DEC assessment work.', services: ['commercial-epcs', 'section-63-assessments', 'decs'],
    scope: ['Commercial EPCs for centre units and Argyle Street properties.', 'Section 63 and DEC assessment work for Argyle Street premises.']
  },
  {
    slug: 'covault-polmadie', label: 'CoVault Polmadie', sector: 'Commercial property', location: 'Glasgow',
    summary: 'SBEM calculations and commercial EPC assessment.', services: ['sbem-calculations', 'commercial-epcs'],
    scope: ['SBEM energy calculations for the Polmadie project.', 'Commercial EPC assessment work.'],
    logo: '/images/projects/covault-logo.png'
  },
  {
    slug: 'aldi-stores', label: 'ALDI stores', sector: 'Retail', location: 'Across Scotland',
    summary: 'Commercial EPCs and SBEM calculations for 26 ALDI stores since 2022.', services: ['commercial-epcs', 'sbem-calculations'],
    years: [2022, 2026], count: 27,
    about: 'Since 2022 we have worked on 26 ALDI stores, from Aberdeen and Macduff in the north to Galashiels and Berwick-upon-Tweed in the south. For existing stores we produce commercial EPCs; for new and extended stores we run the SBEM calculations for the building warrant and lodge the as-built EPC when the store opens.',
    scope: ['Commercial EPC assessments for existing stores, 2022 to 2025.', 'SBEM calculations and as-built EPCs for new and extended stores, 2024 to 2026.'],
    sites: ['Aberdeen, Countesswells Road', 'Aberdeen, Altens', 'Airdrie', 'Alexandria', 'Arbroath', 'Berwick-upon-Tweed', 'Bishopbriggs, Strathkelvin Retail Park', 'Boulevard Retail Park', 'Broughty Ferry', 'Broxburn', 'Carluke', 'Castle Douglas', 'Coatbridge', 'Cumbernauld', 'Dunfermline', 'East Kilbride', 'Edinburgh, Gilmerton', 'Falkirk', 'Galashiels', 'Glasgow, Knightscliffe Avenue', 'Glenrothes', 'Kirkintilloch', 'Loanhead', 'Macduff', 'Saltcoats', 'Uddingston'],
    logo: '/images/client-logos/aldi.svg'
  },
  {
    slug: 'crossbasket-hotel', label: 'Crossbasket Hotel', sector: 'Hotels', location: 'South Lanarkshire',
    summary: 'SBEM assessment work for the hotel project.', services: ['sbem-calculations'],
    scope: ['SBEM energy calculations for the hotel project.']
  },
  {
    slug: 'mowi-ardessie', label: 'MOWI Ardessie', sector: 'Industrial', location: 'Ardessie',
    summary: 'SBEM calculations for a broodstock facility.', services: ['sbem-calculations'],
    scope: ['SBEM assessment of the fish plant and broodstock facility.']
  },
  {
    slug: 'rusacks-hotel', label: 'Rusacks Hotel', sector: 'Hotels', location: 'St Andrews',
    summary: 'As built EPC assessment for the hotel.', services: ['commercial-epcs'],
    scope: ['As built energy assessment and EPC work for the hotel project.']
  },
  {
    slug: 'seaton-house-hotel', label: 'Seaton House Hotel', sector: 'Hotels', location: 'St Andrews',
    summary: 'Commercial EPC assessment for the hotel.', services: ['commercial-epcs'],
    scope: ['Commercial energy assessment and EPC certification.']
  },
  {
    slug: 'motherwell-shopping-centre', label: 'Motherwell Shopping Centre', sector: 'Retail', location: 'Motherwell',
    summary: 'Commercial EPC assessment work for shopping centre premises.', services: ['commercial-epcs'],
    scope: ['Commercial EPC assessments for premises within the shopping centre.']
  },
  {
    slug: 'forum-shopping-centre', label: 'The Forum Shopping Centre', sector: 'Retail', location: 'Wallsend',
    summary: 'Commercial EPC assessment for shopping centre premises.', services: ['commercial-epcs'],
    scope: ['Commercial EPC assessment work at the shopping centre.']
  },
  ...workbookProjects,
  ...moreCaseStudies
];

// Show SAP and SBEM alongside the established commercial work in the opening rows.
// The homepage's five-video selection remains independent of this ordering.
const featuredSlugs = [
  'st-james-quarter', 'university-of-edinburgh', 'glasgow-airport',
  'moda-springside', 'vita-edinburgh', 'station-house-glasgow',
  'kelvingrove-art-gallery', 'banchory-business-park', 'sec-armadillo'
];
export const caseStudies: CaseStudy[] = [
  ...featuredSlugs.map(slug => {
    const project = catalogue.find(item => item.slug === slug);
    if (!project) throw new Error(`Missing featured project: ${slug}`);
    return project;
  }),
  ...restOfCatalogue()
];

// After the featured row: projects with a photo or logo first, then text-only cards. Within
// each group the original case studies alternate with the invoice-record projects, so the
// first page of cards shows both.
function restOfCatalogue() {
  const rest = catalogue.filter(project => !featuredSlugs.includes(project.slug));
  const fromRecords = new Set(moreCaseStudies.map(project => project.slug));
  const hasMedia = (project: CaseStudy) => Boolean(projectImages[project.slug] || project.logo);
  const alternate = (group: CaseStudy[]) => {
    const older = group.filter(project => !fromRecords.has(project.slug));
    const newer = group.filter(project => fromRecords.has(project.slug));
    return Array.from({ length: Math.max(older.length, newer.length) }, (_, i) => [older[i], newer[i]]).flat().filter(Boolean) as CaseStudy[];
  };
  return [...alternate(rest.filter(hasMedia)), ...alternate(rest.filter(project => !hasMedia(project)))];
}

export function projectsForService(slug: string, limit = 3) {
  const href = `/services/${slug}`;
  return caseStudies.filter(project => project.services.some(key => projectServices[key].href === href)).slice(0, limit);
}
