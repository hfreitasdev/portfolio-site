export type Locale = "pt" | "en";

export const DEFAULT_LOCALE: Locale = "pt";
export const LOCALES: readonly Locale[] = ["pt", "en"] as const;
export const SITE_URL = "https://henriquefreitas.tech";

export const PROFILE_LINKS = {
  email: "henriquefreitasdev@gmail.com",
  mailto: "mailto:henriquefreitasdev@gmail.com",
  linkedin: "https://www.linkedin.com/in/hfreitasdev/",
  github: "https://github.com/hfreitasdev",
  cv: "/assets/pdf/HenriqueFreitasCV.pdf",
} as const;

export interface NavItem {
  id: "home" | "projects" | "about" | "contact";
  href: string;
  label: string;
}

export type TechIconName =
  | "typescript"
  | "nodejs"
  | "nestjs"
  | "postgresql"
  | "prisma"
  | "git"
  | "linux";

export interface CoreStackItem {
  id: TechIconName;
  label: string;
}

export const CORE_STACK: readonly CoreStackItem[] = [
  { id: "typescript", label: "TypeScript" },
  { id: "nodejs", label: "Node.js" },
  { id: "nestjs", label: "NestJS" },
  { id: "postgresql", label: "PostgreSQL" },
] as const;

export const TOOLS_ENV: readonly CoreStackItem[] = [
  { id: "prisma", label: "Prisma" },
  { id: "git", label: "Git" },
  { id: "linux", label: "Linux" },
] as const;

export interface SiteTranslations {
  htmlLang: "pt-BR" | "en";
  ogLocale: "pt_BR" | "en_US";
  path: "/" | "/en/";
  meta: {
    title: string;
    description: string;
    ogImage: string;
    ogImageAlt: string;
  };
  a11y: {
    skipToMain: string;
    primaryNav: string;
    drawerLabel: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    socialLinkedin: string;
    socialGithub: string;
    cvLink: string;
    projectDemoPrefix: string;
    projectGithubPrefix: string;
  };
  nav: readonly NavItem[];
  hero: {
    headline: string;
    buildingPrefix: string;
    buildingName: string;
    cvShort: string;
    portraitAlt: string;
  };
  projects: {
    title: string;
    othersHeading: string;
    liveDemo: string;
    github: string;
  };
  about: {
    title: string;
    paragraphs: readonly string[];
    downloadCv: string;
    stackHeading: string;
    toolsHeading: string;
  };
  contact: {
    title: string;
    description: string;
    emailLabel: string;
  };
  footer: {
    role: string;
  };
}

const OG_IMAGE_URL = `${SITE_URL}/assets/img/social-preview.png`;

