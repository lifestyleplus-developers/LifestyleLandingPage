/**
 * Copy for the About page. The page tells the studio's story as a product
 * being built: sketch → wireframe → code → launch. Edit the words here.
 */

export const SISTER_COMPANY = {
  name: 'Lifestyle+Construction',
  url: 'https://lifestyleplusconstruction.com',
};

export const INTRO = {
  title: 'Every studio has an origin story. Ours is a build log.',
  lead: 'Scroll down and watch an idea turn into software, the same way we did.',
};

export const STAGES = [
  {
    id: 'sketch',
    label: 'Sketch',
    number: '01',
    title: 'It started with a problem, not a pitch.',
    body: [
      'In May 2025, a client came to us with a problem they were stuck on. Our founder had just finished AI engineering, and instead of polishing a CV, started polishing a solution. A small team came together, the whiteboard filled up, and Lifestyle+AI, our very first company, was born.',
    ],
    nameNote: {
      before: 'And the name? It runs in the family. Our sister firm, ',
      after: ', builds the physical things. We build the digital ones, with the same rule: measure twice, ship once.',
    },
  },
  {
    id: 'wireframe',
    label: 'Wireframe',
    number: '02',
    title: 'Lean team. Long attention span.',
    body: [
      "We're small on purpose, so your project never waits in a queue. Before anyone writes a line of code, we sit with your problem until we understand it better than the brief does.",
      'Then our design team turns it into something people genuinely enjoy using.',
    ],
    points: ['Your problem comes first', 'In-house design team', 'No layers between you and the builders'],
  },
  {
    id: 'code',
    label: 'Code',
    number: '03',
    title: 'AI-first, not AI-sprinkled.',
    body: [
      "AI isn't a feature we bolt on at the end. It's how we think from the first line.",
      "We build for founders testing an idea, small businesses ready to level up, and enterprises that want tech to do the heavy lifting. If you want to bring tech into your business, you're our kind of client.",
    ],
  },
  {
    id: 'launch',
    label: 'Launch',
    number: '04',
    title: 'Shipped, smoothly.',
    body: [
      "In about a year and a half we've shipped 8+ projects, from an AI cake designer to hotel operations apps, and our products are live in both India and the Middle East.",
      "Smooth delivery isn't a slogan for us. It's the part we obsess over.",
    ],
  },
];

export const STATS = [
  { value: '8+', label: 'projects shipped' },
  { value: '1.5', label: 'years building' },
  { value: '2', label: 'regions live: India & Middle East' },
];

export const CODE_LINES = [
  [['kw', 'const'], ['tx', ' lifestyleAI = {']],
  [['tx', '  founded: '], ['str', "'May 2025'"], ['tx', ',']],
  [['tx', '  approach: '], ['str', "'AI-first'"], ['tx', ',']],
  [['tx', '  team: '], ['str', "'lean, with in-house design'"], ['tx', ',']],
  [['tx', '  buildsFor: ['], ['str', "'founders'"], ['tx', ', '], ['str', "'small businesses'"], ['tx', ', '], ['str', "'enterprises'"], ['tx', '],']],
  [['tx', '  promise: '], ['str', "'your problem, solved smoothly'"], ['tx', ',']],
  [['tx', '};']],
  [['tx', '']],
  [['fn', 'ship'], ['tx', '(lifestyleAI); '], ['cm', '// ✓ 8+ projects and counting']],
];

export const CTA = {
  title: 'Your idea could be the next build log.',
  lead: 'Start yours in three quick questions.',
};
