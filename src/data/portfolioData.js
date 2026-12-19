export const PROFILE = {
  name: "Sk Abadat Haque",
  displayName: "ABADAT HAQUE",
  firstName: "Abadat",
  role: "Frontend Engineer · Product-Based SaaS",
  currentCompany: "Sembark Travel Software",
  headline:
    "Frontend Engineer | React.js, TypeScript, Next.js | Building Scalable SaaS at Sembark",
  tagline: "React & Modern Web Specialist",
  roles: [
    "Frontend Engineer @ Sembark",
    "Product-Based SaaS Developer",
    "React.js & TypeScript Specialist",
    "Next.js & UI/UX Engineer",
  ],
  location: "Jaipur, India (Open to Bangalore)",
  shortLocation: "India",
  email: "abadathaque@gmail.com",
  website: "https://abadat.dev",
  resumeUrl: "/Abadat_Haque_Frontend_Developer_Resume.pdf",
  profileImage: "/static/profile.jpg",
  globalMarkets: "USA, Ireland, Netherlands & Bangladesh",
  shortBio:
    "Building scalable, AI-powered product SaaS interfaces at Sembark Travel Software using React.js, TypeScript, and Nx monorepo architecture — optimizing complex real-time workflows for high performance.",
  aboutParagraphs: [
    "Hi! I'm Sk Abadat Haque, a Frontend Engineer based in India currently building a scalable, product-based travel SaaS platform at Sembark Travel Software in Jaipur.",
    "I've worked across three companies — Sembark Travel Software, Coreventum, and Mass Software Solutions — contributing to SaaS products and enterprise projects for clients in the USA, Ireland, Netherlands, and Bangladesh.",
    "My core expertise lies in React.js, TypeScript, Next.js, Tailwind CSS, Nx monorepos, and real-time UI engineering including Server-Sent Events (SSE), WebSockets, long-polling AI workflows, and high-field-count form optimization.",
    "Outside of shipping production code, I enjoy exploring AI, open-source contributions, and thoughtful UX design. Always open to impactful frontend engineering roles and meaningful product collaborations.",
  ],
  socials: [
    {
      label: "GitHub",
      short: "GH",
      url: "https://github.com/AbadatHaque",
    },
    {
      label: "LinkedIn",
      short: "LI",
      url: "https://www.linkedin.com/in/abadat-dev/",
    },
    {
      label: "X / Twitter",
      short: "X",
      url: "https://x.com/Abadat07",
    },
  ],
};

export const EMAILJS_CONFIG = {
  serviceId: "service_4te00gg",
  templateId: "template_mv7sfwj",
  userId: "18xrpJpKfywJUai4S",
};

export const NAV_ITEMS = [
  { key: "home", path: "/", label: "Home", index: "01" },
  { key: "about", path: "/about", label: "About", index: "02" },
  { key: "projects", path: "/projects", label: "Projects", index: "03" },
  { key: "lab", path: "/lab", label: "Lab", index: "04" },
  { key: "skills", path: "/skills", label: "Skills", index: "05" },
  { key: "services", path: "/services", label: "Services", index: "06" },
  { key: "contact", path: "/contact", label: "Contact", index: "07" },
];

