export const personalInfo = {
  name: "Rishi Preetham",
  monogram: "RP",
  profileImage: "/images/rishi-profile.png",
  title: "Software Developer | AI & ML Enthusiast | Problem Solver",
  shortIntro: "I'm a Computer Science and Engineering student passionate about software development, web technologies, and building meaningful digital experiences. I enjoy exploring new technologies, solving problems, and transforming ideas into functional applications.",
  heroSubtext: "Building digital experiences, exploring emerging technologies, and turning ideas into reality.",
  location: "Bengaluru, Karnataka, India",
  email: "rishipreethamacharaya@gmail.com",
  linkedin: "https://www.linkedin.com/in/rishi-preetham-46b632314/",
  github: "https://github.com/Rishi07-R",
  availability: "Available for Projects & Tech Collaborations",
  aboutIntro: "I'm Rishi Preetham, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. My journey started with a Diploma in Computer Science and Engineering, and I'm currently pursuing my B.Tech at REVA University.\n\nI'm passionate about software development, programming, web technologies, and exploring innovative ideas. I enjoy building practical applications, learning new technologies, and improving my problem-solving skills through hands-on development."
};

export const skillsData = [
  {
    category: "Programming Languages",
    description: "Core languages powering logical thinking and software architecture",
    skills: [
      { name: "C", icon: "Code2", tag: "Procedural & Low-level Systems", color: "#659ad2" },
      { name: "Python", icon: "FileCode2", tag: "AI / ML & Scripting", color: "#387eb8" },
      { name: "JavaScript", icon: "Binary", tag: "Dynamic Web Engineering", color: "#f7df1e" },
    ]
  },
  {
    category: "Frontend Development",
    description: "Creating responsive, accessible, and high-performance user interfaces",
    skills: [
      { name: "HTML", icon: "Layout", tag: "Semantic Page Structure", color: "#e34f26" },
      { name: "CSS", icon: "Palette", tag: "Modern Styling & Layouts", color: "#264de4" },
      { name: "React", icon: "Layers", tag: "Component-driven Web Apps", color: "#61dafb" },
      { name: "Vite", icon: "Zap", tag: "Next-gen Frontend Tooling", color: "#bd34fe" },
    ]
  },
  {
    category: "Backend & Database",
    description: "Scalable backend services, cloud databases, and authentication",
    skills: [
      { name: "Supabase", icon: "Database", tag: "Postgres, Auth & Realtime APIs", color: "#3ecf8e" },
    ]
  },
  {
    category: "Development Tools",
    description: "Essential toolchain for version control, productivity, and code authoring",
    skills: [
      { name: "Git", icon: "GitBranch", tag: "Distributed Version Control", color: "#f05032" },
      { name: "GitHub", icon: "Github", tag: "Collaboration & Code Hosting", color: "#c084fc" },
      { name: "Visual Studio Code", icon: "Terminal", tag: "Primary Code Workspace", color: "#007acc" },
    ]
  }
];

