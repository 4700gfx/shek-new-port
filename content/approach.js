// Draft wording for Shekelton's review.
export const stages = [
  {
    n: '01', name: 'Discovery and research',
    p: 'Start with how the work happens today, before deciding what it should become.',
    ex: [
      ['Legal operations', 'Read the case file and the filing requirements before drafting a motion.'],
      ['Business operations', 'Learn how each account orders and what it needs before entering anything in SAP.'],
      ['Development', 'Study the client’s audience, current site and goals before opening a design file.'],
    ],
  },
  {
    n: '02', name: 'Problem identification',
    p: 'Name the real problem in one sentence, so everyone is solving the same thing.',
    ex: [
      ['Legal operations', 'Spot when the same case data disagrees between two systems.'],
      ['Business operations', 'Trace a late shipment back to the order, the warehouse or the credit that held it up.'],
      ['Development', 'For Tate’s site, the problem was a template that would have flattened her work.'],
    ],
  },
  {
    n: '03', name: 'Strategic planning',
    p: 'Decide the order of work, what depends on what, and what done looks like.',
    ex: [
      ['Legal operations', 'Line up filings against court deadlines across a weekly caseload of 50+ cases.'],
      ['Business operations', 'Plan returns and credits with Finance so the account and the books agree.'],
      ['Development', 'For Shelf, design the five-table database before writing any API code.'],
    ],
  },
  {
    n: '04', name: 'Solution development',
    p: 'Build the smallest version that solves the problem, with reusable parts.',
    ex: [
      ['Legal operations', 'Draft motions and proposed orders that are ready to file the first time.'],
      ['Business operations', 'Build account and order reports that answer the questions people keep asking.'],
      ['Development', 'Build reusable React components and hooks instead of one-off pages.'],
    ],
  },
  {
    n: '05', name: 'Implementation',
    p: 'Ship it into the real workflow, with the people who use it in the loop.',
    ex: [
      ['Legal operations', 'E-file and submit orders, then confirm the record shows them correctly.'],
      ['Business operations', 'Coordinate with the warehouse so the plan becomes a delivered shipment.'],
      ['Development', 'Deploy through GitHub and Vercel with preview links before anything goes live.'],
    ],
  },
  {
    n: '06', name: 'Testing and optimization',
    p: 'Check the result against the goal, then remove what slows it down.',
    ex: [
      ['Legal operations', 'Proofread every document against the case record before it leaves the office.'],
      ['Business operations', 'Confirm order details and delivery dates before the customer has to ask.'],
      ['Development', 'Test pages in a headless browser and cut phone image sizes to 720px copies.'],
    ],
  },
  {
    n: '07', name: 'Continuous improvement',
    p: 'Treat every finished job as input for the next one.',
    ex: [
      ['Legal operations', 'Turn repeated steps into checklists and templates.'],
      ['Business operations', 'Use account history to support territory planning and client retention.'],
      ['Development', 'Run refinement passes after launch, like the Dec 29 fixes on 4700gfx.org.'],
    ],
  },
];

export const principles = [
  ['Accuracy first', 'A filing, an order or a release that has to be redone costs more than doing it carefully once.'],
  ['Know the workflow', 'Good tools come from understanding the people and steps around them.'],
  ['Build to reuse', 'Components, templates and checklists keep quality steady as volume grows.'],
  ['Own it end to end', 'From the first question to the handoff, I stay with the work until it’s done.'],
];
