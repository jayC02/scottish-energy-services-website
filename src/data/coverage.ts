import { caseStudies } from './project-cases';
import { regionAt, type RegionId } from './coverage-geo';
import { coverageReviewedIso } from './review-dates.mjs';

export type CoverageRegion = { id: RegionId; name: string; nation: 'Scotland' | 'North of England'; towns: string[] };

// Also the sitemap lastmod for /areas: change the date in review-dates.mjs.
export const coverageReviewed = {
  iso: coverageReviewedIso,
  label: new Date(coverageReviewedIso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
};

export const coverageRegions: CoverageRegion[] = [
  { id: 'central-belt', nation: 'Scotland', name: 'Central Belt', towns: ['Glasgow', 'Edinburgh', 'Stirling', 'Falkirk', 'Paisley', 'Livingston', 'Motherwell', 'Hamilton', 'Clydebank', 'Rutherglen'] },
  { id: 'south-scotland', nation: 'Scotland', name: 'Ayrshire and the south of Scotland', towns: ['Ayr', 'Kilmarnock', 'Irvine', 'Dumfries', 'Stranraer', 'Galashiels', 'Hawick'] },
  { id: 'tayside-fife', nation: 'Scotland', name: 'Tayside and Fife', towns: ['Dundee', 'Perth', 'St Andrews', 'Kirkcaldy', 'Dunfermline', 'Arbroath'] },
  { id: 'north-east-scotland', nation: 'Scotland', name: 'Aberdeen and the north east', towns: ['Aberdeen', 'Banchory', 'Inverurie', 'Peterhead', 'Fraserburgh', 'Elgin'] },
  { id: 'highlands-islands', nation: 'Scotland', name: 'Highlands and Islands', towns: ['Inverness', 'Fort William', 'Oban', 'Campbeltown', 'Ullapool', 'Wick', 'Stornoway', 'Kirkwall', 'Lerwick'] },
  { id: 'north-west-england', nation: 'North of England', name: 'North West England', towns: ['Manchester', 'Liverpool', 'Preston', 'Lancaster', 'Carlisle', 'Chester', 'Macclesfield'] },
  { id: 'north-east-england', nation: 'North of England', name: 'North East England', towns: ['Newcastle', 'Sunderland', 'Durham', 'Middlesbrough', 'Hartlepool', 'Wallsend'] },
  { id: 'yorkshire-humber', nation: 'North of England', name: 'Yorkshire and the Humber', towns: ['Leeds', 'Sheffield', 'York', 'Hull', 'Bradford', 'Harrogate', 'Scarborough'] }
];

// Where each project location sits on the map. Adding a project in a new town fails the
// build until it has coordinates here, so the map can't silently fall behind the portfolio.
const locationPoints: Record<string, [number, number]> = {
  Glasgow: [55.86, -4.25], Edinburgh: [55.95, -3.19], 'St Andrews': [56.34, -2.8], Wallsend: [54.99, -1.53], Tytherington: [53.27, -2.12],
  'St Bees': [54.49, -3.59], 'South Lanarkshire': [55.78, -4.1], Scarborough: [54.28, -0.42], Rutherglen: [55.83, -4.21], Paisley: [55.85, -4.42],
  Motherwell: [55.79, -3.99], Clydebank: [55.9, -4.4], Campbeltown: [55.43, -5.61], Banchory: [57.05, -2.49], Ayr: [55.46, -4.62], Ardessie: [57.84, -5.21],
  Inverness: [57.48, -4.22], 'Isle of Skye': [57.3, -6.1], 'North Berwick': [56.04, -2.72], Troon: [55.54, -4.66], Dumfries: [55.07, -3.61], York: [53.96, -1.08],
  'Coupar Angus': [56.55, -3.27], 'Isle of Islay': [55.76, -6.27], Callander: [56.24, -4.21], Ardgay: [57.88, -4.36], 'Isle of Lewis': [58.2, -6.6],
  Aviemore: [57.19, -3.83], Loanhead: [55.88, -3.15], Bishopbriggs: [55.91, -4.22], Livingston: [55.88, -3.52], Dundee: [56.46, -2.97],
  'Port Glasgow': [55.93, -4.69], Renfrew: [55.87, -4.39], Invergordon: [57.69, -4.17], Cumnock: [55.45, -4.26], 'Guardbridge, St Andrews': [56.36, -2.89],
  Musselburgh: [55.94, -3.05], Tain: [57.81, -4.06], 'St Helens': [53.45, -2.74], Kilmartin: [56.13, -5.49], Ullapool: [57.9, -5.16],
  'Isle of Whithorn': [54.7, -4.37], Whitburn: [55.87, -3.69], 'Black Isle': [57.64, -4.23]
};
// Spread across several towns, or occasional work outside the mapped coverage area.
const notMapped = new Set(['Across Scotland', 'Scotland', 'London', 'Hertford', 'Egham', 'Newcastle, County Down']);
// Coastal towns the simplified outline places in the wrong region.
const regionOverride: Partial<Record<string, RegionId>> = { 'North Berwick': 'central-belt', 'Isle of Whithorn': 'south-scotland' };

export type ProjectPin = { location: string; lat: number; lon: number; count: number; region: RegionId };

export const projectPins: ProjectPin[] = [...new Set(caseStudies.map(project => project.location))]
  .filter(location => !notMapped.has(location))
  .map(location => {
    const point = locationPoints[location];
    if (!point) throw new Error(`Add map coordinates for project location: ${location}`);
    const region = regionOverride[location] ?? regionAt(point[0], point[1]);
    if (!region) throw new Error(`Project location is not inside a coverage region: ${location}`);
    return { location, lat: point[0], lon: point[1], region, count: caseStudies.filter(project => project.location === location).length };
  });

export const projectsInRegion = (id: RegionId) => caseStudies.filter(project => projectPins.some(pin => pin.region === id && pin.location === project.location));

// Plain-language answers shown on the page and repeated in FAQPage structured data.
export const coverageFaqs = [
  { question: 'Do you cover the whole of Scotland?', answer: 'Yes. We work across all of Scotland from our Glasgow office, including the Central Belt, the Borders, Aberdeenshire, the Highlands and the islands. Send us the postcode and we’ll confirm the visit date.' },
  { question: 'Which parts of England do you cover?', answer: 'The north of England: the North West, the North East, and Yorkshire and the Humber. That includes Cumbria, Lancashire, Greater Manchester, Merseyside, Cheshire, Northumberland, Tyne and Wear, County Durham and Yorkshire.' },
  { question: 'Can you help if my building is further south?', answer: 'Scotland and the north of England are where we regularly work. If your building is elsewhere, send us the details and we’ll tell you whether we can help.' },
  { question: 'Does every assessment need a site visit?', answer: 'No. SAP and SBEM calculations are mainly worked from drawings and specifications, so distance rarely affects them. EPC surveys and fire risk assessments need a visit, and we arrange access with you.' }
];
