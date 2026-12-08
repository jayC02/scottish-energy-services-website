// /llms.txt: a plain-text summary for AI assistants (llmstxt.org format), built from
// the same data as the pages so services, prices and contact details never drift.
import type { APIRoute } from 'astro';
import { services, turnaroundOf } from '../data/services';
import { getServicePrice, startingPrice, vatNote } from '../data/pricing';
import { siteConfig, turnaroundPromise } from '../data/site';
import { coverageRegions } from '../data/coverage';
import { productionSite } from '../data/seo-routing.mjs';
import { sectors } from '../data/project-sectors';
import { assessmentsAllTime, invoiced, recentAssessments, floorTo } from '../data/track-record';

export const GET: APIRoute = () => {
  const url = (path: string) => `${productionSite}${path}`;
  const scotland = coverageRegions.filter(region => region.nation === 'Scotland').map(region => region.name);
  const england = coverageRegions.filter(region => region.nation === 'North of England').map(region => region.name);

  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> Glasgow-based building energy consultants. Energy Performance Certificates (EPCs), Section 63 assessments, SAP and SBEM calculations, Display Energy Certificates, TM59 overheating assessments, dynamic simulation modelling and fire risk assessments for homes, commercial buildings and public estates across Scotland and the north of England. Reports are issued within ${turnaroundPromise.hours} hours of the site visit; domestic EPCs and Legionella assessments the same day.`,
    '',
    `- Office: ${siteConfig.address}`,
    `- Phone: ${siteConfig.phone}`,
    `- Email: ${siteConfig.email}`,
    `- Track record: over ${floorTo(assessmentsAllTime, 1000).toLocaleString('en-GB')} assessments completed; ${floorTo(recentAssessments.total, 100).toLocaleString('en-GB')}+ since ${recentAssessments.since} (${floorTo(recentAssessments.byService.saps, 10)}+ SAP, ${floorTo(recentAssessments.byService['commercial-epcs'], 10)}+ commercial EPC, ${floorTo(recentAssessments.byService['domestic-epcs'], 10)}+ domestic EPC, ${floorTo(recentAssessments.byService['sbem-calculations'], 10)}+ SBEM) for ${floorTo(invoiced.clients, 100)}+ clients`,
    `- Coverage in Scotland: ${scotland.join('; ')}`,
    `- Coverage in England: ${england.join('; ')}`,
    `- Fees: fixed and agreed before work begins. ${vatNote}`,
    '',
    '## Services',
    '',
    ...services.map(service => {
      const price = getServicePrice(service.slug);
      return `- [${service.title}](${url(`/services/${service.slug}`)}): ${service.short} ${price ? startingPrice(price) : 'Tailored quote'}; ${turnaroundOf(service).label.toLowerCase()}.`;
    }),
    '',
    '## Key pages',
    '',
    `- [Pricing](${url('/pricing')}): starting prices for every service, excluding VAT`,
    `- [Areas we cover](${url('/areas')}): regions and towns covered from the Glasgow office`,
    `- [Projects](${url('/projects')}): featured case studies and an archive of 290+ projects`,
    ...sectors.map(sector => `- [${sector.title}](${url(`/projects/sector/${sector.id}`)}): ${sector.description}`),
    `- [FAQs](${url('/faq')}): EPCs, Section 63, SAP, SBEM, timescales and prices`,
    `- [About](${url('/about')})`,
    `- [Who you'll work with](${url('/about/team')}): Raj Chall BSc (SAP, SBEM, commercial EPCs, fire risk assessments) and Jay Chall BSc (site visits, domestic EPCs and legionella)`,
    `- [Request a quote](${url('/quote')})`,
    '',
    '## Group companies',
    '',
    '- [Fire Risk Scotland](https://fireriskscotland.com/): sister company for fire risk assessments across Scotland (HMOs, short-term lets, workplaces, hotels, care homes, blocks of flats)',
    '- [Scotland EPC](https://www.scotlandepc.com/): sister service for domestic EPCs and legionella risk assessments for landlords, sellers and homeowners across Scotland',
    ''
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
