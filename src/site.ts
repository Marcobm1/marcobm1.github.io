// Everything personal lives in this one file, so updating your bio,
// links or projects never means touching the page templates.

export const SITE = {
  name: 'Marco Barrera Martín',
  role: 'Cybersecurity · AI Safety',
  description:
    'Cybersecurity engineer in Seville working on AI safety. Research write-ups, essays and notes.',
  location: 'Seville, Spain',

  // Square photo at public/photo.jpg. Set to null to show a monogram instead.
  photo: '/photo.jpg' as string | null,

  // CV at public/cv.pdf. Set to null to hide the CV links.
  cv: '/cv.pdf' as string | null,

  email: 'marcobarreramartin@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/Marcobm1' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/marco-barrera-martin-7671a82a4' },
  ],
};

// Short bio for the home page. Each string is one paragraph.
// Plain HTML is allowed (links, <strong>).
export const BIO = [
  `I'm a cybersecurity engineer working in Seville. I also do independent research in AI safety.`,
  `Currently investigating how AI agents recognise honeypots.`,
];

// Currently doing (short, shown under the bio).
// Leave empty to hide the "Currently" box.
export const NOW: string[] = [];

// "Work" section: research and roles. Newest first.
export const WORK: {
  title: string;
  role: string;
  when: string;
  summary: string;
  href?: string;
}[] = [
  {
    title: 'Honeypot awareness in AI agents',
    role: 'Independent research',
    when: '2026 –',
    summary:
      'Which signals do LLM agents use to recognise a honeypot? Building on the LLM Agent Honeypot (Reworr, 2024).',
  },
  {
    title: 'Agent Attribution sprint',
    role: 'Apart Research hackathon',
    when: 'Dec 2026',
    summary: 'Exploring honeypots that not only detect AI agents but help attribute who controls them.',
  },
  {
    title: 'Threat Intelligence & Threat Modelling sprint',
    role: 'Apart Research hackathon',
    when: 'Dec 2026',
    summary: 'Threat intelligence and threat modelling work for the Apart Research sprint.',
  },
  {
    title: 'Security operations',
    role: 'Cybersecurity engineer · SOC',
    when: '2024 –',
    summary:
      'Incident detection and response, vulnerability analysis, threat intelligence and deployment of EDR and security tooling.',
  },
];

// "Projects" section: public things people can open or run. The first one with
// an image is shown large. Put images in public/projects/ (1680 px wide, .webp).
export const PROJECTS: {
  title: string;
  kind: string;
  when: string;
  summary: string;
  image?: { src: string; alt: string; width: number; height: number };
  links: { label: string; href: string }[];
}[] = [
  {
    title: 'Town Hall',
    kind: 'Python library and web app · Open source',
    when: 'Nov 2026 –',
    summary:
      'A debate room for AI models. Each one answers on its own, then they critique each other and a moderator writes the conclusion. You can step in at any point, or add it to your own agent. The online demo uses scripted replies.',
    image: {
      src: '/projects/townhall.webp',
      alt: 'A finished Town Hall debate about retrying chat messages, with replies from Codex and Claude and a highlighted conclusion.',
      width: 1680,
      height: 974,
    },
    links: [
      { label: 'Try the demo', href: 'https://marcobm1.github.io/townhall/' },
      { label: 'Code', href: 'https://github.com/Marcobm1/townhall' },
    ],
  },
  {
    title: 'Baton',
    kind: 'Self-hosted web app · Open source',
    when: 'Nov 2026 –',
    summary:
      'A shared hub for people who work with several AI agents. Every repository keeps a short status file, and Baton shows them together with the usage left in each AI plan.',
    links: [{ label: 'Code', href: 'https://github.com/Marcobm1/baton' }],
  },
  {
    title: 'AI Safety Web',
    kind: 'Website · Updated daily',
    when: 'Sep 2026 –',
    summary:
      'AI safety news and new papers collected every day, with a hand-picked library and a reading path for newcomers.',
    links: [
      { label: 'Visit', href: 'https://marcobm1.github.io/AiSafetyWeb/' },
      { label: 'Code', href: 'https://github.com/Marcobm1/AiSafetyWeb' },
    ],
  },
];

export const EDUCATION = [
  { title: "Master's Degree in Cybersecurity", where: 'Universidad Internacional de La Rioja (UNIR)', when: '2025 – 2026' },
  { title: 'BSc in Computer Engineering', where: 'University of Seville', when: '2020 – 2024' },
];
