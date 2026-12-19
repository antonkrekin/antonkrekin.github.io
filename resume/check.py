"""Check the downloadable files locally. Requires Poppler and Python 3."""
import re
from pathlib import Path
from subprocess import check_output
from xml.etree import ElementTree as ET
from zipfile import ZipFile

def canonical(text):
    return re.sub(r'[\s•\u00ad]+', '', text)

files = sorted(Path('assets').glob('Anton-Krekin-*.docx'))
assert len(files) == 4
for file in files:
    pdf = file.with_suffix('.pdf')
    english = file.stem.endswith('-en')
    role = 'Senior PHP Developer (Symfony)' if 'Senior-PHP' in file.name else 'Tech Lead (PHP / Symfony)'
    with ZipFile(file) as package:
        assert package.testzip() is None
        doc = ET.fromstring(package.read('word/document.xml'))
        for element in ['tbl', 'drawing', 'txbxContent', 'headerReference', 'footerReference']:
            assert doc.find('.//{*}'+element) is None
        rows = [''.join(n.text or '' for n in p.findall('.//{*}t')) for p in doc.findall('.//{*}p')]
    assert rows[0] == ('Anton Krekin' if english else 'Антон Крёкин') and rows[1] == role
    assert len([r for r in rows if re.match(r'^\w+ 20\d\d – ', r)]) == 6
    assert len([r for r in rows if r.startswith(('Technologies —', 'Технологии —'))]) == 6
    raw = check_output(['pdftotext', '-layout', str(pdf), '-'], text=True)
    assert raw.count('\f') == 2, file
    assert canonical(''.join(rows)) == canonical(raw), file
    plain = check_output(['pdftotext', str(pdf), '-'], text=True)
    for term in (role, 'nevinny@gmail.com', 'Ecommpay', 'MinerDash', 'DVUE', 'Symfony 6.4', 'Symfony 7',
                 'PHP 8', 'RabbitMQ', 'Redis', 'MySQL', 'Docker', 'GitLab CI/CD', 'PHPUnit', 'B2', '2011', '2026'):
        assert term in plain, (file, term)
    assert max(file.stat().st_size, pdf.stat().st_size) < 2_500_000
    print(file.stem, 'OK')
