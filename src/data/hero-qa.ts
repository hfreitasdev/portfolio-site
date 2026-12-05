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
      answer:
        "Dizem que eu devia escolher entre front e back. Mas no fim do dia, se a arquitetura falha, o banco não responde ou a interface quebra, o 'resto do produto' vira meu problema.",
    },
    {
      id: "current-stage",
      question: "Momento atual?",
      answer:
        "Muito distante do Hello World, mas ainda atravessando o deserto sozinho.",
    },
    {
      id: "truly-solo",
      question: "Sozinho mesmo?",
      answer:
        "Tenho algumas LLMs trabalhando em condições questionáveis, mas não terceirizo o senso crítico.",
    },
    {
      id: "beyond-coding",
      question: "Além da programação?",
      answer:
        "Escrevo histórias. TypeScript não é minha única ferramenta para construir mundos, embora os fictícios também me deem dores de cabeça com arquitetura.",
    },
    {
      id: "good-listener",
      question: "Sabe ouvir?",
      answer: "Em português e inglês (C1). Principalmente quando estou errado.",
    },
  ],
  en: [
    {
      id: "what-i-do",
      question: "What do you do?",
      answer:
        "People say I should pick between front and back. But at the end of the day, if the architecture fails, the database stops responding, or the UI breaks, the 'rest of the product' becomes my problem.",
    },
    {
      id: "current-stage",
      question: "Current stage?",
      answer: "Far past Hello World, still crossing the desert solo.",
    },
    {
      id: "truly-solo",
      question: "Truly solo?",
      answer:
        "I keep a few LLMs working under questionable conditions, but I never outsource critical thinking.",
    },
    {
      id: "beyond-coding",
      question: "Beyond coding?",
      answer:
        "I write stories. TypeScript isn't my only tool for building worlds, though fictional ones also give me architecture headaches.",
    },
    {
      id: "good-listener",
      question: "Good listener?",
      answer: "In Portuguese and English (C1). Especially when I'm wrong.",
    },
  ],
};

export function getHeroQA(locale: Locale): readonly HeroQAItem[] {
  return heroQA[locale];
}
