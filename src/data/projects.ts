import type { Lang } from "../i18n/translations";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";

export type Project = {
  slug: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  stack: string[];
  image: string;
  liveUrl?: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    slug: "flight-tracker",
    title: { en: "Flight Tracker", pt: "Rastreador de Voos" },
    description: {
      en: "Real-time flight tracker with an interactive map, airport weather, and aircraft information.",
      pt: "Rastreador de voos em tempo real com mapa interativo, clima dos aeroportos e informações das aeronaves.",
    },
    stack: ["React", "Typescript", "CSS"],
    image: project1,
    githubUrl: "https://github.com/preislerbtw/flight-tracker",
  },
  {
    slug: "web-photobooth",
    title: { en: "Web Photobooth", pt: "Cabine Fotográfica Web" },
    description: {
      en: "Interactive photo booth featuring real-time webcam capture, multiple composition layouts, and an adjustable timer.",
      pt: "Cabine fotográfica interativa com captura pela webcam em tempo real, diferentes opções de composição e temporizador ajustável.",
    },
    stack: ["React", "JavaScript", "CSS"],
    image: project2,
    githubUrl: "https://github.com/preislerbtw/web-photobooth",
  },
  {
    slug: "music-player",
    title: { en: "Music Player", pt: "Player de Música" },
    description: {
      en: "A Spotify-style desktop music player featuring local folder import, library organization, and a Python playlist downloader.",
      pt: "Player de música para desktop inspirado no Spotify, com importação de pastas locais, organização da biblioteca e um downloader de playlists em Python.",
    },
    stack: ["Electron", "React", "TypeScript", "Python", "Tailwind CSS", "MongoDB"],
    image: project3,
    githubUrl: "https://github.com/preislerbtw/music-player",
  },
  {
    slug: "nike",
    title: { en: "Nike Landing Page", pt: "Página da Nike" },
    description: {
      en: "A modern Nike landing page showcasing the latest sneakers, featuring a clean and responsive design, bold typography, and an immersive product-focused layout.",
      pt: "Página moderna da Nike que apresenta os tênis mais recentes, com design limpo e responsivo, tipografia marcante e foco imersivo nos produtos.",
    },
    stack: ["React", "JavaScript", "Tailwind CSS"],
    image: project5,
    githubUrl: "https://github.com/preislerbtw/nike-landing-page",
  },
  {
    slug: "Finance Dashboard",
    title: { en: "Finance Dashboard", pt: "Painel Financeiro" },
    description: {
      en: "A finance dashboard that provides a comprehensive overview of financial data, including income, expenses, and investment performance, with interactive charts and customizable reports.",
      pt: "Um painel financeiro que oferece uma visão abrangente dos dados financeiros, incluindo renda, despesas e desempenho de investimentos, com gráficos interativos e relatórios personalizáveis.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "Python", "Node.js", "Express", "PostgreSQL"],
    image: project6,
    githubUrl: "https://github.com/preislerbtw/finance-dashboard",
  }
];