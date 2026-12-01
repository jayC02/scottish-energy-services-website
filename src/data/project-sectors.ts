// Sectors for the project archive and the /projects/sector/* pages. Guidance is kept
// general and in line with the service pages; the service pages hold the detail.
export type SectorId = 'retail' | 'hospitality' | 'industrial' | 'offices' | 'education' | 'health' | 'community' | 'housing';

export type Sector = {
  id: SectorId;
  label: string;          // filter chip and card tag
  title: string;          // page H1 and <title>
  description: string;    // meta description (110-160 characters)
  intro: string;
  needs: { service: string; text: string }[]; // service slug + why this sector needs it
};

export const sectors: Sector[] = [
  {
    id: 'retail', label: 'Retail', title: 'Retail & Shop EPC Projects',
    description: 'Commercial EPCs, SBEM and Section 63 work for shops, supermarkets, retail parks and shopping centres across Scotland and the north of England.',
    intro: 'From single high-street shops to supermarkets, drive-thrus and whole shopping centres, retail premises change hands and tenants often, and each new letting or sale usually needs a valid EPC. New stores and fit-outs need energy calculations for the building warrant.',
    needs: [
      { service: 'commercial-epcs', text: 'A commercial EPC when a shop or unit is sold or let to a new tenant.' },
      { service: 'sbem-calculations', text: 'SBEM calculations for new stores, extensions and major fit-outs, then the as-built EPC.' },
      { service: 'section-63-assessments', text: 'A Section 63 assessment when a unit over 1,000 m² is sold or leased.' }
    ]
  },
  {
    id: 'hospitality', label: 'Hotels & hospitality', title: 'Hotel & Hospitality Projects',
    description: 'EPCs, SBEM, SAP and overheating work for hotels, bars, restaurants, lodges and holiday lets, from city centres to the Highlands and islands.',
    intro: 'Hotels, bars, restaurants, lodges and holiday lets range from listed buildings to brand-new pods. We assess existing premises for sale and letting, and model new accommodation and extensions for the building warrant.',
    needs: [
      { service: 'commercial-epcs', text: 'Commercial EPCs for hotels, bars and restaurants on sale or letting.' },
      { service: 'sbem-calculations', text: 'SBEM for new hotel wings, spas, lodges and pods.' },
      { service: 'saps', text: 'SAP calculations where holiday accommodation is assessed as dwellings.' },
      { service: 'fras', text: 'Fire risk assessments for premises where people sleep or gather.' }
    ]
  },
  {
    id: 'industrial', label: 'Industrial & logistics', title: 'Industrial & Warehouse EPC Projects',
    description: 'Commercial EPCs, SBEM and Section 63 assessments for industrial units, warehouses, depots, workshops and business parks across Scotland and beyond.',
    intro: 'Industrial estates, warehouses, depots and workshops are often let unit by unit, so landlords and agents need EPCs across whole estates. New sheds, offices and fit-outs need SBEM calculations before work starts.',
    needs: [
      { service: 'commercial-epcs', text: 'EPCs for individual units and whole estates when they are let or sold.' },
      { service: 'sbem-calculations', text: 'SBEM for new industrial buildings, extensions and office fit-outs.' },
      { service: 'section-63-assessments', text: 'Section 63 assessments for large units over 1,000 m² on sale or lease.' }
    ]
  },
  {
    id: 'offices', label: 'Offices & commercial', title: 'Office & Commercial Projects',
    description: 'Commercial EPCs, Section 63, DECs and modelling for offices and commercial buildings in Glasgow, Edinburgh and across Scotland and the UK.',
    intro: 'Offices and mixed commercial buildings range from single floors to whole city-centre blocks. Floors are let and re-let regularly, and larger buildings can also fall under Section 63 when they are sold or leased.',
    needs: [
      { service: 'commercial-epcs', text: 'EPCs for whole buildings or individual floors on sale or letting.' },
      { service: 'section-63-assessments', text: 'Section 63 assessments and Action Plans for buildings over 1,000 m².' },
      { service: 'decs', text: 'Display Energy Certificates where the operational-rating route is used.' },
      { service: 'dynamic-simulation-modelling-dsm', text: 'Dynamic simulation modelling for refurbishments and complex buildings.' }
    ]
  },
  {
    id: 'education', label: 'Education', title: 'School & University Projects',
    description: 'SBEM, EPC and domestic EPC work for schools, colleges, universities, nurseries and student accommodation in Scotland and England.',
    intro: 'Schools, colleges, universities and nurseries add classrooms, extensions and student accommodation while staying open. New buildings need SBEM calculations; residences and existing buildings need EPCs.',
    needs: [
      { service: 'sbem-calculations', text: 'SBEM for new school buildings, extensions and campuses.' },
      { service: 'commercial-epcs', text: 'Commercial EPCs for existing education buildings.' },
      { service: 'domestic-epcs-and-legionellas', text: 'Domestic EPCs for student flats and residences.' }
    ]
  },
  {
    id: 'health', label: 'Health & care', title: 'Care Home & Healthcare Projects',
    description: 'EPCs, SBEM and Legionella risk assessments for care homes, medical practices, dental surgeries, pharmacies and veterinary premises.',
    intro: 'Care homes, surgeries, pharmacies and clinics have demanding hot-water and heating systems and are extended and refitted regularly. We cover the energy certificates and the water-system risk assessments they need.',
    needs: [
      { service: 'commercial-epcs', text: 'Commercial EPCs for care homes and practices on sale or letting.' },
      { service: 'sbem-calculations', text: 'SBEM for new care homes, extensions and clinic fit-outs.' },
      { service: 'domestic-epcs-and-legionellas', text: 'Legionella risk assessments for hot and cold water systems.' }
    ]
  },
  {
    id: 'community', label: 'Community & public', title: 'Community & Public Building Work',
    description: 'SBEM, EPC and DEC work for churches, community centres, sports clubs, museums, theatres, libraries and harbour buildings across Scotland.',
    intro: 'Churches, community centres, sports clubs, museums, theatres, libraries and harbour buildings are often run by trusts and volunteers. We keep assessments clear and practical, whether it is a new clubhouse or an operational rating for a public building.',
    needs: [
      { service: 'sbem-calculations', text: 'SBEM for new community buildings, pavilions, boatsheds and clubhouses.' },
      { service: 'commercial-epcs', text: 'Commercial EPCs for existing halls, churches and clubs.' },
      { service: 'decs', text: 'Display Energy Certificates based on actual energy use.' }
    ]
  },
  {
    id: 'housing', label: 'Housing & developments', title: 'Housing Development SAP Projects',
    description: 'SAP calculations, as-built EPCs and overheating assessments for housing developments, conversions, residences and residential blocks.',
    intro: 'From a handful of new homes to developments of 80 to 90 dwellings, every new home needs SAP calculations for the building warrant and an EPC on completion. Existing residential blocks need domestic EPCs when homes are let or sold.',
    needs: [
      { service: 'saps', text: 'Design-stage SAP calculations and as-built EPCs for every new home.' },
      { service: 'overheating-assessments-tm59', text: 'TM59 overheating assessments where the design needs them.' },
      { service: 'domestic-epcs-and-legionellas', text: 'Domestic EPCs for existing blocks, conversions and portfolios.' }
    ]
  }
];

export const sectorById = (id: SectorId) => sectors.find(sector => sector.id === id)!;
