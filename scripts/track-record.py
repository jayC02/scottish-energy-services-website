"""Recount the track-record totals in src/data/track-record.ts from a Xero
"Receivable Invoice Summary" export. Prints totals only; reads the file locally
and writes nothing. Do NOT commit the spreadsheet (client and payment data).

    python -I scripts/track-record.py "<Receivable Invoice Summary.xlsx>"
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
    for row in first_sheet_rows(path):
        first = row[0]
        if re.match(r'^INV[-\s]?\d+', first):
            status = row[6] if len(row) > 6 else ''
            if status in ('Voided', 'Deleted', 'Draft'): continue
            jobs += 1; contacts.add(contact)
            if len(row) > 1 and row[1]: dates.append(datetime.date(1899, 12, 30) + datetime.timedelta(days=int(float(row[1]))))
        elif first and not first.startswith('Total ') and not re.match(r'^(CN|Invoice Number)', first):
            contact = first
    print(f'jobs (invoices, excluding voided/deleted/draft): {jobs}')
    print(f'clients (contacts with a valid invoice):        {len(contacts)}')
    print(f'invoice dates: {min(dates)} to {max(dates)}')


if __name__ == '__main__':
    main(sys.argv[1])
