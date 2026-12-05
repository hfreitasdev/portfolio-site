import type { ImageMetadata } from "astro";
import bunkercodeScreen from "../assets/images/bunkercode-screen.png";
import cadiskScreen from "../assets/images/cadisk-screen.png";
import bunkermodeScreen from "../assets/images/bunkermode-screen.png";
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
    image: bunkercodeScreen,
    stack: ["PNPM Monorepo", "TypeScript", "React", "Node.js", "NestJS"],
    links: {
      github: "https://github.com/hfreitasdev/BunkerCode",
    },
    content: {
      pt: {
        eyebrow: "PROJETO EM DESTAQUE",
        status: "Em desenvolvimento",
        description:
          "Plataforma autoral fullstack de aprendizagem de programação que organiza cursos e lições em Markdown e oferece prática de código em uma interface web.",
        alt: "Interface real do BunkerCode exibindo uma lição do Módulo 00 com exemplo de código JavaScript em tema escuro",
        stackLine: "Monorepo PNPM · TypeScript · React · Node.js · NestJS",
        primaryCtaLabel: "Conhecer projeto",
      },
      en: {
        eyebrow: "FEATURED PROJECT",
        status: "In Development",
        description:
          "Self-authored fullstack platform for learning to code that organizes courses and Markdown lessons and offers hands-on coding practice in a web interface.",
        alt: "Real BunkerCode interface showing a Module 00 lesson with a JavaScript code example in dark mode",
        stackLine: "PNPM Monorepo · TypeScript · React · Node.js · NestJS",
        primaryCtaLabel: "Explore Project",
      },
    },
  },
  {
    id: "cadisk",
    title: "Cadisk",
    featured: false,
    image: cadiskScreen,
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
        alt: "Interface real do Cadisk exibindo o odontograma interativo com dentes selecionados e cálculo de valores",
        stackLine: "Full Stack · React · Node.js · PostgreSQL · PWA",
      },
      en: {
        eyebrow: "CLIENT PROJECT",
        status: "Freelance Work",
        description:
          "System built to organize the operational workflow of dental prosthesis laboratories, centralizing cases, clients, deadlines, deliveries, financial tracking, and visual tooth selection via an interactive odontogram.",
        alt: "Real Cadisk interface showing the interactive odontogram with selected teeth and case pricing",
        stackLine: "Full Stack · React · Node.js · PostgreSQL · PWA",
      },
    },
  },
  {
    id: "bunkermode",
    title: "BunkerMode",
    featured: false,
    image: bunkermodeScreen,
    stack: ["Full Stack", "TypeScript", "React", "NestJS", "PostgreSQL", "PWA"],
    links: {
      liveDemo: "https://bunkermode.henriquefreitas.tech/",
      github: "https://github.com/hfreitasdev/BunkerMode",
    },
    content: {
      pt: {
        eyebrow: "PROJETO AUTORAL",
        status: "Versão concluída",
        description:
          "Aplicação de organização pessoal que reúne planejamento, objetivos, tarefas e acompanhamento de atividades em uma experiência integrada.",
        alt: "Interface real do BunkerMode exibindo a tela de objetivos e tarefas vinculadas em tema escuro",
        stackLine: "Full Stack · TypeScript · React · NestJS · PostgreSQL · PWA",
      },
      en: {
        eyebrow: "PERSONAL PROJECT",
        status: "Completed Version",
        description:
          "Personal organization application that brings together planning, goals, tasks, and activity tracking in an integrated experience.",
        alt: "Real BunkerMode interface showing the goals view and linked tasks in dark mode",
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
