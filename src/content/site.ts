/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to update the portfolio.
 *  Every string, link, status and asset path lives here.
 *
 *  Asset paths point into /public. To replace a placeholder,
 *  drop the file at that path and set `src` (it is `null` while
 *  the placeholder is shown).
 * ─────────────────────────────────────────────────────────────
 */

/** Resolves a /public path against the deploy base, so images work at a domain root or in a sub-folder. */
export const withBase = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')

export type FeatureStatus = 'done' | 'in-progress' | 'planned' | 'research'

export const statusLabel: Record<FeatureStatus, string> = {
  done: 'Working',
  'in-progress': 'In progress',
  planned: 'Planned',
  research: 'In research',
}

export type Asset = {
  /** Path under /public, e.g. "/assets/mashvira/cover.webp". null hides the slot. */
  src: string | null
  alt: string
  /** Shown inside the placeholder so you know which file to add. */
  hint: string
  /** Width / height ratio, used to reserve space and avoid layout shift. */
  ratio?: string
  /** 'contain' shows the whole image on a soft background instead of cropping it. */
  fit?: 'cover' | 'contain'
  /** CSS object-position, e.g. 'top' or 'right'. */
  position?: string
}

export const site = {
  name: 'Fassih Shah',
  fullName: 'Syed Fassih-ur-Rehman Shah',
  role: 'Flutter & web developer',
  location: 'Based in Pakistan, open to remote work',
  /** Set to your deployed domain (no trailing slash). Also update public/sitemap.xml, robots.txt and index.html. */
  url: 'https://fassihshah.vercel.app',

  /** Availability badge. You control it; it never claims to be live. */
  availability: {
    show: true,
    text: 'Available part-time for junior roles and freelance work',
  },

  /** Your suggested line was "I build digital experiences across mobile and web." It is kept here if you prefer it. */
  headline: 'I build mobile apps and websites, from first screen to production.',
  intro:
    'I’m a Software Engineering student at COMSATS University Islamabad. I build Flutter apps and React web apps that hold up in production. Right now I’m building Mashvira Law House, my final-year project: a legal case management platform for clients, lawyers and admins.',

  /** Quick facts under the hero, so a recruiter gets the picture in 10 seconds. */
  now: [
    { label: 'Final-year project', value: 'Mashvira Law House, legal case platform' },
    { label: 'Freelance', value: 'Rapid Speed Hauling website, live' },
    { label: 'Studying', value: 'BS Software Engineering, COMSATS ’27' },
  ],

  contact: {
    email: 'syedfassihurrehmanshah786@gmail.com',
    /** International format, digits only, for wa.me links. */
    whatsapp: '923115940873',
    whatsappDisplay: '+92 311 5940873',
    linkedin: 'https://www.linkedin.com/in/fassih-shah-4746a3373/',
    /** Add your GitHub profile URL. While null, GitHub links are hidden. */
    github: 'https://github.com/Fassih17' as string | null,
  },

  /**
   * CV. Put your PDF at public/cv/Fassih-Shah-CV.pdf and set available: true.
   * While false, the button says "Request CV" and opens an email instead of a broken download.
   */
  cv: {
    path: '/cv/Fassih-Shah-CV.pdf',
    available: true,
  },

  /** true shows labelled boxes where images are missing. false (live site) hides them. Always shown in `npm run dev`. */
  showPlaceholderHints: false,

  headshot: {
    src: '/assets/headshot.webp',
    alt: 'Portrait of Fassih Shah',
    hint: '/assets/headshot.webp — square, 800×800',
    ratio: '1 / 1',
  } as Asset,
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I study Software Engineering at COMSATS University Islamabad. I’m in my 7th semester and expect to graduate in June 2027. Most of my work is in mobile: Flutter and Dart on the front end, Firebase behind it, and native Android when a project needs it.',
    'I also build for the web. As a freelancer for Rapid Speed Hauling, a U.S. auto-transport company, I built the website front end, the Node.js back end and a live support chat, then deployed it on a Linux server with Nginx and SSL. Seeing something run in front of real customers teaches me more than any assignment does.',
    'I care about interfaces people can actually use. On Mashvira Law House I designed three portals around one case, so a client, an admin and a lawyer each see only what they need, and every step of a case is visible to the person waiting on it.',
  ],
  focus: [
    { title: 'Mobile apps', body: 'Cross-platform Flutter apps with Firebase auth, Firestore data and clean, responsive UI.' },
    { title: 'Websites & web apps', body: 'React front ends, REST and real-time integrations, and getting them deployed properly.' },
    { title: 'Interface design', body: 'User flows, layout and visual hierarchy, designed in Figma before I build.' },
  ],
}

/** No percentages or progress bars, just what I use. */
export const skills = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Android development'] },
  { group: 'Web', items: ['React', 'JavaScript', 'HTML & CSS', 'Responsive layouts'] },
  { group: 'Backend & data', items: ['Node.js & Express', 'REST APIs', 'Role-based access', 'SQL / MySQL', 'Socket.IO', 'Firebase'] },
  { group: 'Languages', items: ['Dart', 'Python', 'Java', 'C++', 'SQL'] },
  { group: 'Design', items: ['Figma', 'Wireframing', 'Prototyping', 'UI/UX design', 'User-centred design', 'Visual hierarchy'] },
  { group: 'Tools & practice', items: ['Git & GitHub', 'Debugging', 'Testing', 'Linux servers', 'Nginx & SSL setup'] },
]

