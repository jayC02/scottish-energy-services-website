// /llms.txt: a plain-text summary for AI assistants (llmstxt.org format), built from
// the same data as the pages so services, prices and contact details never drift.
import type { APIRoute } from 'astro';
import { services, turnaroundOf } from '../data/services';
import { getServicePrice, startingPrice, vatNote } from '../data/pricing';
import { siteConfig, turnaroundPromise } from '../data/site';
import { coverageRegions } from '../data/coverage';
import { productionSite } from '../data/seo-routing.mjs';
import { assessmentsAllTime, invoiced, floorTo } from '../data/track-record';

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
    `- Track record: over ${floorTo(assessmentsAllTime, 1000).toLocaleString('en-GB')} assessments completed, including ${floorTo(invoiced.jobs, 1000).toLocaleString('en-GB')}+ jobs for ${floorTo(invoiced.clients, 100)}+ clients since ${invoiced.fromYear}`,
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
    `- [Projects](${url('/projects')}): completed project portfolio`,
    `- [FAQs](${url('/faq')}): EPCs, Section 63, SAP, SBEM, timescales and prices`,
    `- [About](${url('/about')})`,
    `- [Request a quote](${url('/quote')})`,
    ''
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
