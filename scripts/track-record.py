"""Recount the track-record totals in src/data/track-record.ts from a Xero
"Receivable Invoice Summary" export. Prints totals only; reads the file locally
and writes nothing. Do NOT commit the spreadsheet (client and payment data).

    python -I scripts/track-record.py "<Receivable Invoice Summary.xlsx>" ["<Receivable Invoice Detail.pdf>"]

The optional PDF adds assessments by service (needs: pip install pdfminer.six).
"""
import datetime, re, sys, zipfile, xml.etree.ElementTree as ET

NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}


def first_sheet_rows(path):
    z = zipfile.ZipFile(path)
    shared = [''.join(t.text or '' for t in si.iter('{%s}t' % NS['m']))
              for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si', NS)] if 'xl/sharedStrings.xml' in z.namelist() else []
    rels = {r.get('Id'): r.get('Target') for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
    sheet = ET.fromstring(z.read('xl/workbook.xml')).find('m:sheets', NS)[0]
    part = rels[sheet.get('{%s}id' % NS['r'])].lstrip('/')
    part = part if part.startswith('xl/') else 'xl/' + part
    for row in ET.fromstring(z.read(part)).iter('{%s}row' % NS['m']):
        cells = {}
        for c in row.findall('m:c', NS):
            v = c.find('m:v', NS)
            if v is None: continue
            col = sum((ord(ch) - 64) * 26 ** i for i, ch in enumerate(reversed(re.match(r'[A-Z]+', c.get('r')).group(0)))) - 1
            cells[col] = shared[int(v.text)] if c.get('t') == 's' else v.text
        if cells: yield [cells.get(i, '') for i in range(max(cells) + 1)]


def main(path):
    contact, jobs, contacts, dates = None, 0, set(), []
    valid = set()
    for row in first_sheet_rows(path):
        first = row[0]
        if re.match(r'^INV[-\s]?\d+', first):
            status = row[6] if len(row) > 6 else ''
            if status in ('Voided', 'Deleted', 'Draft'): continue
            jobs += 1; contacts.add(contact); valid.add(first.replace(' ', '-'))
            if len(row) > 1 and row[1]: dates.append(datetime.date(1899, 12, 30) + datetime.timedelta(days=int(float(row[1]))))
        elif first and not first.startswith('Total ') and not re.match(r'^(CN|Invoice Number)', first):
            contact = first
    print(f'jobs (invoices, excluding voided/deleted/draft): {jobs}')
    print(f'clients (contacts with a valid invoice):        {len(contacts)}')
    print(f'invoice dates: {min(dates)} to {max(dates)}')
    return valid


# Invoice Detail PDF: line items with item codes and quantities. Needs pdfminer.six.
SERVICES = [(r'\bC\.EPC\b', 'commercial-epcs'), (r'\bR\.EPC\b', 'domestic-epcs'), (r'\bSBEM\b', 'sbem-calculations'),
            (r'\bSAP\b', 'saps'), (r"'As-Built' EPC", None), (r'Overheating|TM59', 'tm59'), (r'Legionella', 'legionella'),
            (r'U-Values', None), (r'\bS63\b|Section 63', 'section-63'), (r'\bDEC\b|Display Energy', 'dec'),
            (r'\bFRA\b|Fire Risk', 'fra'), (r'\bModel\b|Dynamic', 'modelling')]
COLUMNS = ['INVOICE DATE', 'SOURCE', 'REFERENCE', 'ITEM CODE', 'DESCRIPTION', 'QUANTITY', 'UNIT', 'DISCOUNT', 'VAT', 'GROSS', 'INVOICE TOTAL', 'STATUS']
DATE = re.compile(r'^\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept?|Oct|Nov|Dec) \d{4}$')


def detail_items(pdf_path):
    """Yield (invoice number, item code text, quantity) by placing each text line in the
    column whose header it sits under; robust to the report wrapping cells."""
    from pdfminer.high_level import extract_pages
    from pdfminer.layout import LAParams, LTTextContainer, LTTextLine
    invoice = item = None
    for page in extract_pages(pdf_path, laparams=LAParams(char_margin=1.2, line_margin=0.2, boxes_flow=None)):
        frags = sorted(((line.x0, line.y1, line.get_text().strip()) for box in page if isinstance(box, LTTextContainer)
                        for line in box if isinstance(line, LTTextLine) and line.get_text().strip()), key=lambda f: (-round(f[1]), f[0]))
        head = {}
        for x, y, t in frags:
            if t in COLUMNS: head.setdefault(t, (x, y))
        if 'REFERENCE' not in head: continue
        xs = sorted((v[0], k) for k, v in head.items())
        def column(x):
            name = xs[0][1]
            for cx, k in xs:
                if x >= cx - 6: name = k
            return name
        for x, y, t in frags:
            if y >= head['REFERENCE'][1] - 1: continue
            if re.fullmatch(r'(INV|CN)-\d+', t):
                if item: yield item
                invoice, item = t, None; continue
            if t.startswith('Total '):
                if item: yield item
                item = None; continue
            c = column(x)
            if c == 'INVOICE DATE' and DATE.match(t):
                if item: yield item
                item = [invoice, '', ''] ; continue
            if item and c == 'ITEM CODE': item[1] += ' ' + t
            elif item and c == 'QUANTITY' and not item[2]: item[2] = t
    if item: yield item


def count_detail(pdf_path, valid):
    totals = {}
    for invoice, code, qty in detail_items(pdf_path):
        if invoice not in valid or re.search(r'Lodgement|Expenses|Interest', code): continue
        key = next((k for pattern, k in SERVICES if re.search(pattern, code)), None)
        number = re.match(r'\(?(-?[\d,]+(?:\.\d+)?)', qty or '')
        if key and number: totals[key] = totals.get(key, 0) + float(number.group(1).replace(',', ''))
    print('assessments by service (quantities, excluding as-built EPCs, U-values, fees):')
    for key, value in sorted(totals.items(), key=lambda kv: -kv[1]): print(f'  {key:<18} {value:>6.0f}')
    print(f'  total              {sum(totals.values()):>6.0f}')


if __name__ == '__main__':
    valid_invoices = main(sys.argv[1])
    if len(sys.argv) > 2: count_detail(sys.argv[2], valid_invoices)
