"""Build resume/cv.html from the website's work history (components/Experience.tsx).

Bullets, key notes and bold phrases come from the site, so the CV stays in sync with it.
Tech stacks are CV-only and live in STACKS below.
"""
import html
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / 'components/Experience.tsx').read_text()

STACKS = {
    'True Universal Communication': 'Spring Boot, PostgreSQL, MongoDB, Redis, Microservices',
    'AI Application Development': 'Python, LangGraph, LangChain, Next.js',
    'Socket9': 'Agile (Scrum), Microservices, REST APIs, .NET (C#), Python, React, Angular, Flutter, React Native, PostgreSQL, MySQL, AWS, Git, CI/CD, Claude, Codex, Docker, Kubernetes (k8s)',
    'SCB TechX': 'Agile (Scrum), REST APIs, GraphQL, PlantUML',
    'True IDC (AriseIDC)': 'Agile (Scrum), Data Pipeline, ELT/ETL, REST APIs, Python, Go, NestJS, Next.js, MySQL, AWS, Google Cloud Platform (GCP), Huawei Cloud, Git, CI/CD, Docker, Kubernetes (k8s)',
    'Buzzebees': 'Agile (Scrum), Waterfall, REST APIs, .NET (C#), MySQL, Azure Table Storage, Microsoft Azure, Git, CI/CD',
    'GoFive': 'Waterfall design phase, Scrum sprints, REST APIs, Microsoft Azure',
    'True e-Logistics': 'Node.js, MongoDB, Swift, Kotlin',
    'True Corporation': 'Agile (Scrum), REST APIs, Node.js, React, Kotlin, Swift, MySQL, Redis',
    'PTG Energy': 'Angular, Spring Boot, Wireframing',
    'Ngern Tid Lor': '.NET Core, Microservices, REST APIs',
    'Pruksa Real Estate': 'Waterfall, REST APIs, .NET C#, ASP.NET MVC, .NET Framework, K2 BlackPearl, SQL Server',
    'PTT Digital': 'Waterfall, REST APIs, .NET C#, ASP.NET MVC, Entity Framework (LINQ), SQL Server, Bootstrap 4, jQuery',
    'Hoya Lens Thailand': '.NET C#, VB.NET, ASP.NET MVC, jQuery, W3.CSS, intra-mart, SQL Server',
}
PRODUCT_LINE = {'NetBay': 'Product: i-BOX (e-Tax Invoice, e-Contract / e-Signature, Drive)'}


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
    if is_break:
        name, role = role, name
        bullets = [field(block.split('keyNote:')[1], 'en')]
    when = f'{period} ({duration(period)})' + (' · Contract' if "type: 'Contractor'" in block else '')
    stack = STACKS.get(name) or STACKS.get(role)
    extra = (f'<p class="stack"><b>Tech Stack:</b> {html.escape(stack)}</p>' if stack
             else f'<p class="stack">{html.escape(PRODUCT_LINE[name])}</p>')
    via_html = f'<span class="via"> (via {html.escape(via)})</span>' if via else ''
    items = ''.join(f'<li>{emphasize(b)}</li>' for b in bullets)
    jobs.append(f'<div class="job"><div class="job-co">{html.escape(name)}{via_html}</div>'
                f'<div class="job-meta"><span class="role">{html.escape(role)}</span><span class="date">{when}</span></div>'
                f'<ul>{items}</ul>{extra}</div>')

assert len(jobs) == 15, len(jobs)
template = (ROOT / 'resume/cv.template.html').read_text()
(ROOT / 'resume/cv.html').write_text(template.replace('{{JOBS}}', '\n'.join(jobs)))
print(f'{len(jobs)} jobs written to resume/cv.html')
