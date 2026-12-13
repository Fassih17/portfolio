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
  /** Path under /public, e.g. "/assets/signverse/home.webp". null shows a placeholder. */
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
    text: 'Open to junior roles and freelance work',
  },

  /** Your suggested line was "I build digital experiences across mobile and web." It is kept here if you prefer it. */
  headline: 'I build mobile apps and websites, from first screen to production.',
  intro:
    'I’m a Software Engineering student at COMSATS University Islamabad. I build Flutter apps with Firebase, and React websites that hold up in production. Right now I’m building SignVerse, an assistive communication app for deaf and non-speaking users.',

  /** Quick facts under the hero, so a recruiter gets the picture in 10 seconds. */
  now: [
    { label: 'Interning', value: 'Mobile developer, NESCOM Technologies' },
    { label: 'Building', value: 'SignVerse, my final-year project' },
    { label: 'Studying', value: 'BS Software Engineering, COMSATS ’27' },
  ],

  contact: {
    email: 'syedfassihurrehmanshah786@gmail.com',
    /** International format, digits only, for wa.me links. */
    whatsapp: '923115940873',
    whatsappDisplay: '+92 311 5940873',
    linkedin: 'https://www.linkedin.com/in/fassih-shah-4746a3373/',
    /** Add your GitHub profile URL. While null, GitHub links are hidden. */
    github: null as string | null,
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
    'I care about interfaces people can actually use. SignVerse, my final-year project, is built for people who are deaf, hard of hearing or non-speaking, and it has taught me that accessibility is a design constraint from the first screen, not a checklist at the end.',
  ],
  focus: [
    { title: 'Mobile apps', body: 'Cross-platform Flutter apps with Firebase auth, Firestore data and clean, responsive UI.' },
    { title: 'Websites & web apps', body: 'React front ends, REST and real-time integrations, and getting them deployed properly.' },
    { title: 'Interface design', body: 'User flows, layout and visual hierarchy, with accessibility considered from the start.' },
  ],
}

/** No percentages or progress bars, just what I use. */
export const skills = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Android development', 'Wear OS (in progress)'] },
  { group: 'Web', items: ['React', 'JavaScript', 'HTML & CSS', 'Responsive layouts'] },
  { group: 'Backend & data', items: ['Firebase', 'Cloud Firestore', 'SQL / MySQL', 'REST APIs', 'Node.js & Express', 'Socket.IO'] },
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

