import type { Locale } from "./i18n";

export interface HeroQAItem {
  id: string;
  question: string;
  answer: string;
}

export const heroQA: Record<Locale, readonly HeroQAItem[]> = {
  pt: [
    {
      id: "what-i-do",
      question: "O que você faz?",
      answer: "Backend em TypeScript — e o resto do produto quando preciso.",
    },
    {
      id: "seniority",
      question: "Senioridade?",
      answer: "Bug em produção (pelo menos com log).",
    },
    {
      id: "pronouns",
      question: "Pronomes?",
      answer: "Git / Hub.",
    },
    {
      id: "specialty",
      question: "Especialidade?",
      answer: "Caçar a causa-raiz antes de culpar o cache.",
    },
  ],
  en: [
    {
      id: "what-i-do",
      question: "What do you do?",
      answer: "TypeScript backend — plus the rest of the product when needed.",
    },
    {
      id: "seniority",
      question: "Seniority?",
      answer: "A bug in production (at least with logs).",
    },
    {
      id: "pronouns",
      question: "Pronouns?",
      answer: "Git / Hub.",
    },
    {
      id: "specialty",
      question: "Specialty?",
      answer: "Hunting root causes before blaming the cache.",
    },
  ],
};

export function getHeroQA(locale: Locale): readonly HeroQAItem[] {
  return heroQA[locale];
}