export type Project = {
  slug: string
  title: string
  category: string
  role: string
  status: string
  summary: string
  tech: string[]
  cover: Asset
  links: { label: string; href: string }[]
  note?: string
}

/** Flagship case study. Everything here is shown in the demo video or the architecture diagram. */
export const mashvira = {
  title: 'Mashvira Law House',
  tagline: 'Legal case management for clients, lawyers and admins, from submitting a case to its final hearing.',
  category: 'Legal case management platform',
  status: 'In progress, final-year project',
  role: 'Sole developer: design, React portals, Express API and MySQL database',
  tech: ['React', 'Express.js', 'MySQL'],
  cover: { src: '/assets/mashvira/demo-poster.webp', alt: 'Mashvira Law House home page: “Your Legal Matter, Our Priority”', hint: '', ratio: '1440 / 562' } as Asset,
  video: {
    src: '/assets/mashvira/demo.mp4',
    poster: '/assets/mashvira/demo-poster.webp',
    ratio: '1440 / 562',
    caption: 'One case from start to finish in the running web app, sped up 1.5×.',
  },
  /** Start times in seconds within demo.mp4. */
  chapters: [
    { label: 'The website', t: 0 },
    { label: 'Client submits a case', t: 16.4 },
    { label: 'Tracking and payments', t: 24.03 },
    { label: 'Admin review', t: 29.4 },
    { label: 'Lawyer portal', t: 50.03 },
    { label: 'Paying the fee', t: 53.4 },
    { label: 'Case goes active', t: 70.17 },
  ],
  problem:
    'People with a legal problem often don’t know which advocate to trust, what it will cost, or what is happening with their case once they hand over their papers. Firms juggle intake, lawyer assignment, hearings and fees across phone calls and paper files.',
  solution:
    'One platform with three portals built around each case. Clients submit and track cases and pay a flat consultation fee online. Admins review each case, set its urgency and assign a verified lawyer. Lawyers schedule hearings, post updates and close cases, and every step notifies the people waiting on it.',
  portals: [
    {
      name: 'Client portal',
      items: [
        'Submit a case in three guided steps, with the documents each case type needs',
        'Track every milestone of a case',
        'Pay the consultation fee online and keep receipts',
        'Get notified whenever something changes',
      ],
    },
    {
      name: 'Admin panel',
      items: [
        'Review new cases, set urgency, approve or reject',
        'Assign a verified lawyer to each case',
        'Verify lawyers’ Bar Council credentials',
        'See every payment in one ledger',
      ],
    },
    {
      name: 'Lawyer dashboard',
      items: [
        'See assigned and active cases at a glance',
        'Schedule hearings and post updates for the client',
        'Keep case documents and a timeline in one place',
        'Close a case once the matter is resolved',
      ],
    },
  ],
  /** The stages a case moves through, as shown in the case timeline. */
  journey: [
    { name: 'Submitted', body: 'The client picks a case type, describes the matter and uploads documents.' },
    { name: 'Approved', body: 'An admin reviews it, sets its urgency and assigns a verified lawyer.' },
    { name: 'Awaiting payment', body: 'The client pays the flat consultation fee and gets a receipt.' },
    { name: 'Active', body: 'The lawyer schedules hearings and posts updates the client can follow.' },
    { name: 'Closed', body: 'The lawyer records the outcome and closes the case.' },
  ],
  decisions: [
    { title: 'One sign-in, three roles', body: 'A single sign-in screen with Client, Lawyer and Admin tabs. Each role lands in its own portal and sees only what it needs, enforced by role-based access in the API.' },
    { title: 'Guided case intake', body: 'Submitting a case is split into three steps, case type, details and documents, then review, and lists the documents each case type needs, so cases arrive complete.' },
    { title: 'Only verified lawyers', body: 'Lawyers register with their Bar Council credentials, and an admin approves them before they can be assigned to a case.' },
    { title: 'No surprise fees', body: 'The flat consultation fee is shown up front. Clients pay by JazzCash, easypaisa, bank transfer or card through a sandbox gateway and get a receipt.' },
  ],
  next: [
    'Build the AI services: document analysis, urgency detection and the legal chatbot',
    'Add blockchain verification of case documents',
    'Connect a live payment gateway in place of the sandbox',
    'Build phase 2: learning and internship features',
  ],
  links: [] as { label: string; href: string }[],
}