export const projectsData = [
  {
    id: "01",
    title: "Donation Management System",
    subtitle: "Web-Based Giving Platform & Organization Hub",
    description: "A web-based donation management platform designed to simplify donor registration and donation tracking for organizations.",
    longDescription: "Engineered to streamline philanthropic operations by connecting donors with non-profit organizations. Features comprehensive admin tools for donor tracking, transparent records, and intuitive donation submission.",
    tags: ["React", "Vite", "JavaScript", "HTML", "CSS", "Supabase"],
    category: "Web Application",
    features: [
      "Donor registration & profile tracking",
      "Comprehensive donation management dashboard",
      "Secure admin authentication & access control",
      "Public donation submission interface",
      "Real-time Supabase cloud database integration",
      "Donation analytics and history logs"
    ],
    liveUrl: "https://donation-management-system-sandy.vercel.app/",
    githubUrl: "https://github.com/Rishi07-R/donation-management-system", // Manually assigned GitHub repository URL
    status: "Live & Deployed",
    badgeColor: "emerald",
    accentColor: "#22c55e",
    highlightStat: "Live on Vercel"
  },
  {
    id: "02",
    title: "VoxRead",
    subtitle: "Intelligent Assistive Reading & Auditory Study Companion",
    description: "A client-side assistive reading, cross-lingual study, and Text-to-Speech (TTS) web application transforming campus PDFs, tables, and STEM formulas into synchronized audio directly in the browser.",
    longDescription: "Built for Campus Accessibility & Inclusion, VoxRead combines local PDF/DOCX parsing, hybrid OS & Piper VITS WASM neural voices, cross-lingual translation, 3-mode summarization, grounded BM25 Q&A, and dyslexia-friendly reading modes with zero backend servers.",
    tags: ["React", "Vite", "Tailwind CSS", "Web Speech API", "Piper WASM", "PDF.js", "Chrome AI", "Supabase"],
    category: "AI & Accessibility",
    features: [
      "Local PDF, DOCX, TXT & Markdown parsing (PDF.js & Mammoth)",
      "Hybrid TTS: OS Natural voices & Piper VITS WASM neural speech",
      "Smart STEM, math notation & timetable-to-speech normalization",
      "Cross-lingual translation, 3-mode summarizer & BM25 Ask Doubts",
      "Synchronized karaoke highlighting, waveform & Bionic Reading",
      "Dyslexia reading ruler, 4 WCAG themes & offline .wav export"
    ],
    liveUrl: "https://vox-read-five.vercel.app",
    githubUrl: "https://github.com/Rishi07-R/VoxRead",
    status: "Live & Deployed",
    badgeColor: "cyan",
    accentColor: "#7DD3FC",
    highlightStat: "Live on Vercel"
  },
  {
    id: "03",
    title: "SkillSwap",
    subtitle: "Peer-to-Peer Knowledge Exchange Ecosystem",
    description: "A skill-sharing platform concept designed to connect people who want to exchange knowledge, teach skills, and learn from one another.",
    longDescription: "A modern collaborative platform concept built to democratize peer learning. Connects mentors and learners across disciplines through an interactive discovery flow, fostering bilateral learning without monetary friction.",
    tags: ["React", "Web Technologies", "Google Antigravity", "Planned Supabase"],
    category: "Concept & Platform",
    features: [
      "Skill-sharing match concept",
      "User-oriented intuitive interface",
      "Skill discovery & category explorer",
      "Reciprocal learning & teaching opportunities",
      "Account registration system (Planned)",
      "Supabase cloud backend integration (Planned)"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/Rishi07-R/SkillSwap-website",
    status: "In Development",
    developmentNote: "Created using Google Antigravity",
    badgeColor: "violet",
    accentColor: "#8b5cf6",
    highlightStat: "Antigravity Concept"
  },
  {
    id: "04",
    title: "IPL Ticket Booking System",
    subtitle: "Interactive Sports Ticketing Application Concept",
    description: "A web development project based on an IPL ticket booking experience, exploring frontend development, application structure, and backend integration.",
    longDescription: "An exploration of responsive stadium seating selection, match scheduling displays, and user booking workflows inspired by the Indian Premier League tournament atmosphere.",
    tags: ["Node.js", "HTML", "CSS", "React", "Supabase"],
    category: "Web Engineering",
    features: [
      "Stadium tier & seating visual layout exploration",
      "Match fixtures and team schedules view",
      "Modular frontend component architecture",
      "Application structure with Node.js & Supabase integration",
      "Realistic ticket confirmation & mock pass preview"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/Rishi07-R/iplTB--",
    status: "Prototype Project",
    badgeColor: "cyan",
    accentColor: "#06b6d4",
    highlightStat: "Cricket UI Simulation"
  }
];

export const otherRepositories = [
  {
    title: "Heart-Health-Predictor",
    description: "A machine learning model and diagnostic application to analyze health indicators and predict cardiac risk.",
    tags: ["Python", "Machine Learning", "Health Tech"],
    githubUrl: "https://github.com/Rishi07-R/Heart-Health-Predictor"
  },
  {
    title: "AI-alphabet-recognizer",
    description: "An AI system exploring pattern recognition and computer vision to identify and classify alphabetic gestures/characters.",
    tags: ["Python", "AI", "Computer Vision"],
    githubUrl: "https://github.com/Rishi07-R/AI-alphabet-recognizer"
  },
  {
    title: "Ride-Rent",
    description: "A web application concept for vehicle renting and mobility booking with interactive fleet browsing.",
    tags: ["JavaScript", "Web Tech", "Frontend"],
    githubUrl: "https://github.com/Rishi07-R/Ride-Rent"
  }
];

export const educationData = [
  {
    id: "edu-1",
    qualification: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Engineering – Artificial Intelligence and Machine Learning (AI & ML)",
    institution: "REVA University",
    location: "Bengaluru, Karnataka, India",
    status: "Currently Pursuing",
    badge: "Current Degree",
    description: "Immersive studies in Artificial Intelligence, Machine Learning algorithms, Advanced Data Structures, Cloud Computing, and Modern Software Engineering paradigms.",
    highlights: [
      "Specialization in Artificial Intelligence & Machine Learning",
      "Advanced Computer Science foundations & algorithm design",
      "Collaborative project development and practical laboratory work"
    ]
  },
  {
    id: "edu-2",
    qualification: "Diploma",
    specialization: "Computer Science and Engineering",
    institution: "Nitte Meenakshi Institute of Technology",
    location: "Bengaluru, Karnataka, India",
    status: "Completed",
    badge: "Foundational Degree",
    description: "Solid foundational training in programming methodologies, database management systems, computer networks, and practical software development.",
    highlights: [
      "Comprehensive grounding in C, web development, and systems",
      "Hands-on database architecture and laboratory experiments",
      "Strong technical fundamentals leading into B.Tech specialization"
    ]
  }
];

export const journeyMilestones = [
  {
    id: 1,
    title: "Diploma in Computer Science & Engineering",
    institution: "Nitte Meenakshi Institute of Technology",
    type: "Academic Foundation",
    description: "Built strong foundations in computer systems, programming fundamentals, logic design, and practical software engineering.",
    icon: "GraduationCap"
  },
  {
    id: 2,
    title: "Transition into B.Tech in AI & ML",
    institution: "REVA University",
    type: "Higher Specialization",
    description: "Stepped into cutting-edge domains of Artificial Intelligence and Machine Learning to bridge intelligent algorithms with real-world software.",
    icon: "Cpu"
  },
  {
    id: 3,
    title: "Hands-on Programming Practice",
    institution: "Core Technical Skills",
    type: "Skill Mastery",
    description: "Deepened proficiency in C, Python, and JavaScript, solving algorithmic challenges and strengthening software architecture thinking.",
    icon: "Code"
  },
  {
    id: 4,
    title: "Building Web Development Projects",
    institution: "Frontend & Full Stack",
    type: "Project Engineering",
    description: "Transitioned theory into functional web applications, mastering responsive UI design, modern tooling, and dynamic user interfaces.",
    icon: "Layout"
  },
  {
    id: 5,
    title: "Working with React & Supabase",
    institution: "Modern Tech Stack",
    type: "Cloud Architecture",
    description: "Engineered live applications like the Donation Management System, pairing reactive user interfaces with Supabase cloud databases and authentication.",
    icon: "Database"
  },
  {
    id: 6,
    title: "Exploring AI & Emerging Technologies",
    institution: "Applied Intelligence",
    type: "Innovation Horizon",
    description: "Continually researching intelligent agent tools, machine learning models, and modern developer environments like Google Antigravity.",
    icon: "Sparkles"
  },
  {
    id: 7,
    title: "Participating in College Hackathon Projects",
    institution: "Collaborative Sprint",
    type: "Team Problem Solving",
    description: "Collaborated under high-energy hackathon sprints to brainstorm, architect, and prototype impactful digital solutions with peers.",
    icon: "Trophy"
  }
];
