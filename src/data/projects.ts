import type { ImageMetadata } from "astro";
import bunkercodeCover from "../assets/images/bunkercode-promotional-cover.webp";
import cadiskCover from "../assets/images/cadisk-cover.png";
import bunkermodeCover from "../assets/images/bunkermode-cover.png";
import type { Locale } from "./i18n";

export type ProjectId = "bunkercode" | "cadisk" | "bunkermode";

export interface ProjectLocalizedContent {
  eyebrow: string;
  status: string;
  description: string;
  alt: string;
  stackLine: string;
  primaryCtaLabel?: string;
}

export interface ProjectItem {
  id: ProjectId;
  title: string;
  featured: boolean;
  lightMedia?: boolean;
  image: ImageMetadata;
  stack: readonly string[];
  links: {
    github: string;
    liveDemo?: string;
  };
  content: Record<Locale, ProjectLocalizedContent>;
}

export const projects: readonly ProjectItem[] = [
  {
    id: "bunkercode",
    title: "BunkerCode",
    featured: true,
    image: bunkercodeCover,
    stack: ["PNPM Monorepo", "TypeScript", "React", "Node.js", "NestJS"],
    links: {
      github: "https://github.com/hfreitasdev/BunkerCode",
    },
    content: {
      pt: {
        eyebrow: "PROJETO EM DESTAQUE",
        status: "Em desenvolvimento",
        description:
          "Plataforma autoral de aprendizagem de programação, com cursos, lições em Markdown e prática de código voltados inicialmente ao desenvolvimento backend.",
        alt: "Arte promocional ilustrativa do BunkerCode com notebook e smartphone",
        stackLine: "Monorepo PNPM · TypeScript · React · Node.js · NestJS",
        primaryCtaLabel: "Conhecer projeto",
      },
      en: {
        eyebrow: "FEATURED PROJECT",
        status: "In Development",
        description:
          "Self-authored programming learning platform featuring courses, Markdown lessons, and hands-on code practice initially focused on backend development.",
        alt: "Illustrative BunkerCode promotional artwork with a laptop and smartphone",
        stackLine: "PNPM Monorepo · TypeScript · React · Node.js · NestJS",
        primaryCtaLabel: "Explore Project",
      },
    },
  },
  {
    id: "cadisk",
    title: "Cadisk",
    featured: false,
    lightMedia: true,
    image: cadiskCover,
    stack: ["Full Stack", "React", "Node.js", "PostgreSQL", "PWA"],
    links: {
      liveDemo: "https://cadisk.vercel.app/",
      github: "https://github.com/hfreitasdev/Dental-lab",
    },
    content: {
      pt: {
        eyebrow: "PROJETO PARA CLIENTE",
        status: "Trabalho freelance",
        description:
          "Sistema desenvolvido para organizar o fluxo operacional de laboratórios de prótese dentária, centralizando trabalhos, clientes, prazos, entregas, acompanhamento financeiro e seleção visual por odontograma interativo.",
        alt: "Apresentação do Cadisk em desktop, tablet e celular",
        stackLine: "Full Stack · React · Node.js · PostgreSQL · PWA",
      },
      en: {
        eyebrow: "CLIENT PROJECT",
        status: "Freelance Work",
        description:
          "System built to organize the operational workflow of dental prosthesis laboratories, centralizing cases, clients, deadlines, deliveries, financial tracking, and visual tooth selection via an interactive odontogram.",
        alt: "Cadisk presentation on desktop, tablet and mobile",
        stackLine: "Full Stack · React · Node.js · PostgreSQL · PWA",
      },
    },
  },
  {
    id: "bunkermode",
    title: "BunkerMode",
    featured: false,
    image: bunkermodeCover,
    stack: ["Full Stack", "TypeScript", "React", "NestJS", "PostgreSQL", "PWA"],
    links: {
      liveDemo: "https://bunkermode.henriquefreitas.tech/",
      github: "https://github.com/hfreitasdev/TaskSystem-BunkerMode",
    },
    content: {
      pt: {
        eyebrow: "PROJETO AUTORAL",
        status: "Versão concluída",
        description:
          "Aplicação de organização pessoal que reúne planejamento, objetivos, tarefas e acompanhamento de atividades em uma experiência integrada.",
        alt: "Apresentação do BunkerMode em desktop, tablet e celular",
        stackLine: "Full Stack · TypeScript · React · NestJS · PostgreSQL · PWA",
      },
      en: {
        eyebrow: "PERSONAL PROJECT",
        status: "Completed Version",
        description:
          "Personal organization application that brings together planning, goals, tasks, and activity tracking in an integrated experience.",
        alt: "BunkerMode presentation on desktop, tablet and mobile",
        stackLine: "Full Stack · TypeScript · React · NestJS · PostgreSQL · PWA",
      },
    },
  },
] as const;

export function getFeaturedProject(): ProjectItem {
  const featured = projects.find((project) => project.featured);
  if (!featured) {
    throw new Error("Expected at least one featured project in src/data/projects.ts");
  }
  return featured;
}

export function getSecondaryProjects(): readonly ProjectItem[] {
  return projects.filter((project) => !project.featured);
}
