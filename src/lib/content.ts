export const site = {
  name: "Dilip Kumar V",
  role: "Systems Engineer @ Infosys",
  tagline: "Java Developer · React Engineer · AI Enthusiast",
  email: "dilipkumarkgk@gmail.com",
  phone: "+91 97897 61459",
  phoneHref: "+919789761459",
  github: "https://github.com/dilipdk03",
  linkedin: "https://www.linkedin.com/in/dilipdk03",
  location: "Tamil Nadu, India",
  url: "https://dilipkumar.dev",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const stats = [
  { value: "8.9", label: "CGPA, B.Tech CSE (AI & ML)" },
  { value: "1+", label: "Years building in production" },
  { value: "10+", label: "Technologies shipped with" },
] as const;

export const experiences = [
  {
    title: "Systems Engineer",
    company: "Infosys",
    date: "Jan 2025 – Present",
    kind: "work",
    description:
      "Developed a full-stack Fitness Application using Spring Boot, React with TypeScript, and MySQL. Implemented user authentication, workout tracking, and an admin dashboard.",
    highlights: [
      "JWT-based auth and role-scoped admin dashboard",
      "REST API design and third-party integration",
      "Deployment and release best practices",
    ],
  },
  {
    title: "B.Tech, Computer Science (AI & ML)",
    company: "SRM Institute of Science and Technology",
    date: "2021 – 2025",
    kind: "education",
    description:
      "Graduated with an 8.9 CGPA, specializing in Artificial Intelligence and Machine Learning.",
    highlights: [
      "NPTEL certified in Cloud Computing and IoT",
      "Deep learning coursework and research projects",
      "Multiple inter-college tech workshops",
    ],
  },
] as const;

export const projects = [
  {
    title: "Fitness Training Platform",
    blurb: "An end-to-end fitness management system for tracking workouts and goals.",
    detail:
      "Role-based dashboards, workout plan builder, and progress analytics backed by a Spring Boot REST API.",
    tags: ["Spring Boot", "React", "TypeScript", "MySQL"],
    year: "2025",
    github: "https://github.com/dilipdk03",
    link: "https://github.com/dilipdk03",
    featured: true,
  },
  {
    title: "Ambulance Deployment System",
    blurb: "Predictive emergency response that forecasts accident-prone zones.",
    detail:
      "Deep learning model over historic incident and GIS data to pre-position ambulances where they are most likely to be needed.",
    tags: ["Python", "Flask", "PyTorch", "GIS", "MySQL"],
    year: "2024",
    github: "https://github.com/dilipdk03",
    link: "https://github.com/dilipdk03",
    featured: true,
  },
  {
    title: "Dental AI Platform",
    blurb: "Mobile-first dental consultation app with an AI-assisted triage flow.",
    detail:
      "React Native client talking to a Spring Boot backend, with image-based assessment to route patients faster.",
    tags: ["Java", "Spring Boot", "React Native", "AI"],
    year: "2024",
    github: "https://github.com/dilipdk03",
    link: "https://github.com/dilipdk03",
    featured: false,
  },
] as const;

export const skillGroups = [
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "REST APIs", "Microservices", "JWT / Security"],
  },
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "React Native"],
  },
  {
    title: "AI & Data",
    items: ["LLMs", "RAG", "AI Agents", "PyTorch", "Python"],
  },
  {
    title: "Platform",
    items: ["MySQL", "Docker", "Git", "Cloud Computing", "CI/CD"],
  },
] as const;

export const marqueeItems = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Next.js",
  "Python",
  "PyTorch",
  "MySQL",
  "Docker",
  "Tailwind CSS",
  "LLMs",
  "RAG",
] as const;
