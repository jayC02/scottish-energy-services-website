// Shared detail for the case-study pages: how each service is carried out, why it is
// needed (by nation, since the rules differ), and what the client receives. Worded to hold
// for any project using that service; project-specific facts live on the case study.
import type { CaseStudy, ProjectService } from './project-cases';

export type Nation = 'scotland' | 'england' | 'ni';

type ServiceDetail = {
  /** Lower-case name used in headings, e.g. "How we carried out the commercial EPC". */
  name: string;
  how: string[];
  why: Record<Nation, string>;
  deliverables: string[];
};

export const serviceDetail: Record<ProjectService, ServiceDetail> = {
  'commercial-epcs': {
    name: 'commercial EPC',
    how: [
      'We gathered floor plans and any information on the heating, cooling and lighting before the visit.',
      'On site we recorded the construction of the walls, roof, floors and glazing, and how each area of the building is used.',
      'We logged the heating, hot water, ventilation, cooling and lighting serving each zone.',
      'We built the energy model in approved software to calculate the building’s asset rating.',
      'We lodged the certificate and its recommendations report on the national register and issued copies.'
    ],
    why: {
      scotland: 'In Scotland a non-domestic building needs a valid EPC when it is built, sold or let to a new tenant, and the certificate must be displayed in the building. It lasts up to ten years. Buildings over 1,000 m² that are sold or let also need a Section 63 Action Plan.',
      england: 'In England a commercial building needs a valid EPC when it is built, sold or let. Under the Minimum Energy Efficiency Standards most let commercial property must be rated E or better. A certificate lasts up to ten years.',
      ni: 'In Northern Ireland a non-domestic building needs a valid EPC when it is built, sold or let. The certificate is lodged on the Northern Ireland register and lasts up to ten years.'
    },
    deliverables: ['Energy Performance Certificate with the building’s energy rating', 'Recommendations report listing cost-effective improvements', 'Lodgement on the national EPC register']
  },
  'sbem-calculations': {
    name: 'SBEM calculations',
    how: [
      'We reviewed the architectural drawings and the specification for the fabric and building services.',
      'We built the SBEM model zone by zone, with the U-values, glazing, air tightness, heating, ventilation and lighting.',
      'We compared the results with the building regulations targets for carbon emissions and energy use, and advised on changes where the design fell short.',
      'We issued the compliance report for the building warrant or building control submission.',
      'On completion we updated the model to the as-built details and lodged the as-built EPC.'
    ],
    why: {
      scotland: 'New non-domestic buildings, extensions and many conversions in Scotland must meet Section 6 (Energy) of the building standards. SBEM calculations show this at design stage for the building warrant, and again on completion, when the as-built EPC is produced.',
      england: 'New non-domestic buildings in England must meet Part L of the Building Regulations. SBEM calculations show compliance at design stage, and again on completion, when the as-built EPC is lodged.',
      ni: 'New non-domestic buildings in Northern Ireland must meet Part F of the Building Regulations on energy. SBEM calculations show compliance at design stage and again on completion.'
    },
    deliverables: ['Design-stage SBEM compliance report', 'Advice on fabric and services changes where needed', 'As-built calculations and EPC on completion']
  },
  saps: {
    name: 'SAP calculations',
    how: [
      'We took the house types, floor plans and construction details from the drawings.',
      'We calculated U-values for the walls, roofs and floors where needed.',
      'We modelled each home, or each repeating house type, in approved SAP software against the targets for emissions and energy demand.',
      'We advised on insulation, air tightness, heating or renewables where a design needed to improve.',
      'On completion we updated the calculations with as-built details and air test results, and lodged an EPC for each home.'
    ],
    why: {
      scotland: 'New homes in Scotland must meet Section 6 (Energy) of the building standards. Design-stage SAP calculations support the building warrant, and as-built calculations with an EPC for each home are needed at completion.',
      england: 'New homes in England must meet Part L of the Building Regulations. Design-stage SAP calculations go to building control before work starts, and as-built calculations with an EPC for each home are needed at completion.',
      ni: 'New homes in Northern Ireland must meet Part F of the Building Regulations on energy. SAP calculations show compliance at design stage and on completion, when each home receives an EPC.'
    },
    deliverables: ['Design-stage SAP reports for the building warrant or building control', 'U-value calculations where needed', 'As-built SAP calculations and an EPC for each home']
  },
  'section-63-assessments': {
    name: 'Section 63 assessment',
    how: [
      'We carried out the EPC survey for the building.',
      'We assessed the prescribed improvement measures, such as lighting, heating controls, boiler replacement and insulation, against the building.',
      'We prepared the Action Plan, setting out the targets and the measures that apply.',
      'We lodged the Action Plan with the EPC on the Scottish EPC Register and explained the owner’s options.'
    ],
    why: {
      scotland: 'Under Section 63 of the Climate Change (Scotland) Act 2009, a non-domestic building over 1,000 m² that is sold or let to a new tenant needs an Action Plan as well as an EPC. The owner then either carries out the improvements within 42 months or defers them by reporting the building’s operational rating every year.',
      england: 'Section 63 Action Plans apply to Scottish buildings only.',
      ni: 'Section 63 Action Plans apply to Scottish buildings only.'
    },
    deliverables: ['EPC for the building', 'Section 63 Action Plan with improvement targets', 'Lodgement on the Scottish EPC Register', 'Guidance on the improvement and deferral routes']
  },
  decs: {
    name: 'Display Energy Certificate',
    how: [
      'We collected twelve months of metered energy use for the building.',
      'We confirmed the floor area and the main activities carried out in it.',
      'We calculated the operational rating, comparing the building’s actual energy use with a typical building of the same type.',
      'We produced the Display Energy Certificate and its advisory report, and lodged them on the register.'
    ],
    why: {
      scotland: 'In Scotland, an owner who defers Section 63 improvements reports the building’s operational rating every year instead. A Display Energy Certificate shows that rating, based on the energy the building actually uses.',
      england: 'In England, public buildings over 250 m² that are frequently visited by the public must display a DEC based on their actual energy use. For buildings over 1,000 m² it is renewed every year; for smaller ones it lasts ten years.',
      ni: 'In Northern Ireland, larger public buildings frequently visited by the public must display a DEC based on their actual energy use.'
    },
    deliverables: ['Display Energy Certificate showing the operational rating', 'Advisory report with improvement recommendations', 'Lodgement on the register']
  },
  'residential-epcs': {
    name: 'residential EPCs',
    how: [
      'We arranged access and surveyed each home.',
      'We recorded the construction, insulation, windows, heating, hot water and lighting.',
      'We produced each EPC in approved RdSAP software.',
      'We lodged the certificates on the register and issued them together.'
    ],
    why: {
      scotland: 'Homes in Scotland need a valid EPC when they are sold or let, and the certificate must be displayed in the property. Each certificate lasts up to ten years.',
      england: 'Homes in England need a valid EPC when they are sold or let, and most let homes must be rated E or better. Each certificate lasts up to ten years.',
      ni: 'Homes in Northern Ireland need a valid EPC when they are sold or let. Each certificate lasts up to ten years.'
    },
    deliverables: ['An EPC for each home, rated A to G', 'Recommendations for improving each rating', 'Lodgement on the national register']
  },
  'overheating-assessments-tm59': {
    name: 'overheating assessment',
    how: [
      'We reviewed the room layouts, glazing, shading and ventilation in the design.',
      'We modelled the rooms most at risk, such as south and west-facing bedrooms and living spaces.',
      'We tested them against recognised overheating criteria using summer weather data.',
      'We recommended changes, such as glazing g-values, shading or ventilation, where rooms were at risk.'
    ],
    why: {
      scotland: 'Well-insulated, airtight buildings with large areas of glazing can overheat in summer, even in the north of Scotland. Testing the design before it is built shows whether the glazing, shading or ventilation needs to change, and that is the cheapest point to fix it.',
      england: 'Part O of the Building Regulations requires new homes in England to limit overheating. CIBSE TM59 is the recognised detailed method for showing this, and testing at design stage is the cheapest point to fix problems.',
      ni: 'Well-insulated, airtight buildings with large areas of glazing can overheat in summer. Testing the design before it is built shows whether the glazing, shading or ventilation needs to change.'
    },
    deliverables: ['Overheating assessment report', 'Room-by-room results against the criteria', 'Recommended design changes where needed']
  },
  'dynamic-simulation-modelling-dsm': {
    name: 'dynamic simulation modelling',
    how: [
      'We built a 3D model of the building from the drawings, with its construction, glazing and building services.',
      'We set occupancy, lighting and equipment schedules for each space.',
      'We ran the model hour by hour through a full year of weather data.',
      'We reported energy use, temperatures and comfort, and tested design options where useful.'
    ],
    why: {
      scotland: 'Dynamic simulation models a building hour by hour rather than month by month. It is used for buildings too complex for SBEM, for testing comfort and overheating, and as an approved route for showing building regulations compliance.',
      england: 'Dynamic simulation models a building hour by hour rather than month by month. It is used for buildings too complex for SBEM, for testing comfort and overheating, and as an approved route for showing Part L compliance.',
      ni: 'Dynamic simulation models a building hour by hour rather than month by month. It is used for complex buildings and for testing comfort and overheating.'
    },
    deliverables: ['Dynamic simulation model of the building', 'Energy and comfort results', 'Design option testing where requested']
  }
};

const england = new Set(['York', 'London', 'Hertford', 'Egham', 'St Helens', 'Wallsend', 'Scarborough', 'Tytherington', 'St Bees']);
const northernIreland = new Set(['Newcastle, County Down']);

export const nationOf = (project: CaseStudy): Nation =>
  england.has(project.location) ? 'england' : northernIreland.has(project.location) ? 'ni' : 'scotland';

export const yearsText = (years: CaseStudy['years']) =>
  years === undefined ? undefined : Array.isArray(years) ? (years[0] === years[1] ? String(years[0]) : `${years[0]}–${years[1]}`) : String(years);
