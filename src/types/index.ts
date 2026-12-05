export type IconKey =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "next"
  | "tailwind"
  | "shadcn"
  | "heroui"
  | "node"
  | "express"
  | "mongodb"
  | "betterauth"
  | "stripe"
  | "git"
  | "github"
  | "vscode"
  | "frontend"
  | "fullstack"
  | "responsive"
  | "api"
  | "database"
  | "auth"
  | "code"
  | "home"
  | "contact"
  | "graduation"
  | "book"
  | "calendar"
  | "sparkles"
  | "award";

export interface Skill {
  name: string;
  icon: IconKey;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface JourneyEntry {
  title: string;
  organization?: string;
  description: string;
  icon: IconKey;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  fallbackImage: string;
  technologies: IconKey[];
  tags: string[];
  features: string[];
  links: { label: string; href: string }[];
}

export interface Capability {
  title: string;
  description: string;
  icon: IconKey;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResult {
  id: string;
  createdAt: string;
  notificationDelivered: boolean;
}

export interface ContactSubmissionResult {
  id: string;
  createdAt: string;
  notificationDelivered: boolean;
}
