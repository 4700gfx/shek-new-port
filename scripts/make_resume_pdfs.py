"""Builds the two ATS-friendly resume PDFs from resume.json.
Usage: python scripts/make_resume_pdfs.py resume.json public/resume"""
import json, sys, os
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem, KeepTogether
from reportlab.platypus.flowables import HRFlowable

d = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
INK, MUTED, RULE = HexColor('#1A1815'), HexColor('#55514A'), HexColor('#B8B0A0')
S = {
  'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=20, leading=24, textColor=INK, alignment=1),
  'head': ParagraphStyle('head', fontName='Helvetica', fontSize=10.5, leading=14, textColor=MUTED, alignment=1),
  'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=9, leading=12, textColor=MUTED, alignment=1),
  'sec': ParagraphStyle('sec', fontName='Helvetica-Bold', fontSize=10.5, leading=13, textColor=INK, spaceBefore=5, spaceAfter=2),
  'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9.4, leading=12, textColor=INK),
  'role': ParagraphStyle('role', fontName='Helvetica-Bold', fontSize=9.8, leading=12.2, textColor=INK, spaceBefore=3),
  'meta': ParagraphStyle('meta', fontName='Helvetica', fontSize=9.2, leading=12, textColor=MUTED),
  'bul': ParagraphStyle('bul', fontName='Helvetica', fontSize=9.1, leading=11, textColor=INK),
}
esc = lambda s: s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
rule = lambda: HRFlowable(width='100%', thickness=0.6, color=RULE, spaceBefore=1, spaceAfter=4)
def bullets(items):
  return ListFlowable([ListItem(Paragraph(esc(b), S['bul']), leftIndent=11, value='•') for b in items],
                      bulletType='bullet', start='•', leftIndent=11, bulletFontSize=8, spaceBefore=1)
def section(t): return [Paragraph(t.upper(), S['sec']), rule()]
def role(r, items):
  place = f" | {r['place']}" if r.get('place') else ''
  return KeepTogether([Paragraph(f"{esc(r['title'])} | {esc(r['org'])}{esc(place)} | {esc(r['dates'])}", S['role']), bullets(items)])

def header(headline):
  return [Paragraph('SHEKELTON JEAN', S['name']), Spacer(1, 2), Paragraph(esc(headline), S['head']), Spacer(1, 2),
          Paragraph(' | '.join(esc(c) for c in d['contactLine']), S['contact']), Spacer(1, 2)]

projects = [
  ('Shelf | Full-stack book-tracking app (in progress) | React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL',
   'Building a web app for readers to track and organize their books, with an Express REST API and a PostgreSQL database written in raw SQL.'),
  ('4700 GFX Studios website | 4700gfx.org | Next.js, Tailwind CSS, Vercel',
   "Designing and building the studio's site on its own design system, covering services, portfolio and client inquiries."),
]
def proj_block():
  out = []
  for t, b in projects: out += [Paragraph(esc(t), S['role']), bullets([b])]
  return out
def edu_block():
  out = [Paragraph(f"{esc(e['title'])} | {esc(e['org'])} | {esc(e['place'])} | {esc(e['dates'])}", S['body']) for e in d['education']]
  return out
def cert_block(): return Paragraph(esc('  ·  '.join(f"{c['title']} | {c['org']} | {c['date']}" for c in d['certifications'])), S['body'])
def skills_block(groups, pairs=False):
  fmt = lambda g: f"<b>{esc(g['name'])}:</b> {esc(', '.join(g['items']))}"
  if not pairs: return [Paragraph(fmt(g), S['body']) for g in groups]
  rows = [[groups[0]], groups[1:3], groups[3:5]]
  return [Paragraph('&nbsp;&nbsp;|&nbsp;&nbsp;'.join(fmt(g) for g in r), S['body']) for r in rows if r]

def build(path, story, title):
  doc = SimpleDocTemplate(path, pagesize=LETTER, leftMargin=0.5*inch, rightMargin=0.5*inch, topMargin=0.4*inch, bottomMargin=0.38*inch,
                          title=title, author='Shekelton Jean', subject='Resume', creator='Shekelton Jean')
  doc.build(story)

roles = {r['id']: r for r in d['roles']}
master = header('Full-Stack Developer | Legal & Business Operations | React · JavaScript · Node.js · SQL')
master += section('Professional Summary') + [Paragraph(esc(d['summary']), S['body'])]
master += section('Experience') + [role(roles[k], roles[k]['bullets']) for k in ('gfx', 'sao', 'foh')]
master += section('Projects') + proj_block()
master += section('Education') + edu_block()
master += section('Certifications') + [cert_block()]
master += section('Skills') + skills_block(d['skillGroups'], pairs=True)
build(os.path.join(out, 'Shekelton-Jean-Resume.pdf'), master, 'Shekelton Jean Resume')

fe_groups = [g for g in d['skillGroups'] if g['name'] in ('Development', 'Data', 'Tools')] + \
            [{'name': 'Business systems', 'items': ['SAP', 'CORTS', 'CAMS', 'Odyssey']}]
fe = header(d['headlineFrontEnd'])
fe += section('Professional Summary') + [Paragraph(esc(d['summaryFrontEnd']), S['body'])]
fe += section('Skills') + skills_block(fe_groups)
fe += section('Experience') + [role(roles['gfx'], roles['gfx']['bullets']), role(roles['sao'], d['saoFrontEnd']), role(roles['foh'], d['fohFrontEnd'])]
fe += section('Projects') + proj_block()
fe += section('Education') + edu_block()
fe += section('Certifications') + [cert_block()]
build(os.path.join(out, 'Shekelton-Jean-Resume-Front-End.pdf'), fe, 'Shekelton Jean Resume, Front-End')
print('ok')
