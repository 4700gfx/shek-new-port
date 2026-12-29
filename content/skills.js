// Every skill is tied to where it was used. Keys: gfx (4700 GFX site), tate, shelf, parlay, site (this portfolio),
// studio (4700 GFX client work), sao, foh, ent.
export const sources = [
  { key: 'gfx', label: '4700 GFX site' },
  { key: 'tate', label: 'Tate' },
  { key: 'shelf', label: 'Shelf' },
  { key: 'parlay', label: 'Parlay app' },
  { key: 'site', label: 'This site' },
  { key: 'studio', label: 'Client work' },
];

export const categories = [
  { name: 'Frontend development', note: 'What visitors see and use.', items: [
    ['React', ['gfx', 'tate', 'shelf', 'parlay', 'site']], ['Next.js', ['gfx', 'site']], ['Tailwind CSS', ['tate', 'shelf', 'site']],
    ['HTML5 and CSS3', ['gfx', 'tate', 'shelf', 'site']], ['Responsive layouts', ['gfx', 'tate', 'shelf', 'site']], ['React Router', ['shelf']] ] },
  { name: 'Backend development', note: 'Servers, APIs and sign-in.', items: [
    ['Node.js', ['shelf', 'site']], ['Express', ['shelf']], ['REST APIs', ['shelf', 'studio']], ['Session authentication', ['shelf']],
    ['Password hashing with bcrypt', ['shelf']], ['Next.js API routes', ['gfx', 'site']] ] },
  { name: 'Programming languages', note: 'What the code is written in.', items: [
    ['JavaScript (ES6+)', ['tate', 'shelf', 'parlay', 'site']], ['TypeScript', ['gfx']], ['SQL', ['shelf']], ['HTML and CSS', ['gfx', 'tate', 'shelf', 'site']] ] },
  { name: 'Frameworks and libraries', note: 'The tools inside the code.', items: [
    ['GSAP and ScrollTrigger', ['gfx', 'tate', 'site']], ['Framer Motion', ['tate']], ['Lenis', ['gfx', 'tate']], ['Vite', ['tate', 'shelf']], ['EmailJS', ['tate']], ['Formspree', ['gfx']] ] },
  { name: 'UI/UX and design systems', note: 'How it looks, moves and holds together.', items: [
    ['Design systems', ['gfx', 'site', 'studio']], ['Interface design', ['gfx', 'tate', 'site']], ['Motion design', ['gfx', 'tate', 'site']], ['Figma', ['studio']] ] },
  { name: 'Database technologies', note: 'Where the data lives.', items: [
    ['PostgreSQL', ['shelf']], ['Schema design and constraints', ['shelf']], ['Supabase (Auth, Storage, row-level security)', ['studio', 'site']] ] },
  { name: 'Development tools', note: 'The daily workbench.', items: [
    ['VS Code', ['studio', 'shelf']], ['npm', ['gfx', 'tate', 'shelf', 'site']], ['ESLint', ['tate', 'shelf']], ['Git hooks', ['shelf']], ['Postman', ['shelf']] ] },
  { name: 'Deployment and version control', note: 'How work ships.', items: [
    ['Git', ['gfx', 'tate', 'shelf', 'site']], ['GitHub and pull requests', ['gfx', 'tate', 'shelf', 'site']], ['Vercel', ['gfx', 'site']] ] },
  { name: 'Software architecture', note: 'How the pieces fit.', items: [
    ['Client and server split', ['shelf', 'parlay']], ['Relational data modeling', ['shelf']], ['Static pre-rendering', ['gfx', 'site']],
    ['Server-side form handling', ['gfx', 'site']], ['Component-based architecture', ['gfx', 'tate', 'shelf', 'site', 'studio']], ['Performance (lazy loading, code splitting, image compression)', ['gfx', 'studio']] ] },
];

export const operations = [
  { name: 'Legal operations', where: "Miami-Dade State Attorney's Office", items: ['Case preparation', 'Legal documentation', 'Motions and proposed orders', 'Court e-filing', 'Attorney support', 'Court coordination', 'CORTS, CAMS and Odyssey', 'Confidential records'] },
  { name: 'Business operations', where: 'FOH Worldwide and 4700 GFX Studios', items: ['Account management', 'SAP order management', 'Returns and credits', 'Logistics coordination', 'Operational reporting', 'Client retention', 'Pricing and offers', 'Client discovery'] },
  { name: 'Music and entertainment', where: '4700 Enterprises', items: ['Music production', 'Studio engineering', 'Release distribution', 'Artist project management', 'Digital brand development', 'Business ownership'] },
];
