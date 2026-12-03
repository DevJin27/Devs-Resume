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
    "Dev Jindal. Nineteen, third year of CS & AI at Newton School of Technology, currently shipping production GenAI at Almabase. Product brain, engineer's hands.",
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
    logoHeight: 30,
    role: 'AI Operations Intern · Jun to Dec 2026',
    systems: [
      {
        title: 'Arlo, a deal workspace with forecasting',
        body:
          'Forecasting built from scratch on live CRM data, and an extraction pipeline that turns call transcripts into deal records. Writes are gated by schema validation and a confidence threshold; anything below goes to a human.',
        out: '150+ hours a week of manual entry removed. Chat latency and routing accuracy up 33%.',
      },
      {
        title: 'Micro-Campaigns, a buyer signal engine',
        body:
          'A web search agent that sweeps 5,000+ organisations a quarter for public signals no one could track by hand, plus thirteen configurable triggers on one pipeline.',
        out: 'About $5,000 a quarter in run cost removed.',
      },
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
    logoHeight: 26,
    role: 'AI Engineer Intern · May to Aug 2025',
    systems: [
      {
        title: 'The interviewer itself',
        body:
          'Fine tuned both the voice model and the chat completion model behind the flagship mock interview product.',
      },
      {
        title: 'Candidate evaluation pipeline',
        body:
          'Scraping, ML scoring and backend APIs end to end, with a human in the loop labeling layer feeding reward models.',
        out: 'Screening efficiency up 32%.',
      },
    ],
    notes: [{ text: '32% faster screening', color: 'o', cls: 'w2' }],
  },
]

export const outside = [
  {
    tag: 'Builder Enablement Program · Almabase',
    title: 'Teaching people in their forties to build with Claude.',
    body:
      "I ran sessions for colleagues who aren't engineers and were perfectly happy in their jobs. They weren't learning because they had to; they were learning because everyone younger around them was building things and they were curious how to get in. We went from zero to shipping small working tools with Claude and the modern stack around it.",
    notes: [{ text: 'for the love of the game', color: 'y', cls: 'o1' }],
  },
  {
    tag: 'Arthakaram · Consulting & Product Club',
    title: 'Head of Research.',
    body:
      "Led market and product research across fintech, edtech and AI for more than ten projects: framing an ambiguous question, structuring the work, and presenting to people who cared about the recommendation rather than the method. It's where I learned to talk to people who don't care about the architecture.",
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
    { cap: 'Top 15, Ignite @ BITS Pilani', text: 'Several hundred startups; seven day bootcamp at BITS Goa.', image: null },
    { cap: 'Arthakaram, research lead', text: 'Ten plus consulting style projects.', image: null },
  ],
}
