// The project archive: jobs taken from SES's invoice records (Jan 2022 to Sep 2026),
// written up by building. Services come from the invoice line items where recorded
// (Sep 2023 onwards); earlier jobs use the most likely service for the building
// (existing premises: commercial EPC; new builds and extensions: SBEM or SAP).
//
// Never add: private homes or single house plots, anyone's name, fees, or invoice
// numbers. Buildings with a full case study in project-cases.ts are not repeated here.
import type { SectorId } from './project-sectors';

// CE commercial EPC · DOM domestic EPC · LEG Legionella · SAP · SB SBEM · S63 Section 63
// DEC display energy certificate · FRA fire risk · TM TM59 overheating · DSM dynamic simulation
export type Code = 'CE' | 'DOM' | 'LEG' | 'SAP' | 'SB' | 'S63' | 'DEC' | 'FRA' | 'TM' | 'DSM';
type Row = [title: string, place: string, sector: SectorId, codes: Code[], years: number | [number, number], count?: number];

const rows: Row[] = [
  // Retail
  ['Ladyton Shopping Centre unit', 'Bonhill', 'retail', ['CE'], 2025],
  ['Stockbridge Retail Park unit', 'Linlithgow', 'retail', ['CE'], 2022],
  ['Britannia Way units', 'Clydebank', 'retail', ['CE'], 2025, 2],
  ['Drive-thru units, Springkerse', 'Stirling', 'retail', ['SB'], [2024, 2025], 2],
  ["Domino's Pizza units", 'Scotland', 'retail', ['CE'], 2026, 3],
  ['Sun Shack and Papa John’s units', '', 'retail', ['CE'], 2023, 2],
  ['Lexus and Toyota showroom', 'Dundee', 'retail', ['CE'], 2022],
  ['Car showroom, Launceston', 'Launceston', 'retail', ['SB'], 2023],
  ['Esso filling station, Halfway', 'Oban', 'retail', ['CE'], 2023],
  ['Cowdenbeath filling station', 'Cowdenbeath', 'retail', ['CE'], 2024],
  ['Filling station, Main Street', 'Alexandria', 'retail', ['CE'], 2022],
  ['Tweedbank service station', 'Galashiels', 'retail', ['CE'], 2022],
  ['MFG filling station, Leven', 'Leven', 'retail', ['SB'], 2025],
  ['Farm shop, Kelso', 'Kelso', 'retail', ['SB'], 2025, 2],
  ['Sunnyside Cottage Garden Centre', '', 'retail', ['CE'], 2023],
  ['High Street premises, Kirkcaldy', 'Kirkcaldy', 'retail', ['CE', 'DOM'], [2024, 2025], 3],
  ['Harbourfront premises, Anstruther', 'Anstruther', 'retail', ['CE'], [2023, 2024], 2],
  ['Commercial premises, Kempock Street', 'Gourock', 'retail', ['CE'], [2023, 2024], 2],
  ['Commercial premises, William Street', 'Tayport', 'retail', ['CE'], 2024],
  ['Commercial premises, Townhead Street', 'Stevenston', 'retail', ['CE'], 2025],
  ['Shop, Main Street', 'Irvine', 'retail', ['CE'], 2024],
  ['Shop, Main Street', 'Wishaw', 'retail', ['CE'], 2024],
  ['Shop, Main Street', 'Alexandria', 'retail', ['CE'], 2025],
  ['Shop, Main Street', 'Ayr', 'retail', ['CE'], 2025],
  ['Shop, West High Street', 'Forfar', 'retail', ['CE'], 2026],
  ['Shop, High Street', 'Dumfries', 'retail', ['CE'], 2024],
  ['Shop, High Street', 'Musselburgh', 'retail', ['CE'], 2023],
  ['Shop, High Street', 'Tranent', 'retail', ['CE'], 2024],
  ['High Street premises, Selkirk', 'Selkirk', 'retail', ['SB'], 2024],
  ['Shop, Graham Street', 'Airdrie', 'retail', ['CE'], 2025],
  ['Shop, Westport', 'Lanark', 'retail', ['CE'], 2025],
  ['Commercial premises, Cassels Street', 'Carluke', 'retail', ['CE'], 2025],
  ['Shop, Pollokshaws Road', 'Glasgow', 'retail', ['CE'], 2023],
  ['Shop, Great Western Road', 'Glasgow', 'retail', ['CE'], 2026],
  ['Commercial premises, Albert Road', 'Glasgow', 'retail', ['CE'], 2023],
  ['Commercial premises, Union Street', 'Glasgow', 'retail', ['CE'], 2025],
  ['Commercial premises, Tollcross Road', 'Glasgow', 'retail', ['CE'], 2024],
  ['Commercial premises, Hyndland Road', 'Glasgow', 'retail', ['CE', 'FRA'], 2025, 2],
  ['Commercial premises, Ayr Road', 'Newton Mearns', 'retail', ['CE'], 2023],
  ['Commercial premises, Shandwick Place', 'Edinburgh', 'retail', ['CE'], 2024],
  ['Commercial premises, George Street', 'Edinburgh', 'retail', ['CE'], 2024],
  ['Commercial premises, Millar Crescent', 'Edinburgh', 'retail', ['CE'], 2023],
  ['Commercial premises, Balgreen Road', 'Edinburgh', 'retail', ['CE'], 2026],
  ['Commercial premises, Cherry Lane, Mayfield', 'Dalkeith', 'retail', ['CE'], 2025],
  ['Commercial premises, South Street', 'Leslie', 'retail', ['CE'], 2025],
  ['Commercial premises, Main Street West', 'Inveraray', 'retail', ['CE'], 2024],
  ['Commercial premises, Reform Street', 'Dundee', 'retail', ['CE'], 2023],
  ['Commercial premises, Harbour Street', 'Saltcoats', 'retail', ['CE'], 2023],
  ['Commercial and residential units, Bridge Street', 'Linwood', 'retail', ['CE', 'DOM'], 2024, 2],

  // Hotels and hospitality
  ['City Continental Hotel', '', 'hospitality', ['CE'], 2023],
  ['Supreme Hotels portfolio', '', 'hospitality', ['CE'], 2025, 8],
  ['Hotel, Greenbank Road', 'Darlington', 'hospitality', ['DSM', 'SAP'], 2026, 4],
  ['Hotel Charlestown lodges', 'Elgin', 'hospitality', ['SB'], 2024, 2],
  ['Scaliscro Lodge cottages', 'Isle of Lewis', 'hospitality', ['SAP'], 2024, 2],
  ['Douglas Lodge, Brodick', 'Isle of Arran', 'hospitality', ['SAP'], [2023, 2024]],
  ['Tanera cottages', 'Summer Isles', 'hospitality', ['SB'], 2026, 2],
  ['Holiday pods, Main Street', 'Drymen', 'hospitality', ['SB'], 2026, 4],
  ['Holiday lets, Kilmacolm Road', 'Bridge of Weir', 'hospitality', ['SAP'], 2026, 8],
  ['Holiday units and pods, national park site', '', 'hospitality', ['SB'], 2024],
  ['Holiday lodge, Leitters Farm', '', 'hospitality', ['SB'], 2024],
  ['Holiday lodge, West Lights', 'Tayport', 'hospitality', ['SB'], 2024],
  ['Cammie House lodge', '', 'hospitality', ['SB'], 2022],
  ['Glendruidh lodge', 'Inverness', 'hospitality', ['SB'], 2022],
  ['Wick River Campsite, phase 3', 'Wick', 'hospitality', ['SAP'], 2025],
  ['Jackton Distillery leisure suite', 'East Kilbride', 'hospitality', ['SB'], [2023, 2025]],
  ['The Heritage Bar', 'Edinburgh', 'hospitality', ['CE', 'SB'], [2023, 2024]],
  ['Brodies Bar, Pollokshaws Road', 'Glasgow', 'hospitality', ['CE'], 2024],
  ['The Pilgrim bar', '', 'hospitality', ['CE'], 2024],
  ['Pizza Posto, Nicholson Street', 'Edinburgh', 'hospitality', ['CE'], 2026],
  ['Marine fish restaurant', '', 'hospitality', ['CE'], 2026],
  ['Pittenweem Fish Bar', 'Pittenweem', 'hospitality', ['SB'], 2026],
  ['Fish bar and flats, East Mains', 'East Kilbride', 'hospitality', ['SAP'], 2024, 2],
  ['Pier Restaurant, Rousay', 'Orkney', 'hospitality', ["SB"], 2024],
  ["Colonel's House, Muirfield", 'Gullane', 'hospitality', ['CE'], 2026],

  // Industrial and logistics
  ['Kelburn Business Park unit', 'Port Glasgow', 'industrial', ['CE'], 2024],
  ['Workshops, Port Glasgow Road', 'Greenock', 'industrial', ['CE', 'S63'], 2024, 3],
  ['Commercial units, Greenhill Road', 'Paisley', 'industrial', ['CE'], 2024, 3],
  ['Industrial buildings, South Street, Whiteinch', 'Glasgow', 'industrial', ['CE', 'S63', 'DEC'], 2026, 6],
  ['Commercial units, Commerce Street', 'Glasgow', 'industrial', ['CE'], 2023, 9],
  ['Industrial unit, Croftcroighn Road', 'Glasgow', 'industrial', ['CE'], 2025],
  ['Industrial units, Dava Street', 'Glasgow', 'industrial', ['CE'], 2023, 2],
  ['Commercial building, Cornwall Street South', 'Glasgow', 'industrial', ['SB'], 2024],
  ['Industrial unit, Fullarton Road', 'Cambuslang', 'industrial', ['CE'], 2024],
  ['Industrial unit, McNeil Drive, Holytown', 'Motherwell', 'industrial', ['CE'], 2025],
  ['Clark Way, Bellshill Industrial Estate', 'Bellshill', 'industrial', ['CE'], 2023],
  ['Industrial unit, Deerdykes Place', 'Cumbernauld', 'industrial', ['CE'], 2024],
  ['Unit 7, Roadmeetings Industrial Estate', 'Carluke', 'industrial', ['SB'], 2025],
  ['Unit A, Lochlands Industrial Estate', 'Larbert', 'industrial', ['CE'], 2023],
  ['The Depot', 'Dunfermline', 'industrial', ['CE'], 2022],
  ['Rosslyn Street units', 'Kirkcaldy', 'industrial', ['SB'], 2023, 5],
  ['Industrial unit, Borrowmeadow Road', 'Stirling', 'industrial', ['SB'], 2025],
  ['Industrial unit, Tom Johnston Road', 'Dundee', 'industrial', ['CE'], 2023],
  ['Matrix building, East Mill Road', 'Brechin', 'industrial', ['CE'], 2023],
  ['Airport Industrial Estate unit, Dyce', 'Aberdeen', 'industrial', ['CE'], 2023],
  ['TDC Aberdeen, Kirkton Avenue', 'Aberdeen', 'industrial', ['SB'], 2025],
  ['Recycling centre', 'Aberdeen', 'industrial', ['CE'], 2025],
  ['Office and warehouse, Carsegate Road', 'Inverness', 'industrial', ['SB'], 2026],
  ['Industrial buildings, Fort William', 'Fort William', 'industrial', ['SB'], 2024],
  ['Industrial shed, Wethersta', 'Shetland', 'industrial', ['SB'], 2025],
  ['Inchinnan Business Park unit, Houston Road', 'Inchinnan', 'industrial', ['CE'], 2024],
  ['Garlaff Landfill and Heathfield Recycling Centre', 'East Ayrshire', 'industrial', ['CE'], 2023],
  ['Self-storage vaults', '', 'industrial', ['CE'], 2023, 15],
  ['Almeida warehouse', '', 'industrial', ['SB'], 2024],
  ['Yuille ATV Services workshop', '', 'industrial', ['SB'], 2024],
  ['Coldstream industrial units', 'Coldstream', 'industrial', ['SB'], 2023, 3],
  ['Winfield packing station', 'Berwick-upon-Tweed', 'industrial', ['CE'], 2026],
  ['Westfield Energy Centre', '', 'industrial', ['SB'], 2024],
  ['Micro distillery and visitor centre', '', 'industrial', ['SB'], 2022],
  ['Ricoh printing facility', '', 'industrial', ['CE', 'S63'], 2026, 3],
  ['Team Valley Trading Estate unit', 'Gateshead', 'industrial', ['CE'], 2025],
  ['TNT / FedEx depot', 'Carlisle', 'industrial', ['CE'], 2023],
  ['Indian Queens Industrial Estate units', 'Cornwall', 'industrial', ['SB'], [2023, 2026], 5],

  // Offices and commercial buildings
  ['Murrayburgh House, Corstorphine Road', 'Edinburgh', 'offices', ['CE'], 2024],
  ['Office, Queen Street', 'Edinburgh', 'offices', ['CE'], 2024],
  ['Commercial premises, Dundas Street', 'Edinburgh', 'offices', ['CE'], 2025, 2],
  ['Commercial premises, West Nicolson Street', 'Edinburgh', 'offices', ['CE'], 2023],
  ['Commercial premises, Burns Street, Leith', 'Edinburgh', 'offices', ['CE'], 2025],
  ['Commercial premises, Baileyfield Road', 'Edinburgh', 'offices', ['CE'], 2026],
  ['Commercial premises, Merchiston Avenue', 'Edinburgh', 'offices', ['CE'], 2024],
  ['Commercial building, Geissler Drive, Leith', 'Edinburgh', 'offices', ['SB'], 2026],
  ['Elphinstone House, West Regent Street', 'Glasgow', 'offices', ['CE'], 2025],
  ['Sixth-floor office, Buchanan Street', 'Glasgow', 'offices', ['CE'], 2025],
  ['Office, Mitchell Street', 'Glasgow', 'offices', ['CE'], 2024],
  ['Office, St Vincent Street', 'Glasgow', 'offices', ['CE'], 2024],
  ['Commercial premises, New City Road', 'Glasgow', 'offices', ['CE'], 2026],
  ['Commercial premises, Renfrew Street', 'Glasgow', 'offices', ['CE'], 2025, 2],
  ['Commercial premises, St James Road', 'Glasgow', 'offices', ['CE'], 2026],
  ['Commercial premises, McFarlane Street', 'Paisley', 'offices', ['CE'], 2024],
  ['Commercial premises, Gordon Street', 'Paisley', 'offices', ['CE'], 2024],
  ['Commercial premises, Renfrew Road', 'Paisley', 'offices', ['CE'], 2024],
  ['Commercial premises, Barnwell Street', 'Renfrew', 'offices', ['CE'], 2024],
  ['Greenock Telegraph offices', 'Greenock', 'offices', ['CE'], 2023],
  ['Commercial premises, Dalrymple Street', 'Greenock', 'offices', ['CE'], 2026],
  ['Commercial buildings, Brandon Parade South', 'Motherwell', 'offices', ['CE', 'S63', 'DEC'], [2023, 2026], 2],
  ['Commercial units, Greenlaw Place', 'Newton Mearns', 'offices', ['CE'], 2024, 2],
  ['Commercial premises, Fairfield Place', 'East Kilbride', 'offices', ['CE'], 2026],
  ['Kelvin South Business Park unit', 'East Kilbride', 'offices', ['CE'], 2022],
  ['Commercial premises, Cochrane Square', 'Livingston', 'offices', ['CE'], 2024],
  ['Ground-floor office, Carrick Street', 'Ayr', 'offices', ['CE'], 2026],
  ['Single-storey office, Riverside Business Park', 'Irvine', 'offices', ['SB'], 2025],
  ['Commercial premises, Mountrich Place', 'Dingwall', 'offices', ['CE'], 2026],
  ['Commercial premises in Kilsyth and Bonnybridge', 'Kilsyth and Bonnybridge', 'offices', ['CE'], 2024, 5],
  ['Croftbank House', 'Uddingston', 'offices', ['CE'], 2025],
  ['Greenvale, Craigswalls', 'Duns', 'offices', ['CE'], 2026, 2],
  ['Birkwood, South Deeside Road', 'Banchory', 'offices', ['SB'], 2026],
  ['Bankhead Steading business units', '', 'offices', ['CE', 'SB'], [2022, 2025], 5],
  ['Holland Park commercial units', '', 'offices', ['SB'], 2024, 5],
  ['New office building at a builder’s yard', '', 'offices', ['SB'], 2024],
  ['Coach house, St Andrews', 'St Andrews', 'offices', ['SB'], 2025],
  ['Cowden House', 'Comrie', 'offices', ['SB'], 2023],
  ['Stronachie House', '', 'offices', ['SB'], 2023],
  ['Croft studio, Locheport', 'North Uist', 'offices', ['SB'], 2026],
  ['Achnahaird Barn', 'Achiltibuie', 'offices', ['SB'], 2024, 2],
  ['Trebb, North Ronaldsay', 'Orkney', 'offices', ['SB'], 2024],
  ['Dornoch Station building', 'Dornoch', 'offices', ['CE'], 2024],
  ['Mutton Hall', 'Selkirk', 'offices', ['CE'], 2022],
  ['Bolts Car Hire', 'Lerwick', 'offices', ['SB'], 2025],
  ['Funeral parlours across Scotland', 'Scotland', 'offices', ['CE', 'DOM'], 2024, 7],
  ['Commercial and residential EPCs, Campbeltown', 'Campbeltown', 'offices', ['CE', 'DOM'], 2025, 4],
  ['Cockpit Arts studios', 'London', 'offices', ['SB'], 2023],

  // Education
  ['University of Nottingham building', 'Nottingham', 'education', ['SB'], 2022],
  ["St Paul's Primary School", 'East Calder', 'education', ['CE'], 2023],
  ["St John's school extension, Thornham", 'Rochdale', 'education', ['SB'], 2025],
  ['Brian Clarke Academy extension', 'Oldham', 'education', ['SB'], 2026],
  ['Busy Bees Nursery, Woodilee', 'Lenzie', 'education', ['SB'], 2024],

  // Health and care
  ['Northlands Care Home extension', '', 'health', ['SB'], 2024],
  ['Proposed care home, Forbes Drive', 'Ayr', 'health', ['SB'], 2023],
  ['Chester Park and Oakbridge care homes', '', 'health', ['CE'], 2025, 2],
  ['Culloden Medical Practice', 'Inverness', 'health', ['CE'], 2026],
  ['Khush Dental, Kirkintilloch Road', 'Bishopbriggs', 'health', ['LEG'], 2025],
  ['Tarbet Pharmacy', 'Tarbet', 'health', ['LEG'], 2025],
  ['Veterinary surgery fit-out, Merryfield', '', 'health', ['SB'], 2025],

  // Community and public
  ['Bellcraig Community Centre', 'Glasgow', 'community', ['CE'], 2026, 2],
  ['Kelvin Hall', 'Glasgow', 'community', ['CE'], 2022],
  ['Springburn Park bowling pavilion', 'Glasgow', 'community', ['SB'], 2023],
  ['Public building, Munro Place', 'Kilmarnock', 'community', ['DEC'], 2024],
  ['London public buildings', 'London', 'community', ['DEC'], 2026, 2],
  ['Free Church, Cunningsburgh', 'Shetland', 'community', ['SB'], 2026],
  ['New church development', '', 'community', ['SB'], 2023],
  ['Gartsherrie Bowling Club', 'Coatbridge', 'community', ['CE'], 2024],
  ['Leadhills Golf Club', 'Leadhills', 'community', ['SB'], 2024],
  ['Balfron Golf Course clubhouse', 'Balfron', 'community', ['SB'], 2023],
  ['Cove Sailing Club', '', 'community', ['SB', 'CE'], 2024, 2],
  ['Kinlochshiel Shinty and Community Sports Club', 'Kintail', 'community', ['SB'], 2023],
  ['Equestrian facilities, Woodhall', 'Edinburgh', 'community', ['SB'], 2024],
  ['Equestrian facilities, Fife', 'Fife', 'community', ['SB'], 2024, 2],
  ['Doune and Deanston Youth Group', 'Doune', 'community', ['SB'], 2023],
  ['Community boat store', 'Musselburgh', 'community', ['SB'], 2022],
  ['Wick Development Trust', 'Wick', 'community', ['SB'], 2023],
  ['Barvas Gateway Facility', 'Isle of Lewis', 'community', ['SB'], 2024],

  // Housing and developments
  ['Station Road development', '', 'housing', ['SAP'], 2023, 20],
  ['Feorlin Way housing development', '', 'housing', ['SAP'], 2025, 12],
  ['Ten flats, Kilmarnock and Paisley', 'Kilmarnock and Paisley', 'housing', ['SAP'], 2024, 10],
  ['Mill Street homes', 'Kirkcaldy', 'housing', ['DOM'], 2025, 9],
  ['Inveroe development', 'Balerno', 'housing', ['SAP'], 2024, 8],
  ['Coats Street housing development', 'Coatbridge', 'housing', ['SAP'], 2024, 8],
  ['Queen Street apartments', 'Edinburgh', 'housing', ['DOM'], 2025, 5],
  ['Edinburgh tower blocks', 'Edinburgh', 'housing', ['DOM'], 2024, 5],
  ['City of Edinburgh Council homes', 'Edinburgh', 'housing', ['DOM'], 2023, 2],
  ['Former school conversion, Raigbeg', 'Tomatin', 'housing', ['SAP'], 2025, 3],
  ['Maple Avenue development', 'Newton Mearns', 'housing', ['SAP'], 2023, 3],
  ['Auchinlay Road development', 'Dunblane', 'housing', ['SAP', 'SB'], 2023],
  ['Exchange Court', 'Dundee', 'housing', ['SAP'], 2024],
  ['Killearn residential development', 'Killearn', 'housing', ['SAP'], 2023],
  ['Smiddy Court development', 'Pencaitland', 'housing', ['SAP'], 2022],
  ['Tweed Court', 'Kelso', 'housing', ['SAP'], 2023],
  ['Stroud Road development', '', 'housing', ['SAP'], 2022],
  ['Sybrig House and The Court House', '', 'housing', ['SAP'], 2023],
  ['Kellerstain Stables conversion', 'Edinburgh', 'housing', ['SAP'], 2026],
  ['Former coastguard station conversion', 'Southend, Kintyre', 'housing', ['SAP', 'TM'], 2026],
  ['Culbokie Manse', 'Culbokie', 'housing', ['DSM'], 2026],
  ['New-build homes, Daviot and Drummossie', 'Inverness-shire', 'housing', ['SAP', 'TM'], [2024, 2026], 7],
  ['New-build homes, Campbeltown', 'Campbeltown', 'housing', ['SAP', 'TM'], [2024, 2026], 4],
  ['New-build homes, Caithness', 'Caithness', 'housing', ['SAP'], 2026, 2],
  ['New-build homes, Poolewe', 'Poolewe', 'housing', ['SAP'], [2024, 2026], 2]
];

