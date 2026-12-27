// Structured, verified portfolio knowledge base for AquibX AI Assistant.
// Update this file whenever portfolio details change.

export const portfolioKnowledge = {
  assistantIdentity: {
    name: "Akib AI Assistant",
    role: "Md Akib Khan's AI portfolio assistant",
    fallbackMessage: "I don't have that information in Akib's portfolio yet.",
  },

  personalInfo: {
    name: "Md Akib Khan",
    brand: "Akib",
    headline: "Software Developer",
    status: "Available for Internship / Open to Internship Opportunities",
    educationStage: "Final-year B.Tech Computer Science Engineering student (2023 – 2027)",
    location: "Moinabad, Telangana, India",
    intro:
      "Passionate Software Engineer who loves turning ideas into scalable, responsive, and user-friendly web applications. Final-year Computer Science Engineering student thriving at the intersection of clean code and thoughtful design.",
    about:
      "Final-year B.Tech Computer Science Engineering student with a strong foundation in frontend development and a growing interest in backend and full-stack engineering. Enjoys building intuitive, responsive user interfaces while exploring APIs, databases, and scalable application development. Loves turning ideas into practical solutions through personal projects and collaborative development.",
    careerInterests: [
      "Frontend Development",
      "Backend Development",
      "Full Stack Development",
      "Building scalable, responsive web applications",
      "Internship and entry-level Software Engineering opportunities",
    ],
    availability: "Currently available and open to internship opportunities.",
  },

  highlights: [
    "Final Year B.Tech CSE Student",
    "Frontend Developer Intern at AdhocX",
    "Learning Backend Development",
    "Aspiring Full Stack Developer",
    "Open to Internship Opportunities",
  ],

  skills: {
    "Programming Languages": ["C", "Python", "JavaScript"],
    "Frontend Development": ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
    "Backend Development": ["Node.js", "Express.js", "Flask", "REST APIs"],
    Databases: ["MongoDB", "MySQL"],
    "Tools & Platforms": ["Git", "GitHub", "VS Code", "Vercel", "Render", "Jira", "Figma"],
    "Computer Science Fundamentals": [
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },

  experience: [
    {
      role: "Front End Developer Intern",
      company: "AdhocX",
      organization: "Estemporaneo Technologies Pvt. Ltd.",
      duration: "Nov 2026 – Present",
      location: "Hyderabad, Telangana",
      type: "On-site",
      status: "Current",
      companyUrl: "https://www.adhocx.com/",
      linkedinUrl: "https://www.linkedin.com/company/adhocx/posts/?feedView=all",
      responsibilities: [
        "Developing and enhancing responsive web interfaces, dashboards, navigation bars, and website layouts using React.js, HTML, CSS, and JavaScript.",
        "Implementing cross-device responsive designs, resolving UI issues, and maintaining visual consistency and user experience across existing web pages.",
        "Collaborating with engineering team members using Git, GitHub, and Jira for version control, sprint task tracking, and code reviews.",
      ],
    },
  ],

  projects: [
    {
      name: "EquityWars — AI Stock Market Analytics & Paper Trading",
      description:
        "Built a full-stack stock analytics and virtual trading platform featuring ₹50,000 simulated capital, Market, Limit, and Stop-Loss orders, Gemini AI-powered insights, live Finnhub market feeds, interactive Lightweight Charts, and secure BetterAuth authentication.",
      techStack: ["Next.js", "TypeScript", "MongoDB"],
      liveDemo: "https://equitywars.vercel.app/",
      github:
        "https://github.com/CodeByAkib/EquityWars-AI-Powered-Stock-Market-Analytics-and-Paper-Trading-Platform",
    },
    {
      name: "Nexora — Real-Time Chat & Video Calling",
      description:
        "Built a full-stack real-time communication platform featuring secure user authentication, personalized profiles, friend requests, interest-based user discovery, and efficient message management to enable seamless user interactions and communication.",
      techStack: ["React.js", "Node.js", "MongoDB", "Express.js", "REST APIs"],
      liveDemo: "https://nexora-messenger.vercel.app/",
      github:
        "https://github.com/CodeByAkib/Nexora-video-calling-and-real-time-chat-application",
    },
    {
      name: "AI Career Copilot",
      description:
        "Developed a full-stack AI-powered Resume Analyzer that evaluates resumes against target job roles, identifies skill gaps, and generates personalized career insights. Implemented intelligent job matching, tailored interview question generation, and personalized career roadmaps to help users improve their employability and professional growth.",
      techStack: ["Python", "Flask", "MongoDB"],
      liveDemo: "https://career-copilot-rrk1.onrender.com/login",
      github: "https://github.com/CodeByAkib/career-copilot",
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science Engineering",
      institution: "Jawaharlal Nehru Technological University, Hyderabad",
      duration: "2023 – 2027",
      grade: "CGPA: 7.56 / 10",
      coursework:
        "Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Artificial Intelligence, and Machine Learning",
    },
    {
      degree: "Intermediate (Class XII)",
      field: "Science (PCM)",
      institution: "C. M. Science College, Bihar",
      duration: "2021 – 2023",
      board: "BSEB",
      details: "Completed Senior Secondary education with a focus on Physics, Chemistry, and Mathematics.",
    },
    {
      degree: "High School (Class X)",
      institution: "Aman Academy, Bihar",
      duration: "2016 – 2021",
      board: "CBSE",
      details:
        "Completed secondary education with a strong foundation in core academic subjects, building the groundwork for higher studies in Science and Engineering.",
    },
  ],

  certifications: [
    {
      name: "Foundation Course on AI Readiness",
      organization: "IICT & AI Skills House (Google & YouTube Partnership)",
      date: "Aug 2026",
    },
    {
      name: "Career Edge – Young Professional",
      organization: "TCS iON (Tata Consultancy Services)",
      date: "Mar 2026",
    },
    {
      name: "Google AI Essentials",
      organization: "Google (via Coursera)",
      date: "Jul 2026",
    },
    {
      name: "JavaScript Developer Certification",
      organization: "freeCodeCamp",
      date: "Oct 2026",
    },
  ],

  contactAndSocials: {
    email: "mdaquibkhan1133@gmail.com",
    phone: "+91 6207468481",
    location: "Moinabad, Telangana, India",
    socials: [
      { platform: "GitHub", username: "@CodeByAkib", url: "https://github.com/CodeByAkib" },
      { platform: "LinkedIn", username: "@mdakibkhan", url: "https://www.linkedin.com/in/mdakibkhan/" },
      { platform: "Instagram", username: "@_aquib_official", url: "https://www.instagram.com/_aquib_official/" },
      { platform: "X (Twitter)", username: "@aquib_official", url: "https://x.com/_aquib_official" },
    ],
  },
};
