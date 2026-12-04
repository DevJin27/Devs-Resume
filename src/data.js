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
    "Dev Jindal. 19, built and shipped production GenAI at Almabase; previously an AI Engineer Intern at Fabric. Product brain, engineer's hands.",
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
    role: 'AI GTM Engineer · Jun to Dec 2026',
    bullets: [
      'Owned the **full product lifecycle** for internal AI tools: uncovering team workflows, shaping solutions, building and launching them, then iterating on real usage.',
      'Built **Arlo** from scratch: a deal workspace with **sales forecasting** on live CRM data and a **CRM extraction pipeline** that turns call transcripts into validated deal records with human review for low-confidence fields, removing ==150+ hours a week== of manual entry.',
      'Built **Micro-Campaigns**, a **web search agent** with **13 configurable triggers** for research across ==5,000+ organizations== a quarter, saving ==$5,000 a quarter==.',
      'Also improved **chat latency and intent routing** by ==33%==.',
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
    // Screenshots shown under the text (files live in public/). Append { src, alt } to add more, e.g. a frame from a session.
    shots: [
      {
        src: '/builder-enablement-ping.png',
        alt: 'WhatsApp message asking Dev to take up the next few Builder Enablement sessions',
      },
    ],
    notes: [{ text: 'for the love of the game', color: 'y', cls: 'o1' }],
  },
  {
    tag: 'Arthakaram · Consulting & Product Club',
    title: 'Head of Research.',
    body:
      "Led market and product research across fintech, edtech and AI for 10+ projects: framing an ambiguous question, structuring the work, and presenting to people who cared about the recommendation rather than the method. It's where I learned to talk to people who don't care about the architecture.",
    shots: [],
    notes: [{ text: '10+ projects', color: 'b', cls: 'o2' }],
  },
]

export const projects = [
  {
    name: 'Arlo',
    kind: 'Deal scoring and forecasting',
    body:
      'A deal workspace built from scratch on live CRM data, with an extraction pipeline that turns call transcripts into deal records. Writes are gated by schema validation and a confidence threshold, with human review below it.',
    out: '150+ hrs / week of manual entry removed',
    href: null,
    linkLabel: 'Built at Almabase',
    images: ['/projects/arlo-1.jpg', '/projects/arlo-2.jpg'],
    rotate: 'r1',
  },
  {
    name: 'LoanVati',
    kind: 'Explainable credit risk',
    body:
      'Default prediction paired with a LangGraph agent doing RAG over lending policy, so every decision ships with audit ready reasoning instead of a bare score.',
    out: '0.87 ROC-AUC, real lending data',
    href: 'https://loanvati.vercel.app',
    linkLabel: 'loanvati.vercel.app',
    images: ['/projects/loanvati-1.jpg', '/projects/loanvati-2.jpg'],
    rotate: 'r2',
  },
  {
    name: 'Micro-Campaigns',
    kind: 'A buyer signal engine',
    body:
      'A web search agent that sweeps 5,000+ orgs a quarter for public signals no one could track by hand, plus 13 configurable triggers on one pipeline.',
    out: '$5,000 a quarter saved',
    href: null,
    linkLabel: 'Built at Almabase',
    images: ['/projects/micro-1.jpg', '/projects/micro-2.jpg'],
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
    {
      cap: 'Runner-up, Ghost Ops',
      text: "National strategy competition at Masters' Union, against IIM and top MBA teams.",
      images: ['/beyond/ghost-ops-cert.jpg'],
    },
    {
      cap: 'Top 12, GroundZero 1.0',
      text: "National D2C case competition at Masters' Union.",
      images: ['/beyond/groundzero.jpg'],
    },
    {
      cap: 'Top 15, Ignite @ BITS Pilani',
      text: 'Several hundred startups; 7 day bootcamp at BITS Goa.',
      images: ['/beyond/ignite-1.jpg', '/beyond/ignite-2.jpg', '/beyond/ignite-3.jpg'],
    },
  ],
}
