export const site = {
  name: 'Shekelton Jean',
  initials: 'SJ',
  headline: 'Full-Stack Developer | Legal & Business Operations',
  statement: 'I build software for the way work actually gets done.',
  intro:
    'Full-stack developer and founder of 4700 GFX Studios. Alongside the code I’ve managed 100+ hospitality accounts, supported 50+ court cases a week and co-run a record label since 2017, so I build for the people who do the work.',
  location: 'Miami, FL',
  coords: 'N 25.76 / W 80.19',
  email: 'shekeltonjean@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/shekelton-jean',
    github: 'https://github.com/4700gfx',
    studio: 'https://4700gfx.org',
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
};

export const nav = [
  { n: '01', label: 'Work', href: '/work' },
  { n: '02', label: 'About', href: '/about' },
  { n: '03', label: 'Experience', href: '/experience' },
  { n: '04', label: 'Skills', href: '/skills' },
  { n: '05', label: 'Approach', href: '/approach' },
  { n: '06', label: 'Resume', href: '/resume' },
];

export const disciplines = [
  { key: 'dev', n: '01', name: 'Software engineering', where: '4700 GFX Studios', when: '2022 – now',
    line: 'Design systems, React and Next.js front ends, APIs and databases, shipped through GitHub and Vercel.' },
  { key: 'legal', n: '02', name: 'Legal operations', where: "Miami-Dade State Attorney's Office", when: '2026 – now',
    line: '50+ child support cases a week: motions, e-filing, orders and records across three court systems.' },
  { key: 'biz', n: '03', name: 'Business operations', where: 'FOH Worldwide', when: '2023 – 2026',
    line: '100+ hospitality accounts: SAP orders, returns and credits with Finance, logistics with the warehouse.' },
  { key: 'music', n: '04', name: 'Music and entertainment', where: '4700 Enterprises', when: '2017 – now',
    line: 'Co-founder of a record label and creative services company: production, engineering and technology.' },
];

export const stats = [
  { value: 100, suffix: '+', label: 'hospitality accounts managed at FOH Worldwide' },
  { value: 50, suffix: '+', label: 'child support cases supported each week' },
  { value: 2022, suffix: '', label: 'year I founded 4700 GFX Studios' },
  { value: 2017, suffix: '', label: 'year I co-founded 4700 Enterprises' },
];
