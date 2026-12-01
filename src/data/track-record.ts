// How much work SES has done, for the track-record band and the "Why SES" card.
// Only totals live here: never client names, addresses or amounts.

/** Owner-stated all-time total, as already published on /projects. */
export const assessmentsAllTime = 12000;

/**
 * Counted from the Xero receivable invoice summary, invoices dated 19 Jan 2022 to
 * 23 Sep 2026, excluding voided, deleted and draft invoices (1,035 invoices, 520
 * contacts). One invoice can cover several assessments. Recount from a new export with:
 *   python -I scripts/track-record.py "<Receivable Invoice Summary.xlsx>"
 * The spreadsheet itself must never be committed: it holds client and payment data.
 */
export const invoiced = { jobs: 1035, clients: 520, fromYear: 2022, countedTo: '2026-09' };

/**
 * Assessments by service, from the line items of the Xero "Receivable Invoice Detail"
 * report (1 Sep 2023 to 30 Sep 2026), matched to the summary by invoice number and
 * excluding voided, deleted and draft invoices. Quantities, not invoices: one invoice
 * can bill 27 EPCs. As-built EPCs, U-value calculations, lodgement fees and expenses
 * are not counted. Recount with:
 *   python -I scripts/track-record.py "<Summary.xlsx>" "<Invoice Detail.pdf>"
 */
export const recentAssessments = {
  since: 'September 2023',
  total: 1448,
  byService: { saps: 639, 'commercial-epcs': 325, 'domestic-epcs': 297, 'sbem-calculations': 121 }
};

/** Rounded down for display, so the published figure is always a floor: 1035 -> "1,000+". */
export const floorTo = (value: number, step: number) => Math.floor(value / step) * step;

/** Kinds of property that appear in the invoice references. */
export const propertyTypes = [
  'Homes', 'Flats', 'Shops', 'Shopping centres', 'Hotels', 'Offices', 'Schools and colleges',
  'Universities', 'Churches and halls', 'Warehouses', 'Industrial units', 'Restaurants and bars',
  'Care and medical premises', 'New-build developments', 'Airports', 'Museums and venues'
];

/** Places named in invoice references and postcodes, Shetland to northern England. */
export const placesWorked = [
  'Glasgow', 'Edinburgh', 'Dundee', 'Inverness', 'Paisley', 'Aberdeen', 'Motherwell', 'Airdrie',
  'Stirling', 'Ayr', 'Kirkcaldy', 'East Kilbride', 'Falkirk', 'Greenock', 'St Andrews', 'Coatbridge',
  'Kilmarnock', 'Livingston', 'Clydebank', 'Cumbernauld', 'Oban', 'Hamilton', 'Dumfries',
  'Fort William', 'Perth', 'Dunfermline', 'Elgin', 'Shetland', 'Western Isles', 'Scottish Borders',
  'Carlisle', 'Newcastle', 'York', 'Manchester'
];
