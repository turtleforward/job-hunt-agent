#!/usr/bin/env python3
"""Build and check a tailored resume PDF.

usage: python3 build_resume.py content.json facts.txt out.pdf [--no-dashes] [--max-pages N] [--keywords kw.txt]

content.json  the written resume (see references/resume.md for the shape)
facts.txt     plain text of the Profile and Career Stories tabs; every number in the
              resume must appear here
kw.txt        one JD term per line, alternatives split by |  (KYC|identity verification).
              Start a line with ? when the user cannot honestly claim it (known gap)
Exit code 0 = passed all checks. Exit code 1 = fix the listed problems and rebuild.
"""
import json, os, re, sys, subprocess
from xml.sax.saxutils import escape
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer,
                                HRFlowable, KeepTogether, Table, TableStyle)

INK, ACCENT, SOFT = HexColor('#1f2328'), HexColor('#1f3a5f'), HexColor('#57606a')


def fonts():
    for d, n in (('/usr/share/fonts/truetype/crosextra', 'Carlito'),
                 ('/usr/share/fonts/truetype/liberation', 'LiberationSans')):
        p = [f'{d}/{n}-{s}.ttf' for s in ('Regular', 'Bold', 'Italic')]
        if all(map(os.path.exists, p)):
            for alias, f in zip(('R', 'B', 'I'), p):
                pdfmetrics.registerFont(TTFont(alias, f))
            pdfmetrics.registerFontFamily('R', normal='R', bold='B', italic='I', boldItalic='B')
            return 'R', 'B', 'I'
    return 'Helvetica', 'Helvetica-Bold', 'Helvetica-Oblique'


def md(s):
    """**bold** is the only markup allowed in content."""
    return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', escape(s))


def build(c, out):
    R, B, I = fonts()
    st = lambda n, **k: ParagraphStyle(n, fontName=k.pop('fontName', R), textColor=k.pop('textColor', INK), **k)
    name = st('name', fontName=B, fontSize=20, leading=24, textColor=ACCENT, alignment=1)
    cont = st('cont', fontSize=10, leading=13.5, alignment=1)
    head = st('head', fontName=B, fontSize=11, leading=14.5, alignment=1)
    sec = st('sec', fontName=B, fontSize=11.2, leading=13.5, textColor=ACCENT, spaceBefore=8)
    body = st('body', fontSize=10.8, leading=14.3, spaceAfter=3)
    role = st('role', fontName=B, fontSize=11.3, leading=14.4)
    date = st('date', fontName=B, fontSize=10.6, leading=14.4, alignment=2)
    tags = st('tags', fontName=I, fontSize=10.2, leading=13, textColor=SOFT, spaceAfter=2.5)
    bul = st('bul', fontSize=10.8, leading=14.3, leftIndent=11, bulletIndent=1, spaceAfter=2.8)
    width = A4[0] - 32*mm

    def section(x):
        return [Paragraph(escape(x.upper()), sec),
                HRFlowable(width='100%', thickness=0.7, color=ACCENT, spaceBefore=1.5, spaceAfter=3.5)]

    def bullets(items):
        return [Paragraph(md(b), bul, bulletText='\u2022') for b in items]

    f = [Paragraph(escape(c['name'].upper()), name), Paragraph(escape(c['contact']), cont), Paragraph(md(c['headline']), head)]
    f += section(c.get('summary_title', 'Professional Summary')) + [Paragraph(md(x), body) for x in c['summary']]
    if c.get('competencies'):
        f += section(c.get('competencies_title', 'Core Competencies')) + [Paragraph(md(x), body) for x in c['competencies']]
    first = True
    for e in c['experience']:
        row = Table([[Paragraph(escape(e['title']), role), Paragraph(escape(e['dates']), date)]],
                    colWidths=[width*0.74, width*0.26], hAlign='LEFT')
        row.setStyle(TableStyle([('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0),
                                 ('TOPPADDING', (0, 0), (-1, -1), 4 if not first else 0),
                                 ('BOTTOMPADDING', (0, 0), (-1, -1), 0), ('VALIGN', (0, 0), (-1, -1), 'BOTTOM')]))
        line = ' | '.join([', '.join(x for x in (e['company'], e.get('location')) if x)] + e.get('tags', []))
        bs = bullets(e.get('bullets', []))
        f.append(KeepTogether((section('Experience') if first else []) + [row, Paragraph(escape(line), tags)] + bs[:2]))
        f += bs[2:]
        first = False
    if c.get('early_roles'):
        f += [Spacer(1, 3)] + [Paragraph(md(x), body) for x in c['early_roles']]
    for key, title in (('tools', 'Tools and Platforms'), ('education', 'Education and Certifications')):
        if c.get(key):
            f.append(KeepTogether(section(title) + [Paragraph(md(x), body) for x in c[key]]))

    last = {}
    doc = BaseDocTemplate(out, pagesize=A4, leftMargin=16*mm, rightMargin=16*mm, topMargin=12*mm, bottomMargin=12*mm,
                          title=f"{c['name']} Resume", author=c['name'])
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, 0, 0, 0, 0)

    def end(cv, d):
        last['fill'] = 1 - (frame._y - frame._y1p) / doc.height
        last['pages'] = d.page
    doc.addPageTemplates(PageTemplate(frames=[frame], onPageEnd=end))
    doc.build(f)
    return last


