export const links = [
  { label: 'Resume', href: '/resume.pdf' },
  { label: 'GitHub', href: 'https://github.com/DevJin27' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/dev-jindal-' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/devjindal23' },
]

export const email = 'devjindal2317@gmail.com'

export const sections = [
  { id: 'who', label: 'Who', tab: 't1' },
  { id: 'work', label: 'Work', tab: 't2' },
  { id: 'outside', label: 'Outside', tab: 't3' },
  { id: 'projects', label: 'Projects', tab: 't4' },
  { id: 'beyond', label: 'Beyond', tab: 't5' },
  { id: 'talk', label: 'Say hi', tab: 't6' },
]

export const who = {
  lede:
    "Dev Jindal. 19, shipping production GenAI at Almabase. Product brain, engineer's hands.",
  notes: [
    { text: 'talk to the user first', color: 'y', cls: 'n1' },
    { text: '150 hrs / week back', color: 'p', cls: 'n2' },
    { text: 'ship it, then sit with them', color: 'b', cls: 'n3' },
  ],
}

export const work = [
  {
    org: 'Almabase',
    url: 'https://www.almabase.com/',
    logo: '/logos/almabase-black.png',
    logoHeight: 36,
    role: 'AI Operations Intern · Jun to Dec 2026',
    bullets: [
      'Built **Arlo**, a deal workspace with **sales forecasting** on live CRM data, from scratch.',
      'Built a **CRM extraction pipeline** that turns call transcripts into deal records, gated by **schema validation** and a **confidence threshold** with human review below it.',
      'Removed ==150+ hours a week== of manual entry and improved **chat latency and intent routing** by ==33%==.',
      'Built **Micro-Campaigns**: a **web search agent** over ==5,000+ orgs== a quarter plus **13 configurable triggers**, saving ==$5,000 a quarter==.',
    ],
    notes: [
      { text: 'used every day', color: 'y', cls: 'w1' },
      { text: '$5k / quarter saved', color: 'g', cls: 'w3' },
    ],
  },
  {
    org: 'Fabric',
    url: 'https://fabrichq.ai/',
    logo: '/logos/fabric-black.png',
    logoHeight: 32,
    role: 'AI Engineer Intern · May to Aug 2025',
    bullets: [
      'Fine tuned the **voice model** and the **chat completion model** behind the flagship **mock interview** product.',
      'Built the **candidate evaluation pipeline** end to end: **scraping**, **ML scoring** and **backend APIs**.',
      'Added a **human in the loop labeling layer** feeding **reward models**, and lifted **screening efficiency** by ==32%==.',
    ],
    notes: [{ text: '32% faster screening', color: 'o', cls: 'w2' }],
  },
]

export const outside = [
  {
    tag: 'Builder Enablement Program · Almabase',
    title: 'Teaching people in their 40s to build with Claude.',
    body:
      "I ran sessions for colleagues who aren't engineers and were perfectly happy in their jobs. They weren't learning because they had to; they were learning because everyone younger around them was building things and they were curious how to get in. We went from 0 to shipping small working tools with Claude and the modern stack around it.",
    // Drop a screenshot of the message that asked you to run these sessions into public/ and set this, e.g. '/builder-ping.png'
    shot: null,
    notes: [{ text: 'for the love of the game', color: 'y', cls: 'o1' }],
  },
  {
    tag: 'Arthakaram · Consulting & Product Club',
    title: 'Head of Research.',
    body:
      "Led market and product research across fintech, edtech and AI for 10+ projects: framing an ambiguous question, structuring the work, and presenting to people who cared about the recommendation rather than the method. It's where I learned to talk to people who don't care about the architecture.",
    shot: null,
    notes: [{ text: '10+ projects', color: 'b', cls: 'o2' }],
  },
]

export const projects = [
  {
    name: 'RISE',
    kind: 'An AI mentor for data structures and algorithms',
    body:
      'An agentic loop that reads your submitted code and decides whether to hint, correct or ask a follow up, carrying context across a whole session.',
    out: '500+ concurrent users · 60% cheaper',
    href: 'https://rise-dsa.vercel.app',
    linkLabel: 'rise-dsa.vercel.app',
    image: null,
    slot: 'Snapshot',
    rotate: 'r1',
  },
  {
    name: 'LoanVati',
    kind: 'Explainable credit risk',
    body:
      'Default prediction paired with a LangGraph agent doing RAG over lending policy, so every decision ships with audit ready reasoning instead of a bare score.',
    out: '0.87 ROC-AUC, real lending data',
    href: 'https://loanworthy.vercel.app',
    linkLabel: 'loanworthy.vercel.app',
    image: null,
    slot: 'Snapshot',
    rotate: 'r2',
  },
  {
    name: 'Promptify',
    kind: 'A Chrome extension',
    body:
      'Rewrites your prompt in place before it reaches the model, routed through automation workflows that optimise and dispatch it.',
    out: 'up to 72% better output',
    href: '#',
    linkLabel: 'Chrome Web Store',
    image: null,
    slot: 'Example',
    rotate: 'r3',
  },
]

export const beyond = {
  heading: 'Competing against MBA teams, as an engineer.',
  highlight: 'MBA teams',
  body:
    "I've spent as much time on the commercial side as the technical one, usually against people with far more training in it. It's why I like roles where you talk to the customer before you open the editor.",
  note: { text: 'judged by IIM panels', color: 'l', cls: 'b1' },
  wins: [
    { cap: 'Runner-up, Ghost Ops', text: 'National strategy competition, against IIM and top MBA teams.', image: null },
    { cap: 'Top 12, GroundZero 1.0', text: 'National D2C case competition.', image: null },
    { cap: 'Top 15, Ignite @ BITS Pilani', text: 'Several hundred startups; 7 day bootcamp at BITS Goa.', image: null },
    { cap: 'Arthakaram, research lead', text: '10+ consulting style projects.', image: null },
  ],
}