export const translations: Record<Locale, SiteTranslations> = {
  pt: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    path: "/",
    meta: {
      title: "Henrique Freitas | Desenvolvedor com foco em Backend",
      description:
        "Portfólio de Henrique Freitas, estudante de Análise e Desenvolvimento de Sistemas com foco em backend, TypeScript, Node.js e NestJS.",
      ogImage: OG_IMAGE_URL,
      ogImageAlt: "Henrique Freitas — Desenvolvedor com foco em Backend",
    },
    a11y: {
      skipToMain: "Ir para o conteúdo principal",
      primaryNav: "Navegação principal",
      drawerLabel: "Menu de navegação",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      languageLabel: "Idioma do site",
      socialLinkedin: "Perfil no LinkedIn",
      socialGithub: "Perfil no GitHub",
      cvLink: "Baixar currículo em PDF",
      projectDemoPrefix: "Ver demonstração de",
      projectGithubPrefix: "Repositório no GitHub de",
    },
    nav: [
      { id: "home", href: "#home", label: "Início" },
      { id: "projects", href: "#projects", label: "Projetos" },
      { id: "about", href: "#about", label: "Sobre" },
      { id: "contact", href: "#contact", label: "Contato" },
    ],
    hero: {
      headline: "Henrique Freitas",
      buildingPrefix: "Em construção:",
      buildingName: "BunkerCode",
      cvShort: "Currículo (PDF)",
      portraitAlt: "Retrato monocromático de Henrique Freitas",
    },
    projects: {
      title: "Projetos",
      othersHeading: "Outros trabalhos",
      liveDemo: "Ver demonstração",
      github: "GitHub",
    },
    about: {
      title: "Sobre",
      paragraphs: [
        "Estudante de Análise e Desenvolvimento de Sistemas com foco em engenharia de software backend. Tenho interesse em arquitetura de sistemas, bancos de dados e desenvolvimento de produtos digitais, da concepção à entrega.",
        "Antes disso, trabalhei com suporte técnico em um provedor de internet, diagnosticando e resolvendo problemas de conexão tanto remotamente quanto presencialmente no local. Essa rotina me ensinou a investigar a causa-raiz de forma sistemática antes de tirar conclusões, algo que orienta como construo e depuro software hoje.",
      ],
      downloadCv: "Baixar currículo (PDF)",
      stackHeading: "Stack principal",
      toolsHeading: "Ambiente & Ferramentas",
    },
    contact: {
      title: "Contato",
      description:
        "Aberto a oportunidades e conversas sobre desenvolvimento backend e produto.",
      emailLabel: "E-mail direto",
    },
    footer: {
      role: "Desenvolvedor com foco em Backend",
    },
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    path: "/en/",
    meta: {
      title: "Henrique Freitas | Backend-Focused Developer",
      description:
        "Portfolio of Henrique Freitas, a Systems Analysis and Development student focused on backend development with TypeScript, Node.js, and NestJS.",
      ogImage: OG_IMAGE_URL,
      ogImageAlt: "Henrique Freitas — Backend-Focused Developer",
    },
    a11y: {
      skipToMain: "Skip to main content",
      primaryNav: "Primary navigation",
      drawerLabel: "Navigation menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Site language",
      socialLinkedin: "LinkedIn profile",
      socialGithub: "GitHub profile",
      cvLink: "Download CV as PDF",
      projectDemoPrefix: "Live demo for",
      projectGithubPrefix: "GitHub repository for",
    },
    nav: [
      { id: "home", href: "#home", label: "Home" },
      { id: "projects", href: "#projects", label: "Projects" },
      { id: "about", href: "#about", label: "About" },
      { id: "contact", href: "#contact", label: "Contact" },
    ],
    hero: {
      headline: "Henrique Freitas",
      buildingPrefix: "Building:",
      buildingName: "BunkerCode",
      cvShort: "CV (PDF)",
      portraitAlt: "Monochrome portrait of Henrique Freitas",
    },
    projects: {
      title: "Projects",
      othersHeading: "Other work",
      liveDemo: "Live Demo",
      github: "GitHub",
    },
    about: {
      title: "About",
      paragraphs: [
        "Systems Analysis and Development student focused on backend software engineering. Interested in systems architecture, databases, and building digital products from conception to delivery.",
        "Before that, I worked in technical support for an internet provider, diagnosing and resolving connectivity issues both remotely and on-site. That routine taught me to investigate root causes systematically before jumping to conclusions, which guides how I build and debug software today.",
      ],
      downloadCv: "Download CV (PDF)",
      stackHeading: "Core Stack",
      toolsHeading: "Tools & Environment",
    },
    contact: {
      title: "Contact",
      description:
        "Open to opportunities and conversations about backend and product development.",
      emailLabel: "Direct email",
    },
    footer: {
      role: "Backend-Focused Developer",
    },
  },
};

export function getTranslations(locale: Locale): SiteTranslations {
  return translations[locale];
}

export function getCanonicalUrl(locale: Locale): string {
  return new URL(translations[locale].path, SITE_URL).toString();
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "pt" ? "en" : "pt";
}