const serviceOf: Record<Code, string> = {
  CE: 'commercial-epcs', DOM: 'domestic-epcs-and-legionellas', LEG: 'domestic-epcs-and-legionellas',
  SAP: 'saps', SB: 'sbem-calculations', S63: 'section-63-assessments', DEC: 'decs', FRA: 'fras',
  TM: 'overheating-assessments-tm59', DSM: 'dynamic-simulation-modelling-dsm'
};

export const codeLabel: Record<Code, string> = {
  CE: 'Commercial EPC', DOM: 'Domestic EPCs', LEG: 'Legionella risk assessment', SAP: 'SAP calculations',
  SB: 'SBEM calculations', S63: 'Section 63', DEC: 'Display Energy Certificate', FRA: 'Fire risk assessment',
  TM: 'TM59 overheating', DSM: 'Dynamic simulation modelling'
};

export type LoggedProject = {
  slug: string; title: string; place: string; sector: SectorId; codes: Code[];
  services: string[]; fromYear: number; toYear: number; count?: number;
};

const slugify = (text: string) => text.toLowerCase().normalize('NFKD').replace(/[’']/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const seen = new Set<string>();
export const projectLog: LoggedProject[] = rows.map(([title, place, sector, codes, years, count]) => {
  const base = slugify(place && !title.toLowerCase().includes(place.toLowerCase().split(',')[0]) ? `${title} ${place}` : title);
  let slug = base; let n = 2;
  while (seen.has(slug)) slug = `${base}-${n++}`;
  seen.add(slug);
  const [fromYear, toYear] = Array.isArray(years) ? years : [years, years];
  return { slug, title, place, sector, codes, services: [...new Set(codes.map(code => serviceOf[code]))], fromYear, toYear, count };
});

export const yearsLabel = (project: LoggedProject) => project.fromYear === project.toYear ? String(project.toYear) : `${project.fromYear}–${project.toYear}`;