def nums(t):
    t = re.sub(r'(?<=\d),(?=\d)', '', t)
    return set(re.findall(r'(?<![A-Za-z\d.])\d+(?:\.\d+)?', t))  # skips B2B, B2C


def check(c, facts, out, info, no_dashes, max_pages):
    text = subprocess.run(['pdftotext', '-layout', out, '-'], capture_output=True, text=True).stdout
    flat = re.sub(r'\s+', ' ', text)
    bad = []
    extra = sorted(nums(flat) - nums(facts))
    if extra:
        bad.append(f'numbers not found in facts: {extra}')
    if no_dashes:
        for m in re.finditer(r'[\u2012-\u2015\u2212]|--|\s-\s', flat):
            bad.append('dash near: ' + flat[max(0, m.start()-25):m.end()+25])
    if re.search(r'\*\*|\{|\}|\[|\]|TBD|XX', flat):
        bad.append('leftover markup or placeholder in the text')
    if info['pages'] > max_pages:
        bad.append(f"{info['pages']} pages, limit is {max_pages}")
    if info['pages'] > 1 and info['fill'] < 0.33:
        bad.append(f"last page only {info['fill']:.0%} full: trim to one page less, or add stronger evidence")
    if info['pages'] == 1 and info['fill'] < 0.8:
        bad.append(f"single page only {info['fill']:.0%} full: context or evidence is missing")
    for e in c['experience']:
        if e['company'] not in facts:
            bad.append('company not in facts: ' + e['company'])
        if e['dates'] not in facts:
            bad.append('dates not in facts: ' + e['dates'])
    return bad


TIRED = ('results driven', 'result oriented', 'passionate about', 'spearheaded', 'synergy', 'dynamic professional',
         'responsible for', 'proven track record', 'think outside', 'go getter', 'team player', 'detail oriented')


def style(c):
    """Repetition and depth problems that make a resume read as weak."""
    bad = []
    bullets = [b for e in c['experience'] for b in e.get('bullets', [])]
    first = {}
    for b in bullets:
        w = re.sub(r'[^a-z]', '', b.replace('**', '').split()[0].lower())
        first[w] = first.get(w, 0) + 1
    for w, n in first.items():
        if n > 2:
            bad.append(f'{n} bullets open with "{w}": reword so no opening word is used more than twice')
    whole = ' . '.join(c['summary'] + c.get('competencies', []) + bullets)
    low = re.sub(r'[\s-]+', ' ', whole.lower())
    for t in TIRED:
        if t in low:
            bad.append(f'tired phrase: "{t}"')
    words, seen = re.findall(r"[a-z0-9+%$.]+", low.replace('**', '')), {}
    for i in range(len(words) - 4):
        g = ' '.join(words[i:i+5])
        if ' . ' not in f' {g} ':
            seen[g] = seen.get(g, 0) + 1
    rep = [g for g, n in seen.items() if n > 2]
    if rep:
        bad.append(f'same phrase 3 or more times: "{rep[0]}"')
    main = c['experience'][0].get('bullets', [])
    if len(main) < 5:
        bad.append(f'most recent role has only {len(main)} bullets: add depth from Career Stories if there is any')
    return bad


def coverage(out, path):
    flat = re.sub(r'[\s-]+', ' ', subprocess.run(['pdftotext', '-layout', out, '-'], capture_output=True, text=True).stdout).lower()
    hit, miss, gap = [], [], []
    for line in open(path):
        line = line.strip()
        if not line:
            continue
        if line.startswith('?'):
            gap.append(line[1:].strip()); continue
        alts = [re.sub(r'[\s-]+', ' ', x.strip().lower()) for x in line.split('|')]
        (hit if any(re.search(r'(?<!\w)' + re.escape(x), flat) for x in alts) else miss).append(line)
    total = len(hit) + len(miss) + len(gap)
    print(f'JD terms covered: {len(hit)} of {total}. Honest gaps: {", ".join(gap) or "none"}')
    return miss


if __name__ == '__main__':
    a = sys.argv[1:]
    mp, kw = 2, None
    if '--max-pages' in a:
        i = a.index('--max-pages'); mp = int(a[i+1]); del a[i:i+2]
    if '--keywords' in a:
        i = a.index('--keywords'); kw = a[i+1]; del a[i:i+2]
    nd = '--no-dashes' in a
    a = [x for x in a if x != '--no-dashes']
    c = json.load(open(a[0])); facts = open(a[1]).read()
    info = build(c, a[2])
    bad = check(c, facts, a[2], info, nd, mp)
    bad += style(c)
    print(f"{a[2]}: {info['pages']} page(s), last page {info['fill']:.0%} full")
    if kw:
        bad += [f'JD term missing: "{m}". Add it if true, or mark it ? as a gap' for m in coverage(a[2], kw)]
    for b in bad:
        print('FIX:', b)
    sys.exit(1 if bad else 0)