export const JOURNEY = [
  {
    id: "sembark",
    title: "Frontend Developer",
    company: "Sembark Travel Software",
    employmentType: "Full-time",
    workMode: "On-site",
    location: "Jaipur, Rajasthan, India",
    start: { year: 2025, month: 6 },
    end: null, // Present — duration computed live
    countsTowardExperience: true,
    isCurrent: true,
    isProductSaaS: true,
    type: "Product-Based SaaS",
    smallDesc:
      "Developing scalable, AI-powered travel SaaS features using React 18, TypeScript, and Nx monorepo architecture.",
    highlights: [
      {
        value: "6,000–8,000",
        label: "Input fields optimized",
        note: "Active-tab rendering & unmounting inactive DOM content",
      },
      {
        value: "Real-Time SSE",
        label: "AI itinerary streaming",
        note: "Server-Sent Events with live generation progress",
      },
      {
        value: "End-to-End AI",
        label: "Hotel contract workflow",
        note: "Upload, AI parsing, long-polling & structured pricing editor",
      },
    ],
    bullets: [
      "Developed scalable SaaS platform features using React.js, TypeScript, and Nx monorepo architecture.",
      "Architected modular frontend applications to enhance code reusability and maintainability.",
      "Collaborated with backend and product teams in Agile sprints to ensure timely feature delivery.",
      "Independently developed an AI-powered travel itinerary generation experience, integrating Server-Sent Events (SSE) to stream AI responses and display generation progress in real time.",
      "Built an AI-assisted hotel contract workflow end to end, including contract upload, AI parsing, long-polling status updates, and structured editing across locations, hotels, seasons, room types, meal plans, and pricing.",
      "Optimized a complex hotel-contract interface containing approximately 6,000–8,000 input fields by rendering only the active tab and unmounting inactive tab content to reduce unnecessary component and DOM rendering.",
      "Developed production features using React 18, JavaScript, and TypeScript within an existing Nx monorepo; contributed reusable UI components and frontend improvements.",
      "Wrote and maintained unit tests for frontend components and functionality using Vitest.",
      "Reviewed teammates' code and provided technical guidance and implementation support to junior developers.",
    ],
    fullDesc:
      "As a Frontend Developer at Sembark Travel Software — a product-based travel SaaS company — I engineer scalable production features inside an Nx monorepo with React 18, TypeScript, and Vitest, leading high-impact AI streaming and complex performance-critical workflows.",
    skillsNote: "React.js, Nx and +10 skills",
    tags: [
      "React 18",
      "TypeScript",
      "Nx Monorepo",
      "SSE",
      "Long-Polling",
      "Tailwind CSS",
      "Vitest",
    ],
  },
  {
    id: "coreventum",
    title: "Frontend Developer",
    company: "Coreventum",
    employmentType: "Full-time",
    workMode: "On-site",
    location: "New Delhi, Delhi, India",
    start: { year: 2024, month: 12 },
    end: { year: 2025, month: 5 },
    countsTowardExperience: true,
    type: "Experience",
    smallDesc:
      "Played a key role in enhancing user experience and operational workflows through innovative frontend solutions.",
    bullets: [
      "Built scalable admin dashboards using React.js and Ant Design to streamline processes.",
      "Designed responsive, accessible UIs with Tailwind CSS, ensuring compatibility across devices.",
      "Managed deployment and performance optimization independently, enhancing application reliability.",
    ],
    fullDesc:
      "I played a key role in enhancing user experience and operational workflows through innovative frontend solutions — building scalable admin dashboards, responsive accessible UIs, and independently managing deployment and performance optimization.",
    skillsNote: "Webpack, WebSocket and +16 skills",
    tags: ["React.js", "Ant Design", "Tailwind CSS", "Webpack", "WebSocket"],
  },
  {
    id: "career-break",
    title: "Career transition",
    company: "Academic Sabbatical",
    employmentType: "Career break",
    workMode: "",
    location: "Dehradun, Uttarakhand, India",
    start: { year: 2024, month: 8 },
    end: { year: 2024, month: 11 },
    countsTowardExperience: false,
    type: "Career Break",
    smallDesc:
      "Took a planned 4-month academic sabbatical to focus entirely on intensive preparation and completion of my final MCA examinations.",
    fullDesc:
      "Took a planned 4-month academic sabbatical to focus entirely on intensive preparation and completion of my final MCA examinations before returning to full-time frontend development.",
    tags: ["MCA Exams", "Planned Sabbatical"],
  },
  {
    id: "mass-fulltime",
    title: "UX Developer",
    company: "Mass Software Solutions",
    employmentType: "Full-time",
    workMode: "On-site",
    location: "Greater Kolkata Area",
    start: { year: 2021, month: 12 },
    end: { year: 2024, month: 7 },
    countsTowardExperience: true,
    type: "Experience",
    smallDesc:
      "Successfully developed user-centric applications while enhancing performance, real-time notifications, SSO, and team collaboration.",
    bullets: [
      "Implemented Firebase Cloud Messaging for real-time push notifications, improving user engagement.",
      "Built secure authentication flows, including Single Sign-On (SSO), to enhance user security.",
      "Contributed to Agile practices, fostering a collaborative environment for continuous improvement.",
    ],
    fullDesc:
      "I successfully developed user-centric applications while enhancing performance and collaboration, collaborating with global teams across the USA, Ireland, and the Netherlands.",
    skillsNote: "React.js, Webpack and +32 skills",
    tags: ["React.js", "Webpack", "Firebase FCM", "SSO", "Agile"],
  },
  {
    id: "mass-intern",
    title: "UX Developer",
    company: "Mass Software Solutions",
    employmentType: "Internship",
    workMode: "On-site",
    location: "Kolkata, West Bengal, India",
    start: { year: 2021, month: 11 },
    end: { year: 2021, month: 11 },
    countsTowardExperience: true,
    type: "Internship",
    smallDesc:
      "1-month UX Developer internship transitioning directly into a full-time role at Mass Software Solutions.",
    fullDesc:
      "Completed an intensive UX Developer internship building responsive UI components with React.js and Webpack before converting to a full-time role in December 2021.",
    skillsNote: "React.js, Webpack and +6 skills",
    tags: ["React.js", "Webpack", "UI Development"],
  },
  {
    id: "mca",
    title: "Master in Computer Application",
    company: "Uttaranchal University",
    employmentType: "Degree",
    workMode: "Online",
    location: "Dehradun",
    timeLabel: "2023 – 2025",
    countsTowardExperience: false,
    type: "Education",
    smallDesc:
      "MCA covering advanced programming, algorithms, data structures, and web development.",
    fullDesc:
      "During my time pursuing a Master in Computer Application at Online Uttaranchal University (2023–2025), I gained in-depth expertise in computer science, strengthening both my technical skills and my passion for innovative technological solutions. The program covered a wide range of subjects including advanced programming languages, algorithms, data structures, database management, and software engineering principles.",
    tags: ["MCA", "Algorithms", "Data Structures", "Software Engineering"],
  },
  {
    id: "mern-akshay-saini",
    title: "MERN Stack Course",
    company: "Akshay Saini",
    employmentType: "Certification",
    workMode: "Online",
    location: "Remote",
    timeLabel: "Completed",
    countsTowardExperience: false,
    type: "Training",
    smallDesc:
      "Completed MERN Stack course from Akshay Saini covering full-stack JavaScript development.",
    fullDesc:
      "Completed the MERN Stack course by Akshay Saini, strengthening full-stack engineering fundamentals across MongoDB, Express.js, React.js, and Node.js alongside modern JavaScript concepts and backend API workflows.",
    tags: ["MERN Stack", "MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    id: "ejob",
    title: "React JS Course",
    company: "EJOB India",
    employmentType: "Training",
    workMode: "",
    location: "Kolkata",
    timeLabel: "2021",
    countsTowardExperience: false,
    type: "Training",
    smallDesc:
      "5-month course on dynamic web application development using React JS.",
    fullDesc:
      "Completed a 5-month course at eJob India, Kolkata, focused on building dynamic web applications using React JS and ES6, gaining hands-on experience in modern front-end development, including understanding React hooks, components, and state management techniques.",
    tags: ["React.js", "ES6", "Hooks", "State Management"],
  },
];

export const PROJECTS = [
  {
    id: "money-trackify",
    index: "01",
    name: "Money Trackify",
    category: "Fullstack PWA",
    image: "https://money-trackify.netlify.app/icon.png",
    imageMode: "contain-dark",
    url: "https://money-trackify.netlify.app/",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "PWA",
      "Node.js",
      "Mongoose",
    ],
    challenges:
      "Implementing responsive financial charts, ensuring seamless PWA offline-first experience, and managing real-time data for savings goals and expense tracking.",
  },
  {
    id: "ecommerce-shop",
    index: "02",
    name: "Ecommerce Shop",
    category: "Web Application",
    image: "/images/ecommerce.png",
    imageMode: "browser-light",
    url: "https://ecomme-shop.netlify.app/",
    technologies: ["React.js", "TypeScript", "Context API", "Tailwind CSS"],
    challenges:
      "Seamless cart & checkout flows, lazy-loaded image-heavy pages, and secure payment integration with fast load times.",
  },
  {
    id: "folder-structure-system",
    index: "03",
    name: "Folder Structure System",
    category: "Interactive Tool",
    image: "/images/folder.png",
    imageMode: "browser-light",
    url: "https://fileexplorerapp.netlify.app/",
    technologies: ["React.js", "Ant Design", "CSS3"],
    challenges:
      "Managing complex nested folder structures and optimising state updates for large datasets with React hooks.",
  },
  {
    id: "react-portfolio",
    index: "04",
    name: "React Portfolio",
    category: "Personal Site",
    image: "/images/portfolio.png",
    imageMode: "browser-light",
    url: "https://neon-lebkuchen-9e77bf.netlify.app/",
    technologies: ["React", "Ant Design", "Framer Motion"],
    challenges:
      "Ensuring smooth animations and optimising performance while maintaining accessibility across all devices.",
  },
  {
    id: "calculator-app",
    index: "05",
    name: "Calculator App",
    category: "Utility App",
    image: "/images/cal.png",
    imageMode: "cover",
    url: "https://chipper-caramel-66d098.netlify.app/",
    technologies: ["JavaScript", "CSS3", "HTML5"],
    challenges:
      "Handling input validation, parsing complex mathematical expressions, and responsive UI without any framework.",
  },
  {
    id: "simon-game",
    index: "06",
    name: "Simon Game",
    category: "Browser Game",
    image: "/game.png",
    imageMode: "cover",
    url: "https://neon-lebkuchen-9e77bf.netlify.app/",
    technologies: ["ES6", "CSS3", "HTML5"],
    challenges:
      "Implementing game logic with strict timing requirements and audio feedback using vanilla JavaScript.",
  },
];

