import type { ComponentType } from "react";
import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHeroui,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiShadcnui,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  Award,
  BookOpen,
  CalendarHeart,
  Code2,
  Database,
  GraduationCap,
  House,
  Layers3,
  Mail,
  MonitorSmartphone,
  PanelsTopLeft,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Waypoints,
} from "lucide-react";
import type { IconKey } from "@/types";

export type IconComponent = ComponentType<{
  className?: string;
  size?: number | string;
}>;

const icons: Record<IconKey, IconComponent> = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  next: SiNextdotjs,
  tailwind: SiTailwindcss,
  shadcn: SiShadcnui,
  heroui: SiHeroui,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  betterauth: ShieldCheck,
  stripe: SiStripe,
  git: SiGit,
  github: SiGithub,
  vscode: Code2,
  frontend: PanelsTopLeft,
  fullstack: Layers3,
  responsive: Smartphone,
  api: Waypoints,
  database: Database,
  auth: ShieldCheck,
  code: Code2,
  home: House,
  contact: Mail,
  graduation: GraduationCap,
  book: BookOpen,
  calendar: CalendarHeart,
  sparkles: Sparkles,
  award: Award,
};

export function iconFor(key: IconKey): IconComponent {
  return icons[key] ?? MonitorSmartphone;
}
