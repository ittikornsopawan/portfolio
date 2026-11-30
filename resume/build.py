"""Build resume/cv.html from the website's work history (components/Experience.tsx).

Bullets, key notes and bold phrases come from the site, so the CV stays in sync with it.
Tech stacks come from each role's `stack` field there too.
"""
import html
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / 'components/Experience.tsx').read_text()



MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']


def duration(period, today=date.today()):
    """Inclusive month count, as LinkedIn shows it: 'Nov 2022 – May 2024' is 1 year 7 months."""
    def index(s):
        m, y = s.split(' ')
        return int(y) * 12 + MONTHS.index(m)
    start, _, end = period.partition(' – ')
    end = end or start
    total = (today.year * 12 + today.month - 1 if end == 'Present' else index(end)) - index(start) + 1
    years, months = divmod(total, 12)
    parts = [f'{years} year{"s" if years > 1 else ""}' if years else '',
             f'{months} month{"s" if months > 1 else ""}' if months else '']
    return ' '.join(p for p in parts if p)


assert duration('Nov 2022 – May 2024') == '1 year 7 months'
assert duration('Jul 2026') == '1 month'
assert duration('Jul 2016 – Jan 2019') == '2 years 7 months'
assert duration('Aug 2026 – Present', date(2026, 11, 28)) == '4 months'


def field(block, name):
    m = re.search(name + r""": (['"])(.*?)\1,""", block, re.S)
    return m.group(2) if m else None


start = SRC.index('const experiences')
data = SRC[start:SRC.index('\n]\n', start)]
blocks = re.split(r'\n  \{\n', data)[1:]
highlights_en = re.search(r'EXPERIENCE_HIGHLIGHTS = \{\s*en: \[(.*?)\],\s*th:', SRC, re.S).group(1)
phrases = sorted(re.findall(r"'([^']+)'", highlights_en), key=len, reverse=True)
pattern = re.compile('(' + '|'.join(re.escape(p) for p in phrases) + ')', re.I)


def emphasize(text):
    text = text.rstrip('.')
    return ''.join(f'<b>{html.escape(part)}</b>' if i % 2 else html.escape(part)
                   for i, part in enumerate(pattern.split(text)))


jobs = []
for block in blocks:
    role, company, period = field(block, 'role'), field(block, 'company'), field(block, 'period')
    name, _, via = company.partition(' · via ')
    is_break = 'isBreak: true' in block
    bullets = re.findall(r'\{ en: "(.*?)", th: "', block)
    # a bullet written with single quotes would not match above and silently drop from the CV
    written = re.search(r'bullets: \[(.*?)\]\s*,', block, re.S).group(1).count('{ en:')
    assert len(bullets) == written, f'{company}: parsed {len(bullets)} of {written} bullets (use double quotes)'
    if is_break:
        name, role = role, name
        bullets = [field(block.split('keyNote:')[1], 'en')]
    when = f'{period} ({duration(period)})' + (' · Contract' if "type: 'Contractor'" in block else '')
    stack = ', '.join(re.findall(r"'([^']+)'", re.search(r'stack: \[(.*?)\]', block).group(1)))
    extra = f'<p class="stack"><b>Tech Stack:</b> {html.escape(stack)}</p>'
    via_html = f'<span class="via"> (via {html.escape(via)})</span>' if via else ''
    items = ''.join(f'<li>{emphasize(b)}</li>' for b in bullets)
    jobs.append(f'<div class="job"><div class="job-co">{html.escape(name)}{via_html}</div>'
                f'<div class="job-meta"><span class="role">{html.escape(role)}</span><span class="date">{when}</span></div>'
                f'<ul>{items}</ul>{extra}</div>')

assert len(jobs) == 15, len(jobs)
template = (ROOT / 'resume/cv.template.html').read_text()
(ROOT / 'resume/cv.html').write_text(template.replace('{{JOBS}}', '\n'.join(jobs)))
print(f'{len(jobs)} jobs written to resume/cv.html')