export const SKILLS = [
  {
    name: "React.js",
    category: "Core",
    description:
      "Skilled in building SPAs with React hooks, context, and performance optimisation.",
  },
  {
    name: "TypeScript",
    category: "Core",
    description:
      "Strong knowledge of static typing, generics, and improving DX with TypeScript.",
  },
  {
    name: "Next.js",
    category: "Core",
    description:
      "Expertise in SSR, SSG, ISR, and API routes with Next.js 13/14 App Router.",
  },
  {
    name: "JavaScript",
    category: "Core",
    description:
      "Proficient in ES6+ features, async programming, closures, and DOM manipulation.",
  },
  {
    name: "HTML & CSS",
    category: "Core",
    description:
      "Experienced in building responsive layouts with HTML5 and advanced CSS3 techniques.",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description:
      "Rapidly crafting scalable, consistent design systems with utility-first CSS.",
  },
  {
    name: "Redux Toolkit",
    category: "State",
    description:
      "Experience managing complex global state efficiently using Redux Toolkit and RTK Query.",
  },
  {
    name: "Ant Design",
    category: "UI Systems",
    description:
      "UI framework expertise for building sleek, accessible enterprise interfaces.",
  },
  {
    name: "NX",
    category: "Tooling",
    description:
      "Experienced in managing monorepos with NX for scalable project architecture.",
  },
  {
    name: "Vitest",
    category: "Testing",
    description:
      "Familiar with fast and efficient unit testing using Vitest in modern frontend projects.",
  },
  {
    name: "Webpack",
    category: "Tooling",
    description:
      "Bundling, optimization, and production deployment tuning across React applications.",
  },
  {
    name: "WebSocket",
    category: "Integration",
    description:
      "Real-time bidirectional communication for live SaaS dashboards and operational updates.",
  },
  {
    name: "Server-Sent Events",
    category: "Integration",
    description:
      "Streaming AI responses and real-time progress updates for itinerary generation experiences.",
  },
  {
    name: "Firebase FCM",
    category: "Platform",
    description:
      "Implemented Firebase Cloud Messaging for real-time push notifications and engagement.",
  },
  {
    name: "PWA",
    category: "Platform",
    description:
      "Skilled in building Progressive Web Apps for offline-first, fast-loading experiences.",
  },
  {
    name: "REST API",
    category: "Integration",
    description:
      "Experienced in building and consuming RESTful APIs and OpenAPI integrations.",
  },
  {
    name: "SSO",
    category: "Integration",
    description:
      "Experience integrating Single Sign-On (SSO) for seamless, secure authentication.",
  },
  {
    name: "Git",
    category: "Workflow",
    description:
      "Version control and collaboration using Git – branching, merging, rebasing.",
  },
  {
    name: "GitHub",
    category: "Workflow",
    description:
      "Managing repositories, pull requests, code reviews, and CI/CD workflows.",
  },
  {
    name: "Bitbucket",
    category: "Workflow",
    description:
      "Experience in working with Bitbucket repositories and pipelines.",
  },
  {
    name: "Jira",
    category: "Workflow",
    description:
      "Project management and issue tracking with Jira in agile sprint environments.",
  },
  {
    name: "jQuery",
    category: "Legacy",
    description:
      "Experience in using jQuery for DOM manipulation and legacy codebase maintenance.",
  },
];