export const signverse = {
  title: 'SignVerse',
  tagline: 'Two-way communication for deaf, hard-of-hearing and non-speaking people, on phone and watch.',
  category: 'Final-year project, Flutter and Wear OS',
  status: 'In development, due 2027',
  role: 'Sole developer: design, Flutter app, Firebase and Wear OS companion',
  tech: ['Flutter', 'Dart', 'Firebase', 'Speech-to-text', 'Text-to-speech', 'Wear OS'],
  problem:
    'Everyday conversations, at a pharmacy counter, a classroom or a bus stop, assume both people can speak and hear. Deaf and non-speaking people often fall back on typing into a notes app and handing the phone over, which is slow and one-directional, and there is no quick way to call for help.',
  users: [
    'Deaf and hard-of-hearing people who need to follow spoken conversation',
    'Non-speaking people who need their words spoken aloud',
    'Hearing people talking with them, who shouldn’t need to install anything',
    'Urdu and English speakers in Pakistan',
  ],
  solution:
    'One app that brings every way of communicating together: speech to text, text to speech, English ↔ Urdu translation, quick phrases and a sign-language avatar, all one tap from a communication hub. An SOS button sits in the middle of the navigation, and a Wear OS companion can raise an alert from the wrist.',
  /** Update each status honestly as you build. 'done' shows as "Working". */
  features: [
    { name: 'Speech-to-text', status: 'done' as FeatureStatus },
    { name: 'Text-to-speech', status: 'in-progress' as FeatureStatus },
    { name: 'English ↔ Urdu translation', status: 'in-progress' as FeatureStatus },
    { name: 'Quick phrases', status: 'in-progress' as FeatureStatus },
    { name: 'Sign-in and user profiles (Firebase)', status: 'in-progress' as FeatureStatus },
    { name: 'SOS alerts, phone and watch', status: 'in-progress' as FeatureStatus },
    { name: 'Wear OS companion and phone link', status: 'in-progress' as FeatureStatus },
    { name: 'Text-to-sign 3D avatar', status: 'in-progress' as FeatureStatus },
    { name: 'Urdu sign-language recognition (camera)', status: 'research' as FeatureStatus },
  ],
  /** Design decisions, taken from the screens shown above. */
  decisions: [
    { title: 'Every mode one tap away', body: 'The communication hub lists each way to talk, sign, speak, type or translate, as a large card with a plain description, so nobody has to learn a menu first.' },
    { title: 'SOS always in reach', body: 'A red SOS button sits at the centre of the bottom navigation on every screen, and the same action is the largest control on the watch.' },
    { title: 'Honest device states', body: 'The smartwatch screen says plainly when no watch is paired and only shows battery and device details once a real connection exists.' },
    { title: 'Friendly, not clinical', body: 'A soft lavender palette and a small assistant character keep an assistive tool feeling approachable rather than medical.' },
  ],
  screens: [
    { src: '/assets/signverse/hub.webp', alt: 'SignVerse communication hub listing sign recognition, 3D sign avatar and two-way communication', hint: '', ratio: '540 / 876', position: 'top' },
    { src: '/assets/signverse/speak.webp', alt: 'SignVerse home screen with speech converted to the text “hi how are you”', hint: '', ratio: '540 / 876', position: 'top' },
    { src: '/assets/signverse/features.webp', alt: 'SignVerse home screen listing all communication modes', hint: '', ratio: '540 / 876', position: 'top' },
    { src: '/assets/signverse/smartwatch.webp', alt: 'SignVerse smartwatch screen showing pairing status', hint: '', ratio: '540 / 876', position: 'top' },
  ] as Asset[],
  watch: { src: '/assets/signverse/watch-screen.webp', alt: 'SignVerse Wear OS companion running on a smartwatch: phone paired status and a large SOS button', hint: '', ratio: '1 / 1' } as Asset,
  watchText:
    'The Wear OS companion runs on a real watch. It shows the phone connection status and puts a large SOS button on the wrist that alerts the paired phone. Linking it fully to the phone app is in progress.',
  next: [
    'Finish the phone-to-watch link so SOS alerts reach the phone end to end',
    'Train and evaluate an Urdu sign-language recognition model',
    'Test the conversation flow with deaf and non-speaking users',
  ],
  links: [] as { label: string; href: string }[],
}

export const projects: Project[] = [
  {
    slug: 'mashvira',
    title: 'Mashvira Law House',
    category: 'Legal platform, internship',
    role: 'Sole developer, NESCOM Technologies internship',
    status: 'Built 2026',
    summary:
      'A legal practice platform for a law firm: a client portal, lawyer dashboard and admin panel on one Express API with role-based access. It manages cases, hearings and assignments, analyses uploaded documents, flags urgent cases, records document hashes on a blockchain, with a RAG chatbot for legal questions. A Flutter mobile app sits alongside it.',
    tech: ['React', 'Express.js', 'MySQL', 'FastAPI', 'spaCy', 'scikit-learn', 'LangChain', 'ethers.js', 'Solidity', 'Flutter'],
    cover: { src: null, alt: 'Mashvira Law House screens', hint: '/assets/mashvira/cover.webp — 2:1, e.g. web dashboard + app screens', ratio: '2 / 1' },
    links: [],
  },
  {
    slug: 'hauling-chat',
    title: 'Rapid Speed Hauling',
    category: 'Website and live chat, freelance',
    role: 'Front end, back end and real-time chat',
    status: 'Deployed to production',
    summary:
      'The website for Rapid Speed Hauling, a U.S. auto-transport company, with a multi-step quote form and a live support chat. I built the React front end, the Node.js and Express back end, and the chat with Socket.IO and MySQL, then deployed it on a Linux server behind Nginx with SSL.',
    tech: ['React', 'Node.js', 'Express', 'Socket.IO', 'MySQL', 'Nginx', 'SSL'],
    cover: { src: '/assets/hauling/chat.webp', alt: 'Rapid Speed Hauling home page with the live support chat open beside the quote form', hint: '', ratio: '2 / 1', position: 'center' },
    links: [{ label: 'Visit live site', href: 'https://rapidspeedhauling.com/' }],
  },
]

