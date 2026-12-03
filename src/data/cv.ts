/**
 * ============================================================
 *  EDIT THIS FILE: it is the only place the CV content lives.
 *  The island, the modals and the /cv page all read from it.
 * ============================================================
 */

export type SectionId =
  | 'about'
  | 'education'
  | 'certificates'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'contact';
export type ModalId = SectionId;

export type Link = { label: string; url: string };

export const cv = {
  name: 'Sherly Anjelina',
  nickname: 'Sherly',
  title: 'Front End Developer',
  location: 'Jakarta, Indonesia',

  /** Intro screen text. */
  tagline:
    'Front-end developer building fast, real-time web apps with Angular and other modern frameworks, and always curious about the next tool to learn.',

  /** Mochi the sky cat. */
  guide: [
    "Meow~ Welcome to Sherly's sky island! I'm Mochi, the keeper of this place.",
    'Walk up to any building and press E (or tap it) to step inside. Seven places hold her story.',
    'Press M to fast travel and Q to open your quest log. Visit everywhere to reach LV 7!',
  ],
  welcomeBack:
    "Welcome back to Sherly's Sky Island. Your progress is right where you left it.",

  /** Luma the fairy. */
  fairy: [
    "Hi hi! I'm Luma, the island fairy. Sherly asked me to keep an eye on the castle.",
    'Fun fact: Sherly learned HTML, CSS and JavaScript in just two months, and turned it into a career.',
    'Psst... the castle holds her biggest story: contributing heavily to the front end of OCA Interaction at Telkom Indonesia.',
  ],

  about: {
    paragraphs: [
      'Front-end developer with over seven years of experience building responsive, real-time web applications with Angular as my strongest framework, alongside React.js, Next.js and Vue.js. I have been a key front-end contributor to OCA Interaction, an omnichannel CRM platform at Telkom Indonesia.',
      'I learn new frameworks and tools quickly, and I enjoy turning complex product requirements into fast, accessible and well-structured interfaces, and I work comfortably across design, backend and product teams to ship features that people actually use.',
    ],
    rows: [
      { label: 'Class', value: 'Front End Developer' },
      { label: 'Location', value: 'Jakarta, Indonesia' },
      { label: 'Work style', value: 'Hybrid' },
    ],
    stats: [
      { value: '7+', label: 'Years building web apps' },
      { value: '2', label: 'Companies' },
      { value: '4+', label: 'Frameworks, Angular is my strongest' },
    ],
    specialties: [
      'Angular',
      'Next.js',
      'Fast learner',
      'Real-time apps',
      'CRM',
      'Omnichannel chat',
      'Dashboards',
      'SDKs',
      'Company profiles',
    ],
  },

  education: [
    {
      school: 'Esa Unggul University',
      degree: "Bachelor's Degree, Information Technology",
      period: '2020 - 2024',
      notes:
        'Graduated with a GPA of 3.76 while working full-time as a front-end developer.',
      links: [
        {
          label: 'Verify on PDDikti',
          url: 'https://pddikti.kemdiktisaintek.go.id/detail-mahasiswa/xF-X5Fy7kxzB7RHuseRgs8WXHGSj0EH7-H7fCc8DxNgImByI1alRyMFPMfnbGoIvwZohHQ==',
        },
      ],
    },
    {
      school: 'SMA Negeri 3 Kota Jambi',
      degree: 'Senior High School, Natural Sciences (IPA)',
      period: '2017 - 2019',
    },
  ] as {
    school: string;
    degree: string;
    period: string;
    notes?: string;
    links?: Link[];
  }[],

  certificates: [
    {
      title: 'Intro to Programming, Information Technology',
      issuer: 'Hacktiv8 Indonesia',
      period: 'Jun - Aug 2019',
      description:
        'An intensive two-month bootcamp covering HTML, CSS and JavaScript fundamentals. Capped with a final project: a two-player arithmetic game built from scratch.',
      image: '/images/hacktiv8-certificate.jpg',
      imageAlt:
        'Hacktiv8 Indonesia course completion certificate for Sherly Anjelina',
      links: [
        {
          label: 'Play the final project',
          url: 'https://sherlylina.github.io/Project-INPG-HACKTIV8/',
        },
      ],
    },
    {
      title: 'React.js',
      issuer: 'Udemy',
      period: 'Online course',
      description:
        'Component architecture, hooks, state management and building production-ready React applications.',
    },
    {
      title: 'Angular',
      issuer: 'Udemy',
      period: 'Online course',
      description:
        'Modules, services, RxJS and routing for scalable single-page applications.',
    },
    {
      title: 'Next.js',
      issuer: 'Udemy',
      period: 'Online course',
      description:
        'Reactive components, the Next.js ecosystem and building interactive interfaces.',
    },
    {
      title: 'Progressive Web Apps',
      issuer: 'Udemy',
      period: 'Online course',
      description:
        'Service workers, offline support, caching strategies and installable web apps.',
    },
    {
      title: 'Vue.js',
      issuer: 'Udemy',
      period: 'Online course',
      description:
        'Reactive components, the Vue ecosystem and building interactive interfaces.',
    },
  ] as {
    title: string;
    issuer: string;
    period: string;
    description: string;
    image?: string;
    imageAlt?: string;
    links?: Link[];
  }[],

  experience: [
    {
      role: 'Middle Frontend Developer',
      company: 'Omni Communication Assistant (OCA), Telkom Indonesia',
      period: 'May 2021 - Present',
      location: 'Central Jakarta, Indonesia · Hybrid',
      meta: 'Joined as Frontend Developer (May 2021), promoted to Middle Frontend Developer (May 2023).',
      bullets: [
        "Key front-end contributor for OCA Interaction, an interactive CRM and CPaaS omnichannel platform, helping grow it from scratch into one of Telkom's most active products (rank S).",
        'Build real-time chat and notification features with Angular, Socket.IO and Pusher, keeping conversations in sync across agents and channels.',
        "Developed the user Dashboard in Angular, plus a Live Chat widget and an embeddable SDK in React.js for customers' own websites.",
        'Collaborate daily with UI/UX designers, backend engineers and other product teams to plan, review and ship releases.',
      ],
      tags: [
        'Angular',
        'React.js',
        'TypeScript',
        'Socket.IO',
        'Pusher',
        'CPaaS',
        'Real-time',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'PT Redbuzz Mediatama (software house)',
      period: 'Aug 2019 - May 2021',
      location: 'West Jakarta, Indonesia · On-site',
      bullets: [
        'Designed and delivered numerous company-profile websites for client businesses (details confidential under client agreements).',
        'Turned design mock-ups into responsive, cross-browser interfaces using Angular, React.js and Vue.js.',
        'Worked closely with designers and project managers to meet client deadlines in a fast-paced agency environment.',
      ],
      tags: [
        'Angular',
        'React.js',
        'Vue.js',
        'HTML5',
        'CSS',
        'Responsive design',
      ],
    },
  ],

  projects: [
    {
      name: 'OCA Interaction',
      description:
        'Interactive CRM for sales and customer-service teams. Agents manage conversations from many channels, tickets and customer records in one real-time workspace. One of my main front-end contributions.',
      tags: ['Angular', 'Socket.IO', 'Pusher', 'CPaaS', 'Real-time'],
      image: '/images/oca-interaction.jpg',
      imageAlt: 'OCA Interaction login screen and ticket and inbox views',
    },
    {
      name: 'OCA Omnichannel Platform: Dashboard, Live Chat and SDK',
      description:
        'The customer dashboard (Angular), a Live Chat widget and an embeddable SDK (React.js) that bring WhatsApp, Instagram, Telegram, email and more together in a single platform used by 100+ organisations.',
      tags: ['Angular', 'React.js', 'SDK', 'Omnichannel'],
      image: '/images/oca-platform.jpg',
      imageAlt: 'Omni Communication Assistant landing page',
    },
    {
      name: 'Corporate Profile Websites',
      description:
        'A series of company-profile sites built for client businesses at Redbuzz Mediatama: content-rich and responsive. Only one hero section is shown here, as the full projects are owned by the clients.',
      tags: ['Angular', 'React.js', 'Vue.js', 'Responsive'],
      image: '/images/company-profile-hero.jpg',
      imageAlt:
        'Hero section of a corporate profile website built for a client',
    },
    {
      name: 'Hacktiv8 Final Project: Math Game',
      description:
        'A two-player arithmetic game with a countdown timer, operator tiles and live scoring, built with plain HTML, CSS and JavaScript at the end of my first programming course.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      image: '/images/hacktiv8-math-game.jpg',
      imageAlt:
        'Two-player math game with operator tiles and a 30 second timer',
      links: [
        {
          label: 'Play the game',
          url: 'https://sherlylina.github.io/Project-INPG-HACKTIV8/',
        },
      ],
    },
  ] as {
    name: string;
    description: string;
    tags: string[];
    image?: string;
    imageAlt?: string;
    links?: Link[];
  }[],

  /** level is 1 to 5. Shown as RPG-style stat pips. */
  skills: [
    {
      group: 'Frameworks and Languages',
      items: [
        { name: 'Angular', level: 5 },
        { name: 'React.js', level: 5 },
        { name: 'Next.js', level: 3 },
        { name: 'Vue.js', level: 3 },
        { name: 'TypeScript', level: 4 },
        { name: 'JavaScript', level: 5 },
        { name: 'HTML5 and CSS', level: 5 },
      ],
    },
    {
      group: 'Real-time and Platform',
      items: [
        { name: 'Socket.IO', level: 4 },
        { name: 'Pusher', level: 4 },
        { name: 'CPaaS / Omnichannel', level: 4 },
        { name: 'Progressive Web Apps', level: 3 },
      ],
    },
    {
      group: 'Practices',
      items: [
        { name: 'Web Application Development', level: 5 },
        { name: 'Responsive Web Design', level: 5 },
        { name: 'Git', level: 4 },
        { name: 'Team Collaboration', level: 4 },
      ],
    },
  ],

  contact: {
    email: 'sherlynjelina@gmail.com',
    /** Opens WhatsApp chat. Leading 0 is converted to Indonesia's +62. */
    links: [
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/sherly-a-26a60a115/',
      },
      { label: 'GitHub', url: 'https://github.com/sherlylina' },
      { label: 'Web', url: 'https://sherlylina.github.io' },
    ] as Link[],
  },
};
