import type {
  Capability,
  IconKey,
  JourneyEntry,
  Project,
  SkillGroup,
} from "@/types";

export const site = {
  brand: "DevShourik",
  name: "Shourik Shommridho",
  role: "Full Stack Developer",
  email: "shourikshommridho@gmail.com",
  github: "https://github.com/shourikhoqueshommridho",
  linkedin: "https://www.linkedin.com/in/shourik-shommridho-8684283ab",
  /** Google Drive file view link for the real resume PDF. */
  resumeUrl:
    "https://drive.google.com/file/d/13TIsG0hGuXr0P94nf0tsZWDdtiC5xN0G/view?usp=drive_link",
  profileImage: "/images/profile.jpg",
  profileFallback: "/images/profile-placeholder.svg",
} as const;

export const navLinks = [
  { name: "Home", href: "#home", icon: "home" as IconKey },
  { name: "About", href: "#about", icon: "graduation" as IconKey },
  { name: "Skills", href: "#skills", icon: "code" as IconKey },
  { name: "Journey", href: "#journey", icon: "award" as IconKey },
  { name: "Projects", href: "#projects", icon: "frontend" as IconKey },
  { name: "Services", href: "#services", icon: "sparkles" as IconKey },
  { name: "Contact", href: "#contact", icon: "contact" as IconKey },
];

export const heroTitles = [
  "Shourik",
  "Full Stack Developer",
  "Web Application Developer",
  "Creative Problem Solver",
];

export const heroDescription =
  "I build modern, scalable and user-friendly web applications with a focus on clean code, thoughtful design and meaningful user experiences.";

export const aboutParagraphs = [
  "Hi, I'm Shourik Shommridho, a passionate Full Stack Web Developer who enjoys building modern, scalable and user-friendly web applications.",
  "I love transforming ideas into meaningful digital experiences through clean code, thoughtful design and modern web technologies.",
  "I'm an aspiring Full Stack Web Developer passionate about creating modern web applications. I enjoy working across frontend and backend technologies, solving development challenges and continuously improving my skills.",
];

export const aboutHighlights = [
  { title: "Full Stack Development", icon: "fullstack" as IconKey },
  { title: "Modern Web Technologies", icon: "next" as IconKey },
  { title: "Practical Project Development", icon: "code" as IconKey },
  { title: "Problem Solving", icon: "sparkles" as IconKey },
  { title: "Continuous Learning", icon: "graduation" as IconKey },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "next" },
    ],
  },
  {
    title: "Styling",
    skills: [
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Shadcn UI", icon: "shadcn" },
      { name: "HeroUI", icon: "heroui" },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    title: "Auth & Payments",
    skills: [
      { name: "Better Auth", icon: "betterauth" },
      { name: "Stripe", icon: "stripe" },
    ],
  },
];

export const ecosystem = [
  { name: "Git", icon: "git" as IconKey },
  { name: "GitHub", icon: "github" as IconKey },
  { name: "VS Code", icon: "vscode" as IconKey },
  { name: "Next.js", icon: "next" as IconKey },
  { name: "MongoDB", icon: "mongodb" as IconKey },
  { name: "Stripe", icon: "stripe" as IconKey },
];

export const journey: JourneyEntry[] = [
  {
    title: "Honours Student",
    organization: "Ananda Mohan College And University",
    description:
      "Academic journey alongside developing technical and software development skills.",
    icon: "graduation",
  },
  {
    title: "Full Stack Web Development Learner",
    organization: "Programming Hero",
    description:
      "Learning AI + Full Stack Web Development and gaining practical development skills through hands-on learning and projects.",
    icon: "book",
  },
  {
    title: "BookNook — Full Stack Project Development",
    description:
      "Developed an online book library platform involving frontend development, backend APIs, authentication and database integration.",
    icon: "book",
  },
  {
    title: "WedPlan — Full Stack Project Development",
    description:
      "Built a wedding planning platform using Next.js, Express.js, MongoDB, Better Auth and Stripe integration.",
    icon: "calendar",
  },
];

export const projects: Project[] = [
  {
    title: "WedPlan",
    category: "Full Stack",
    description:
      "A modern wedding planning platform connecting couples with professional wedding service vendors.",
    image: "/images/wedplan.png.jpg",
    fallbackImage: "/images/wedplan-placeholder.svg",
    technologies: ["next", "typescript", "express", "mongodb", "betterauth", "stripe"],
    tags: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Better Auth", "Stripe"],
    features: [
      "Wedding service marketplace",
      "Vendor & booking management",
      "Role-based dashboards",
      "Premium subscriptions",
    ],
    links: [
      { label: "Live Website", href: "https://wedplan-client-zeta.vercel.app" },
      {
        label: "GitHub Client",
        href: "https://github.com/shourikhoqueshommridho/wedplan-client",
      },
      {
        label: "GitHub Server",
        href: "https://github.com/shourikhoqueshommridho/wedplan-server",
      },
    ],
  },
  {
    title: "BookNook",
    category: "Full Stack",
    description:
      "An online book library platform designed to make book discovery and library management easier.",
    image: "/images/booknook-placeholder.svg",
    fallbackImage: "/images/booknook-placeholder.svg",
    technologies: ["react", "next", "node", "mongodb", "betterauth", "database"],
    tags: ["Frontend", "Backend", "Authentication", "Database", "Book Management"],
    features: [
      "Frontend development",
      "Backend development",
      "Authentication",
      "Database integration",
      "Book management",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://book-nook-frontend-one.vercel.app",
      },
      {
        label: "Frontend",
        href: "https://github.com/shourikhoqueshommridho/book-nook-frontend",
      },
      {
        label: "Backend",
        href: "https://github.com/shourikhoqueshommridho/book-nook-backend",
      },
    ],
  },
];

export const capabilities: Capability[] = [
  {
    title: "Frontend Development",
    description:
      "Crafting polished, interactive interfaces with React, Next.js and modern CSS.",
    icon: "frontend",
  },
  {
    title: "Full Stack Web Development",
    description:
      "Building complete applications from responsive UI to APIs, database and deployment.",
    icon: "fullstack",
  },
  {
    title: "Responsive Web Design",
    description:
      "Designing experiences that feel right on every screen, from mobile to desktop.",
    icon: "responsive",
  },
  {
    title: "REST API Development",
    description:
      "Creating clean, secure and well-structured APIs with Node.js and Express.js.",
    icon: "api",
  },
  {
    title: "Database Integration",
    description:
      "Modeling and connecting MongoDB data layers that scale with your application.",
    icon: "database",
  },
  {
    title: "Authentication & Payment Integration",
    description:
      "Adding reliable sign-in flows and secure payments with Better Auth and Stripe.",
    icon: "auth",
  },
];
