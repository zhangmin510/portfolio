"""Rebuild the embedded outpatient table from the health authority's workbook.

Download table 5.1-34 from https://dep.mohw.gov.tw/dos/fp-5339-59467-113.html
and run python3 scripts/child-health-stats.py path/to/workbook.xlsx 2024 > stats.json.
Pass 2023 instead of 2024 to extract the prior year.
The JSON is embedded in src/panoramas/child-health.html (id="outpatient" for 2024, "outpatient-2023" for 2023).
No original file, identifiers or network access are required at runtime.
"""
import hashlib
import json
from pathlib import Path
import sys
from xml.etree import ElementTree
from zipfile import ZipFile

# Inpatient and emergency data are not part of this table.
# Keep published codes together. Broader codes are never relabelled as one diagnosis.
groups = {
    'J00-J11': '急性上呼吸道感染和流感',
    'J12-J18': '肺炎',
    'J20-J22': '其他急性下呼吸道感染',
    'J35': '扁桃体和腺样体慢性疾病',
    'J30-J34, J36-J39': '其他上呼吸道疾病',
    'J45': '哮喘',
    'A09': '未特指的感染性胃肠炎及结肠炎',
    'K00-K08': '牙齿及支持组织疾病',
    'K29-K31': '消化不良及其他胃和十二指肠疾病',
    'K35-K38': '阑尾疾病',
    'K40': '腹股沟疝',
    'K52': '其他和未特指的非感染性胃肠炎及结肠炎',
    'L00-L08': '皮肤及皮下组织感染',
    'L20-L45': '皮炎、湿疹和丘疹鳞屑性疾病',
    'D50-D64': '贫血',
    'E08-E13': '糖尿病',
    'F30-F39': '心境障碍',
    'F40-F48': '焦虑、解离、应激相关及其他非精神病性障碍',
    'G40': '癫痫和反复发作',
    'R10': '腹痛及盆腔痛',
    'N25-N39': '其他泌尿系统疾病',
    'N41-N53': '其他男性生殖器官疾病',
    'N91-N95': '月经、绝经和其他女性生殖情况',
    'M54': '背痛',
}
path = Path(sys.argv[1])
year = int(sys.argv[2]) if len(sys.argv) > 2 else 2024
if year not in (2023, 2024):
    raise SystemExit('Expected 2023 or 2024')
sheet_year = year - 1911
# The additional note above the header in sheet 113 shifts every row by one.
age_row = 6 if year == 2024 else 5
digest = hashlib.sha256(path.read_bytes()).hexdigest()
if digest != '5d2f4c3bdf57b506858992f80a62c47d917152cda384bedad6a43d636c1532fc':
    print('Workbook has changed. Check the source version and layout before updating.', file=sys.stderr)
with ZipFile(path) as archive:
    def xml(file):
        return ElementTree.fromstring(archive.read('xl/' + file))
    sheet = xml('workbook.xml').find(f'.//{{*}}sheet[@name="{sheet_year}"]')
    assert sheet is not None
    key = sheet.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')
    rel = xml('_rels/workbook.xml.rels').find(f'.//{{*}}Relationship[@Id="{key}"]')
    strings = [''.join(x.itertext()) for x in xml('sharedStrings.xml')]
    table = {}
    for cell in xml(rel.get('Target')).iterfind('.//{*}c'):
        v = cell.findtext('{*}v', '')
        table[cell.get('r')] = strings[int(v)] if cell.get('t') == 's' else v
assert f'{sheet_year}年門診合計(不含急診)' in table['A1']
assert [table[col+str(age_row)].split('歲')[0] for col in 'KNQT'] == ['0~4','5~9','10~14','15~19']
assert [table[col+str(age_row+1)] for col in 'LMOPRSUV'] == ['男','女'] * 4
def counts(row):
    result = [int(table[col+str(row)]) for col in 'LMOPRSUV']
    for idx, col in enumerate('KNQT'):
        assert sum(result[idx*2:idx*2+2]) == int(table[col+str(row)])
    return result
total_row = age_row + 4
assert table['A' + str(total_row)].startswith('總計')
out = {'total': counts(total_row), 'groups': []}
for row in range(total_row + 1, total_row + 181):
    code = table.get('G'+str(row), '').strip()
    if code in groups:
        out['groups'].append([code,groups[code],counts(row)])
assert len(out['groups']) == len(groups) and {row[0] for row in out['groups']} == set(groups)
assert all(0 <= x <= n for _,_,data in out['groups'] for x,n in zip(data,out['total']))
print(json.dumps(out, ensure_ascii=False, separators=(',',':')))
