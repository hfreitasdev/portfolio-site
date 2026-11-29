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
  id: "home" | "projects" | "about" | "skills" | "contact";
  href: string;
  label: string;
}

export interface SkillGroup {
  id: "backend" | "tools";
  title: string;
  items: readonly string[];
}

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
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    themeToLight: string;
    themeToDark: string;
    socialLinkedin: string;
    socialGithub: string;
  };
  nav: readonly NavItem[];
  hero: {
    role: string;
    description: string;
    currentEyebrow: string;
    currentTitle: string;
    currentDescription: string;
    currentCta: string;
  };
  projects: {
    title: string;
    othersTitle: string;
    liveDemo: string;
    github: string;
  };
  about: {
    title: string;
    description: string;
    downloadCv: string;
  };
  skills: {
    title: string;
    description: string;
    groups: readonly SkillGroup[];
  };
  contact: {
    title: string;
    description: string;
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
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      languageLabel: "Idioma do site",
      themeToLight: "Ativar tema claro",
      themeToDark: "Ativar tema escuro",
      socialLinkedin: "Perfil no LinkedIn",
      socialGithub: "Perfil no GitHub",
    },
    nav: [
      { id: "home", href: "#home", label: "Início" },
      { id: "projects", href: "#projects", label: "Projetos" },
      { id: "about", href: "#about", label: "Sobre" },
      { id: "skills", href: "#skills", label: "Habilidades" },
      { id: "contact", href: "#contact", label: "Contato" },
    ],
    hero: {
      role: "Desenvolvedor com foco em Backend",
      description:
        "Desenvolvo aplicações backend e APIs, com estudos focados em TypeScript, Node.js e NestJS.",
      currentEyebrow: "ATUALMENTE DESENVOLVENDO",
      currentTitle: "BunkerCode",
      currentDescription:
        "Uma plataforma autoral de aprendizagem de programação, com foco inicial em desenvolvimento backend.",
      currentCta: "Conhecer projeto",
    },
    projects: {
      title: "Projetos",
      othersTitle: "Outros trabalhos",
      liveDemo: "Ver demonstração",
      github: "GitHub",
    },
    about: {
      title: "Sobre",
      description:
        "Estudante de Análise e Desenvolvimento de Sistemas com foco em backend. Antes disso, trabalhei com suporte técnico em um provedor de internet, diagnosticando e resolvendo problemas de conexão tanto remotamente quanto presencialmente no local. Essa experiência me ensinou a analisar problemas de forma sistemática antes de tirar conclusões, algo que hoje orienta meu trabalho com backend.",
      downloadCv: "Baixar currículo",
    },
    skills: {
      title: "Minhas habilidades",
      description:
        "Estas são as tecnologias e ferramentas com as quais trabalho.",
      groups: [
        {
          id: "backend",
          title: "Backend",
          items: [
            "TypeScript",
            "Node.js",
            "NestJS",
            "PostgreSQL",
            "REST APIs",
          ],
        },
        {
          id: "tools",
          title: "Ferramentas e ambiente",
          items: ["Git / GitHub", "Linux / CLI"],
        },
      ],
    },
    contact: {
      title: "Contato",
      description:
        "Estou aberto a oportunidades e conversas sobre desenvolvimento backend.",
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
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Site language",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      socialLinkedin: "LinkedIn profile",
      socialGithub: "GitHub profile",
    },
    nav: [
      { id: "home", href: "#home", label: "Home" },
      { id: "projects", href: "#projects", label: "Projects" },
      { id: "about", href: "#about", label: "About" },
      { id: "skills", href: "#skills", label: "Skills" },
      { id: "contact", href: "#contact", label: "Contact" },
    ],
    hero: {
      role: "Backend-Focused Developer",
      description:
        "I build backend applications and APIs, focusing my studies on TypeScript, Node.js, and NestJS.",
      currentEyebrow: "CURRENTLY BUILDING",
      currentTitle: "BunkerCode",
      currentDescription:
        "A self-authored programming learning platform, initially focused on backend development.",
      currentCta: "Explore Project",
    },
    projects: {
      title: "Projects",
      othersTitle: "Other Projects",
      liveDemo: "Live Demo",
      github: "GitHub",
    },
    about: {
      title: "About",
      description:
        "Systems Analysis and Development student focused on backend. Before that, I worked in technical support for an internet provider, diagnosing and resolving connectivity issues both remotely and on-site. That experience taught me to analyze problems systematically before jumping to conclusions, which now guides how I approach backend work.",
      downloadCv: "Download CV",
    },
    skills: {
      title: "My Skills",
      description: "These are the technologies and tools I work with.",
      groups: [
        {
          id: "backend",
          title: "Backend",
          items: [
            "TypeScript",
            "Node.js",
            "NestJS",
            "PostgreSQL",
            "REST APIs",
          ],
        },
        {
          id: "tools",
          title: "Tools & Environment",
          items: ["Git / GitHub", "Linux / CLI"],
        },
      ],
    },
    contact: {
      title: "Contact",
      description:
        "I'm open to opportunities and conversations about backend development.",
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
