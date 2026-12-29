// Approved resume, draft 1 (Dec 29, 2026). Change wording only with Shekelton's approval.
export const contactLine = [
  'Miami, FL',
  '(786) 473-7608',
  'shekeltonjean@gmail.com',
  'linkedin.com/in/shekelton-jean',
  'github.com/4700gfx',
  '4700gfx.org',
];

export const summary =
  "Full-stack developer and founder of 4700 GFX Studios, building responsive web applications with React, JavaScript, Node.js, Supabase and SQL. Brings hands-on operations experience: currently supports 50+ child support cases a week as a Legal Assistant III at the Miami-Dade State Attorney's Office, and previously managed 100+ hospitality accounts at FOH Worldwide, from SAP order entry through returns, credits and logistics. Combines an operator's view of how work moves with the technical skill to build the tools that move it.";

export const summaryFrontEnd =
  'Front-end developer and founder of 4700 GFX Studios, building responsive web applications with React, Next.js, Tailwind CSS and Supabase. Ships production sites through GitHub and Vercel and is growing into full-stack work with Node.js, Express and PostgreSQL. Three years managing 100+ client accounts and a current legal operations role bring strong habits in accuracy, deadlines and understanding how real users work.';

export const roles = [
  {
    id: 'gfx',
    title: 'Founder & Full-Stack Developer',
    org: '4700 GFX Studios',
    place: 'Miami, FL',
    dates: '2022 – Present',
    start: 2022,
    discipline: 'Development',
    overview:
      'Founded and run a web design and development studio, owning each project from scoping and design through build, deployment and client handoff.',
    bullets: [
      'Founded and run a web design and development studio, owning each project from scoping and design through build, deployment and client handoff.',
      'Design and build responsive web applications with React, Next.js and Tailwind CSS, using Supabase (PostgreSQL, Auth, Storage, row-level security) for data, sign-in and file storage.',
      'Built reusable React component libraries and custom hooks that cut duplicated code across client projects.',
      'Integrate REST APIs for dynamic content, authentication flows and third-party services.',
      'Improve page speed with lazy loading, code splitting and image compression.',
      'Ship production sites through GitHub and Vercel with automated preview and production deployments.',
      "Designed the studio's own design system and is rebuilding the 4700 GFX website on Next.js and Vercel.",
    ],
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Supabase', 'REST APIs', 'Vercel'],
  },
  {
    id: 'sao',
    title: 'Legal Assistant III',
    org: "Miami-Dade State Attorney's Office, Child Support Division (Title IV-D)",
    shortOrg: "State Attorney's Office",
    place: 'Miami, FL',
    dates: 'Feb 2026 – Present',
    start: 2026,
    discipline: 'Legal operations',
    overview:
      'Supports Assistant State Attorneys in the Child Support Division, from document preparation through court filing.',
    bullets: [
      'Support Assistant State Attorneys across 50+ child support cases each week, from document preparation through court filing.',
      'Draft and format motions, then e-file them and submit proposed orders to the court within filing deadlines.',
      'Maintain case records across CORTS, CAMS and Odyssey, keeping case data consistent between systems.',
      'Coordinate schedules, filings and communications between attorneys, court staff and parties.',
      'Handle confidential case information under strict procedural and privacy requirements.',
    ],
    skills: ['Legal documentation', 'E-filing', 'CORTS', 'CAMS', 'Odyssey', 'Case coordination'],
  },
  {
    id: 'foh',
    title: 'Account Manager',
    org: 'FOH Worldwide',
    place: '',
    dates: 'Mar 2023 – Feb 2026',
    start: 2023,
    discipline: 'Business operations',
    overview:
      'Main point of contact for a portfolio of 100+ hospitality accounts, from independent venues to large groups.',
    bullets: [
      'Managed a portfolio of 100+ hospitality accounts, from independent venues to large groups, as the main contact for orders and service.',
      'Entered and maintained customer orders in SAP, keeping order details and delivery timelines accurate.',
      'Resolved account requests by email, from order changes to product and delivery questions.',
      'Partnered with Finance to process returns, credits and account adjustments.',
      'Coordinated with the warehouse on fulfillment and logistics to keep shipments on schedule.',
      'Built detailed account and order reports to support territory planning and client retention.',
    ],
    skills: ['Account management', 'SAP', 'Order management', 'Returns and credits', 'Logistics', 'Reporting'],
  },
];

export const education = [
  { title: 'Associate of Arts, Computer Science', org: 'Miami Dade College', place: 'Miami, FL', dates: 'Starting Fall 2027' },
  { title: 'High School Diploma, Engineering program', org: 'North Miami Senior High', place: 'Miami, FL', dates: '2014' },
];

export const certifications = [
  { title: 'The Complete JavaScript Course', org: 'Udemy', date: 'Dec 2024' },
  { title: 'Introduction to Web Design and Development', org: 'LinkedIn Learning', date: 'Aug 2024' },
  { title: 'React Essential Training', org: 'LinkedIn Learning', date: 'Jan 2024' },
];

export const skillGroups = [
  { name: 'Development', items: ['JavaScript (ES6+)', 'React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Express', 'REST APIs', 'JSON'] },
  { name: 'Data', items: ['SQL', 'PostgreSQL', 'Supabase (Auth, Storage, row-level security)'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'Vercel', 'VS Code', 'Postman', 'npm', 'Figma'] },
  { name: 'Business and legal systems', items: ['SAP', 'CORTS', 'CAMS', 'Odyssey'] },
  { name: 'Operations', items: ['Account management', 'Order management', 'Returns and credits', 'Logistics coordination', 'Operational reporting', 'Legal document preparation', 'E-filing', 'Case coordination'] },
];
