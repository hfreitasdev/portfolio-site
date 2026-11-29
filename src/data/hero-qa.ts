import type { Locale } from "./i18n";

export interface HeroQAItem {
  id: string;
  question: string;
  answer: string;
}

export const heroQA: Record<Locale, readonly HeroQAItem[]> = {
  pt: [
    {
      id: "center-divs",
      question: "Você também centraliza divs?",
      answer:
        "Só sob forte coerção. Minha zona de conforto começa onde o CSS termina: rotas, contratos e banco de dados.",
    },
    {
      id: "minimal-dark",
      question: "Por que esse site é tão escuro e direto?",
      answer:
        "Porque gradiente animado não melhora latência, e quem lê logs de madrugada aprende a respeitar a própria retina.",
    },
    {
      id: "friday-deploy",
      question: "Qual é o seu maior medo em produção?",
      answer:
        "Ouvir 'na minha máquina funciona' às 17h55 de sexta-feira, sem migration testada e sem plano de rollback.",
    },
    {
      id: "debugging-ratio",
      question: "Como você divide o tempo debugando?",
      answer:
        "Metade lendo stack traces com cara séria, a outra metade descobrindo que faltava uma variável de ambiente.",
    },
    {
      id: "light-theme",
      question: "Alguém realmente usa o botão de tema claro?",
      answer:
        "Ele existe por acessibilidade e respeito às preferências do navegador — mesmo que meu instinto ache corajoso.",
    },
  ],
  en: [
    {
      id: "center-divs",
      question: "Do you center divs too?",
      answer:
        "Only under duress. My comfort zone starts where CSS stops: routes, contracts, and databases.",
    },
    {
      id: "minimal-dark",
      question: "Why is this site so dark and direct?",
      answer:
        "Because animated gradients don't improve latency, and anyone reading logs at midnight learns to respect their retinas.",
    },
    {
      id: "friday-deploy",
      question: "What's your biggest fear in production?",
      answer:
        "Hearing 'works on my machine' at 5:55 PM on a Friday, with an untested migration and no rollback plan.",
    },
    {
      id: "debugging-ratio",
      question: "How do you split your debugging time?",
      answer:
        "Half reading stack traces very seriously, the other half realizing it was a missing environment variable.",
    },
    {
      id: "light-theme",
      question: "Does anyone actually use the light theme toggle?",
      answer:
        "It's there for accessibility and respecting browser preferences — even if my instincts call it brave.",
    },
  ],
};

export function getHeroQA(locale: Locale): readonly HeroQAItem[] {
  return heroQA[locale];
}