/** Architecture diagram for Mashvira Law House, redrawn from your system diagram. Edit labels here. */
export const mashviraArchitecture = {
  title: 'Mashvira Law House architecture',
  intro: 'A React web app talks to one Express API, which routes each request to the right service by role.',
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
        { name: 'Document analysis', detail: 'FastAPI, Tesseract, spaCy' },
        { name: 'Urgency detection', detail: 'scikit-learn' },
        { name: 'Blockchain integrity', detail: 'ethers.js' },
        { name: 'RAG legal chatbot', detail: 'LangChain' },
        { name: 'Learning and internship', detail: 'Phase 2', planned: true },
      ],
    },
    {
      name: 'Data and external services',
      tone: 'cyan',
      nodes: [
        { name: 'MySQL', detail: 'Users, roles, cases, assignments' },
        { name: 'Document storage', detail: 'Uploaded files' },
        { name: 'FAISS or ChromaDB', detail: 'Vector search for the chatbot' },
        { name: 'Solidity smart contract', detail: 'Hardhat' },
        { name: 'Google Sign-In', detail: 'OAuth' },
        { name: 'LLM', detail: 'To be decided', planned: true },
      ],
    },
  ] as { name: string; tone: 'blue' | 'neutral' | 'violet' | 'cyan'; nodes: { name: string; detail?: string; planned?: boolean }[] }[],
  flows: [
    'Uploaded documents are read by the analysis service; the extracted text feeds urgency detection, which flags urgent cases in MySQL.',
    'Case records are hashed and stored on a Solidity smart contract through ethers.js, so documents can be verified later.',
    'The legal chatbot retrieves relevant passages from a vector store and passes them to a language model to generate answers.',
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
    role: 'Android / Mobile App Development Intern',
    org: 'NESCOM Technologies',
    dates: 'Jul 2026 – Dec 2026',
    points: [
      'Developed the Mashvira Law House mobile app in Flutter and Dart as its sole developer.',
      'Implemented the app’s functionality and user-facing screens.',
      'Tested and debugged the app to improve its usability.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    org: 'Rapid Speed Hauling',
    dates: '', // TODO: add dates, e.g. "2026"
    link: { label: 'rapidspeedhauling.com', href: 'https://rapidspeedhauling.com/' },
    points: [
      'Built the company’s website in React, including a multi-step quote form.',
      'Developed the Node.js and Express back end and a real-time support chat with Socket.IO and MySQL.',
      'Deployed it to production on a Linux server with Nginx and SSL.',
    ],
  },
  {
    role: 'Marketing Intern',
    org: 'HR Consultants',
    dates: 'Jun 2025 – Aug 2025',
    points: [
      'Supported marketing activities and day-to-day coordination.',
      'Worked with the team and built communication and organisational skills.',
    ],
  },
  {
    role: 'General Manager',
    org: 'COMSATS Heritage Society',
    dates: '', // TODO: add tenure, e.g. "2025 – 2026"
    points: [
      'Helped organise university events and coordinate the society’s activities.',
    ],
  },
]

export const education = {
  degree: 'BS Software Engineering',
  school: 'COMSATS University Islamabad',
  detail: '7th semester, expected to graduate June 2027',
}

export const design = {
  intro:
    'I design in Figma before I build: who is using it and what they need to get done, then the flow, then wireframes and prototypes, then the screens.',
  process: [
    { title: 'Understand', body: 'Who uses it, in what situation, and what they are trying to finish.' },
    { title: 'Map the flow', body: 'Sketch the steps end to end before any screen gets detail.' },
    { title: 'Wireframe & prototype', body: 'Figma wireframes to settle hierarchy, then a clickable prototype to test the flow.' },
    { title: 'Build & refine', body: 'Implement responsively, then adjust from real use.' },
  ],
  /** Replace with your own design work: flows, wireframes, final UI. */
  gallery: [
    { src: '/assets/signverse/sign-in.webp', alt: 'SignVerse sign-in screen, designed in Figma and built in Flutter', hint: '', ratio: '4 / 3', fit: 'contain' },
    { src: null, alt: 'SignVerse user flow (Figma)', hint: '/assets/design/signverse-flow.webp', ratio: '4 / 3' },
    { src: null, alt: 'Wireframes (Figma)', hint: '/assets/design/wireframes.webp', ratio: '4 / 3' },
    { src: null, alt: 'Interface detail', hint: '/assets/design/ui-detail.webp', ratio: '4 / 3' },
  ] as Asset[],
}