export const SERVICES = [
  {
    index: "01",
    title: "Landing Page Development",
    price: "From $200",
    description:
      "Design and develop high-converting landing pages with responsive design, fast performance, and on-page SEO.",
    detail:
      "HTML, CSS, Tailwind, React, Next.js · Image compression & minified code.",
  },
  {
    index: "02",
    title: "Full Website Development",
    price: "From $500",
    description:
      "End-to-end website builds using scalable architecture, API integrations, and engaging, modern UIs.",
    detail:
      "React, Next.js, Firebase, Tailwind, Node.js · Lazy loading & CDN delivery.",
  },
  {
    index: "03",
    title: "E-commerce Solutions",
    price: "From $700",
    description:
      "Custom online stores with cart, payment integration, product management, and secure transactions.",
    detail:
      "Shopify, Stripe, Firebase, React · API efficiency & security best practices.",
  },
  {
    index: "04",
    title: "Portfolio Website",
    price: "From $300",
    description:
      "Stylish portfolio sites to showcase your work and build a strong personal brand identity.",
    detail:
      "React, Tailwind, Next.js · Optimised for SEO, speed, and mobile devices.",
  },
  {
    index: "05",
    title: "Website Redesign & Optimisation",
    price: "Custom Pricing",
    description:
      "Give your existing website a fresh look, faster performance, and better accessibility standards.",
    detail:
      "Tailwind, React, SEO tools · Code refactor, A11y, Lighthouse audits.",
  },
];