export const projects: Project[] = [
  {
    slug: 'hauling-chat',
    title: 'Rapid Speed Hauling',
    category: 'Website and live chat, freelance',
    role: 'Front end, back end and real-time chat',
    status: 'Deployed to production',
    summary:
      'The website for Rapid Speed Hauling, a U.S. auto-transport company, with a multi-step quote form and a live support chat. I built the React and TypeScript front end, the Node.js and Express back end, the chat with Socket.IO and MySQL, and an admin-only panel where the client reads customer messages, then deployed it on a Linux server behind Nginx with SSL.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Socket.IO', 'MySQL', 'Nginx', 'SSL'],
    cover: { src: '/assets/hauling/chat.webp', alt: 'Rapid Speed Hauling home page with the live support chat open beside the quote form', hint: '', ratio: '2 / 1', position: 'center' },
    links: [{ label: 'Visit live site', href: 'https://rapidspeedhauling.com/' }],
  },
]

/** Architecture diagram for Mashvira Law House, redrawn from your system diagram. Edit labels here. */
export const mashviraArchitecture = {
  title: 'Mashvira Law House architecture',
  intro: 'A React web app talks to one Express API, which routes each request to the right service by role. The web app, API and database are built; the AI and blockchain services are designed and planned next.',
  fullDiagram: '/assets/mashvira/architecture.webp',
  layers: [
    {
      name: 'React.js web app',
      tone: 'blue',
      nodes: [
        { name: 'Client portal' },
        { name: 'Lawyer dashboard' },
        { name: 'Admin panel' },
      ],
    },
    {
      name: 'API',
      tone: 'neutral',
      nodes: [{ name: 'Express.js REST API', detail: 'Role-based access control, HTTPS and live updates' }],
    },
    {
      name: 'Application and AI services',
      tone: 'violet',
      nodes: [
        { name: 'Authentication', detail: 'Login and roles' },
        { name: 'Cases, hearings and notifications' },
        { name: 'Assignment, verification and reports' },
        { name: 'Document analysis', detail: 'FastAPI, Tesseract, spaCy', planned: true },
        { name: 'Urgency detection', detail: 'scikit-learn', planned: true },
        { name: 'Blockchain integrity', detail: 'ethers.js', planned: true },
        { name: 'RAG legal chatbot', detail: 'LangChain', planned: true },
        { name: 'Learning and internship', detail: 'Phase 2', planned: true },
      ],
    },
    {
      name: 'Data and external services',
      tone: 'cyan',
      nodes: [
        { name: 'MySQL', detail: 'Users, roles, cases, assignments' },
        { name: 'Document storage', detail: 'Uploaded files' },
        { name: 'FAISS or ChromaDB', detail: 'Vector search for the chatbot', planned: true },
        { name: 'Solidity smart contract', detail: 'Hardhat', planned: true },
        { name: 'Google Sign-In', detail: 'OAuth', planned: true },
        { name: 'LLM', detail: 'To be decided', planned: true },
      ],
    },
  ] as { name: string; tone: 'blue' | 'neutral' | 'violet' | 'cyan'; nodes: { name: string; detail?: string; planned?: boolean }[] }[],
  flows: [
    'Built: each portal calls the Express API, which checks the user’s role and reads or writes cases, assignments, hearings and payments in MySQL.',
    'Planned: uploaded documents will be read by the analysis service, and the extracted text will feed urgency detection to flag urgent cases.',
    'Planned: case records will be hashed and stored on a Solidity smart contract, so documents can be verified later.',
    'Planned: the legal chatbot will retrieve relevant passages from a vector store and pass them to a language model.',
  ],
}

/** Add more projects here. Leave the array empty to hide the block. */
export const moreProjects: Project[] = []

export const experience: {
  role: string
  org: string
  dates: string
  link?: { label: string; href: string }
  points: string[]
}[] = [
  {
    role: 'Freelance Web Developer',
    org: 'Rapid Speed Hauling',
    dates: 'Oct 2026 – Dec 2026',
    link: { label: 'rapidspeedhauling.com', href: 'https://rapidspeedhauling.com/' },
    points: [
      'Built the company’s 8-page website in React and TypeScript, including a 3-step quote form.',
      'Developed the Node.js and Express back end and a real-time support chat with Socket.IO and MySQL.',
      'Built an admin-only panel where the client signs in to read customer chat messages.',
      'Deployed it to production on a Linux server with Nginx and SSL.',
    ],
  },
  {
    role: 'Android Developer Intern',
    org: 'National Development Complex (NESCOM)',
    dates: 'Jul 2026 – Sep 2026',
    points: [
      'Developed the Flutter and Dart mobile app for Mashvira Law House, the mobile companion to the web platform I’m building as my final-year project.',
      'Implemented the app’s screens and features, and tested and debugged it to improve usability.',
    ],
  },
  {
    role: 'General Manager',
    org: 'COMSATS Heritage Society',
    dates: '2026 – 2027',
    points: ['Organise university events and coordinate the society’s activities.'],
  },
  {
    role: 'Marketing Intern',
    org: 'HR Consultants',
    dates: 'Jun 2025 – Aug 2025',
    points: ['Supported marketing activities and day-to-day team coordination.'],
  },
]

export const education = {
  degree: 'BS Software Engineering',
  school: 'COMSATS University Islamabad',
  detail: '7th semester, expected to graduate June 2027',
}
