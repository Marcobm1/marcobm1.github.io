// Everything personal lives in this one file, so updating your bio,
// links or projects never means touching the page templates.

export const SITE = {
  name: 'Marco Barrera Martín',
  role: 'Cybersecurity engineer moving into AI safety',
  description:
    'Cybersecurity engineer in Seville moving into AI safety. Research on detecting and attributing AI agents, essays and notes.',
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
  `I'm a cybersecurity engineer working in a Security Operations Centre in Seville, where I detect and respond to security incidents. I'm now bringing that defensive mindset to <strong>AI safety</strong>.`,
  `My focus is the independent detection of incidents caused by AI agents: honeypots that can tell when an autonomous agent is on the other side, what gives a honeypot away to an agent, and who is behind it.`,
];

// Currently doing (short, shown under the bio).
export const NOW = [
  "BlueDot Impact's AGI Strategy course",
  'Apart Research sprints on threat modelling and agent attribution',
];

// "Work" section: research, projects and roles. Newest first.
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
    href: 'https://github.com/Marcobm1/apart-agent-attribution-2026',
  },
  {
    title: 'Threat Intelligence & Threat Modelling sprint',
    role: 'Apart Research hackathon',
    when: 'Dec 2026',
    summary: 'Threat intelligence and threat modelling work for the Apart Research sprint.',
    href: 'https://github.com/Marcobm1/apart-threat-intel-2026',
  },
  {
    title: 'Security operations',
    role: 'Cybersecurity engineer · SOC',
    when: '2024 –',
    summary:
      'Incident detection and response, vulnerability analysis, threat intelligence and deployment of EDR and security tooling.',
  },
];

export const EDUCATION = [
  { title: "Master's Degree in Cybersecurity", where: 'Universidad Internacional de La Rioja (UNIR)', when: '2025 – 2026' },
  { title: 'BSc in Computer Engineering', where: 'University of Seville', when: '2020 – 2024' },
];
