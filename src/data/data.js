// ─────────────────────────────────────────────────────────────
// Central data store — edit this file to update the portfolio.
// Adding a new project, skill, or certificate is as simple as
// adding a new object to the relevant array below.
// ─────────────────────────────────────────────────────────────

import tcsCert from "../assets/certs/tcs-ion.jpg";
import aiEssentialsCert from "../assets/certs/google-ai-essentials.jpg";
import iictcert from "../assets/certs/iict.jpeg";
import fccJsCert from "../assets/certs/freecodecamp-js.png";
import equitywarsLogo from "../assets/projects/equitywars-logo.png";
import nexoraLogo from "../assets/projects/nexora-logo.png";
import careerCopilotLogo from "../assets/projects/career-copilot-logo.png";

export const profile = {
  name: "Md Akib Khan",
  brand: "AquibX",
  roles: [
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
  ],
  intro:
    "I'm a passionate Software Engineer who loves turning ideas into scalable, responsive, and user-friendly web applications. As a final-year Computer Science Engineering student, I thrive at the intersection of clean code and thoughtful design — constantly learning modern technologies and shipping projects that solve real problems.",
  about:
    "I'm a final-year B.Tech Computer Science Engineering student with a strong foundation in frontend development and a growing interest in backend and full-stack engineering. I enjoy building intuitive, responsive user interfaces while exploring APIs, databases, and scalable application development.\n\nI love turning ideas into practical solutions through personal projects and collaborative development. With curiosity, consistency, and attention to detail, I'm always eager to learn new technologies and improve my engineering skills.",
  location: "Moinabad, Telangana, India",
  email: "mdaquibkhan1133@gmail.com",
  phone: "+91 6207468481",
  resumeUrl: "/resume.pdf",
};

export const highlights = [
  "Final Year B.Tech CSE Student",
  "Frontend Developer Intern at AdhocX",
  "Learning Backend Development",
  "Aspiring Full Stack Developer",
  "Open to Internship Opportunities",
];

export const skills = {
  "Programming Languages": ["C", "Python", "JavaScript"],
  "Frontend Development": [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
  ],
  "Backend Development": ["Node.js", "Express.js", "Flask", "REST APIs"],
  Databases: ["MongoDB", "MySQL"],
  "Tools & Platforms": [
    "Git",
    "GitHub",
    "VS Code",
    "Vercel",
    "Render",
    "Jira",
    "Figma",
  ],
  "Computer Science Fundamentals": [
    "DSA",
    "OOP",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const projects = [
  {
    id: "equitywars",
    title: "EquityWars — AI Stock Market Analytics & Paper Trading",
    description:
      "Built a full-stack stock analytics and virtual trading platform featuring ₹50,000 simulated capital, Market, Limit, and Stop-Loss orders, Gemini AI-powered insights, live Finnhub market feeds, interactive Lightweight Charts, and secure BetterAuth authentication.",
    tech: ["Next.js", "TypeScript", "MongoDB"],
    github:
      "https://github.com/CodeByAkib/EquityWars-AI-Powered-Stock-Market-Analytics-and-Paper-Trading-Platform",
    demo: "https://equitywars.vercel.app/",
    icon: "equity",
    logo: equitywarsLogo,
  },
  {
    id: "Real-Time Chat and Video Calling Application",
    title: "Nexora — Real-Time Chat & Video Calling",
    description:
      "Built a full-stack real-time communication platform featuring secure user authentication, personalized profiles, friend requests, interest-based user discovery, and efficient message management to enable seamless user interactions and communication.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "REST APIs"],
    github:
      "https://github.com/CodeByAkib/Nexora-video-calling-and-real-time-chat-application",
    demo: "https://nexora-messenger.vercel.app/",
    icon: "nexora",
    logo: nexoraLogo,
  },
  {
    id: "AI Career Copilot",
    title: "AI Career Copilot",
    description:
      "Developed a full-stack AI-powered Resume Analyzer that evaluates resumes against target job roles, identifies skill gaps, and generates personalized career insights. Implemented intelligent job matching, tailored interview question generation, and personalized career roadmaps to help users improve their employability and professional growth.",
    tech: ["Python", "Flask", "MongoDB"],
    github: "https://github.com/CodeByAkib/career-copilot",
    demo: "https://career-copilot-rrk1.onrender.com/login",
    icon: "career",
    logo: careerCopilotLogo,
  },
];

export const certifications = [
  {
    id: "iict",
    name: "Foundation Course on AI Readiness",
    organization: " IICT & AI Skills House (Google & YouTube Partnership)",
    date: "Aug 2026",
    image: iictcert,
  },
  {
    id: "tcs-ion",
    name: "Career Edge – Young Professional",
    organization: "TCS iON (Tata Consultancy Services)",
    date: "Mar 2026",
    image: tcsCert,
  },

  {
    id: "google-ai-essentials",
    name: "Google AI Essentials",
    organization: "Google (via Coursera)",
    date: "Jul 2026",
    image: aiEssentialsCert,
  },
  {
    id: "freecodecamp-js",
    name: "JavaScript Developer Certification",
    organization: "freeCodeCamp",
    date: "Oct 2026",
    image: fccJsCert,
  },
];

export const education = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science Engineering",
    institution: "Jawaharlal Nehru Technological University, Hyderabad",
    duration: "2023 – 2027",
    grade: "CGPA: 7.56 / 10",
    description:
      "Coursework spanning Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Artificial Intelligence, and Machine Learning.",
    icon: "cap",
  },
  {
    id: "intermediate",
    degree: "Intermediate (Class XII)",
    field: "Science (PCM)",
    institution: "C. M. Science College, Bihar",
    duration: "2021 – 2023",
    grade: "BSEB",
    description: "Completed Senior Secondary education with a focus on Physics, Chemistry, and Mathematics.",
    icon: "book",
  },
  {
    id: "highschool",
    degree: "High School (Class X)",
    field: null,
    institution: "Aman Academy, Bihar",
    duration: "2016 – 2021",
    grade: "CBSE",
    description:
      "Completed secondary education with a strong foundation in core academic subjects, building the groundwork for higher studies in Science and Engineering.",
    icon: "school",
  },
];

export const socials = [
  {
    id: "github",
    platform: "GitHub",
    username: "CodeByAkib",
    url: "https://github.com/CodeByAkib",
    tagline: "Where the code lives",
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    username: "mdakibkhan",
    url: "https://www.linkedin.com/in/mdakibkhan/",
    tagline: "Let's talk opportunities",
  },
  {
    id: "instagram",
    platform: "Instagram",
    username: "_aquib_official",
    url: "https://www.instagram.com/_aquib_official/",
    tagline: "Behind the scenes",
  },
  {
    id: "x",
    platform: "X (Twitter)",
    username: "aquib_official",
    url: "https://x.com/_aquib_official",
    tagline: "Thoughts, in short form",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
