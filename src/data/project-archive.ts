// Shared wording and lookups for the project archive pages.
import { projectLog, codeLabel, yearsLabel, type Code, type LoggedProject } from './project-log';
import { caseStudies, type CaseStudy } from './project-cases';
import type { SectorId } from './project-sectors';

/** What each kind of assessment involved, worded to hold for any building of that kind. */
export const whatWeDid: Record<Code, string> = {
  CE: 'We surveyed the premises, recorded its construction, heating, lighting and ventilation, modelled its energy performance and lodged the non-domestic Energy Performance Certificate with its improvement recommendations.',
  DOM: 'We surveyed the homes and lodged domestic Energy Performance Certificates, each with recommendations for improving the rating.',
  LEG: 'We assessed the hot and cold water systems for Legionella risk and set out practical risk-control and review advice.',
  SAP: 'We ran SAP calculations to show the new homes meet the energy standards in the building regulations, then issued as-built EPCs once they were complete.',
  SB: 'We ran SBEM calculations for the non-domestic building to support building regulations approval and, on completion, produced the as-built EPC.',
  S63: 'We carried out a Section 63 assessment, including the Action Plan setting out improvement measures, for a large commercial building changing hands or tenants.',
  DEC: 'We produced Display Energy Certificates based on the building’s actual metered energy use.',
  FRA: 'We inspected the premises and set out the fire risk assessment’s findings with prioritised actions for the dutyholder.',
  TM: 'We tested the design for overheating risk using the CIBSE TM59 method and advised on glazing, shading and ventilation.',
  DSM: 'We built a dynamic simulation model of the building to test its energy use and comfort performance.'
};

/** One-line summary: what, where and when. */
export function summaryOf(project: LoggedProject) {
  const what = project.codes.map(code => codeLabel[code]).join(' and ');
  const where = project.place && !project.title.includes(project.place) ? ` in ${project.place}` : '';
  const scale = project.count && project.count > 1 ? `, covering ${project.count} assessments` : '';
  const when = project.fromYear === project.toYear ? `in ${project.toYear}` : `between ${project.fromYear} and ${project.toYear}`;
  return `${what} for ${project.title}${where}${scale}, completed ${when}.`;
}

export const metaOf = (project: LoggedProject) => [project.place, yearsLabel(project)].filter(Boolean).join(' · ');

/** Which archive sector each featured case study belongs to. */
const caseSector: Record<string, SectorId> = {
  Retail: 'retail', Hotels: 'hospitality', Industrial: 'industrial', Aviation: 'industrial',
  'Commercial property': 'offices', 'Building energy assessment': 'offices',
  Education: 'education', 'Boarding accommodation': 'education', 'Student accommodation': 'education',
  Venues: 'community', 'Public buildings': 'community', 'Arts and culture': 'community', 'Sport and leisure': 'community', Leisure: 'community', 'Places of worship': 'community',
  'Residential development': 'housing'
};
export const caseStudiesIn = (sector: SectorId): CaseStudy[] => caseStudies.filter(item => caseSector[item.sector] === sector);
export const sectorIdOf = (item: CaseStudy): SectorId | undefined => caseSector[item.sector];

export const projectsIn = (sector: SectorId) => projectLog.filter(project => project.sector === sector);

/** Same sector first (nearby places first), then other work in the same place. */
export function relatedTo(project: LoggedProject) {
  const others = projectLog.filter(item => item.slug !== project.slug);
  const sameSector = others.filter(item => item.sector === project.sector)
    .sort((a, b) => Number(b.place === project.place) - Number(a.place === project.place) || b.toYear - a.toYear).slice(0, 6);
  const samePlace = project.place ? others.filter(item => item.place === project.place && !sameSector.includes(item)).slice(0, 6) : [];
  return { sameSector, samePlace };
}
