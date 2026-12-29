export const site = {
  name: 'Shekelton Jean',
  initials: 'SJ',
  headline: 'Full-Stack Developer | Legal & Business Operations',
  statement: 'I build software for the way work actually gets done.',
  intro:
    'Full-stack developer with hands-on experience in legal and business operations, and founder of 4700 GFX Studios.',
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
  { name: 'Development', where: '4700 GFX Studios', when: '2022 to now' },
  { name: 'Legal operations', where: "State Attorney's Office", when: '2026 to now' },
  { name: 'Business operations', where: 'FOH Worldwide', when: '2023 to 2026' },
];

export const stats = [
  { value: 100, suffix: '+', label: 'hospitality accounts managed at FOH Worldwide' },
  { value: 50, suffix: '+', label: 'child support cases supported each week' },
  { value: 2022, suffix: '', label: 'founded 4700 GFX Studios' },
];
