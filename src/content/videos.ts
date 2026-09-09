import type { SelectedWork } from "../types/content";

// 首頁近期精選作品：內容、圖片、影片與外部連結集中於此。
export const videoSectionContent = {
  eyebrow: "SELECTED WORKS · 2026",
  title: "近期精選作品",
  description: "從品牌企劃、數位體驗到 AI 行銷應用，將想法轉化為可以被看見、使用與驗證的作品。",
};

export const selectedWorks: SelectedWork[] = [
  {
    id: "mona-ai-concept-film",
    category: "AI × MARKETING",
    number: "01",
    title: "Mona AI Concept Film",
    description: "以 AI 生成影像與聲音設計打造的品牌概念短片，透過 Mona 的探索旅程，呈現「Imagine. Explore. Build.」的個人創作理念。",
    cta: "WATCH FILM",
    image: "/images/mona-ai-concept-film/mona-ai-concept-film-cover.png",
    alt: "Mona AI Concept Film 封面",
    kind: "video",
    videoUrl: "/videos/mona-ai-concept-film.mp4",
  },
  {
    id: "jewel-2048",
    category: "AI AGENT SIDE PROJECT",
    number: "02",
    title: "Jewel 2048｜寶石合成小遊戲",
    description: "透過 AI Agent 協作完成的互動小遊戲。合成寶石、挑戰高分，並加入清脆的水晶音效，讓快速連續合成也成為遊戲體驗的一部分。",
    cta: "立即體驗",
    alt: "Jewel 2048 寶石合成小遊戲試玩影片",
    kind: "preview",
    videoUrl: "/videos/Jewel2048.mp4",
    href: "https://resonant-jewels-2048.vercel.app/",
  },
  {
    id: "silva-lab-website",
    category: "BRAND WEBSITE",
    number: "03",
    title: "森研社｜品牌網站",
    description: "將品牌定位、視覺概念與內容架構，轉化為實際的品牌網站體驗。",
    cta: "VIEW WEBSITE",
    image: "/images/brand-radar/silva-lab-website.png",
    alt: "森研社品牌網站預覽",
    kind: "external",
    href: "https://silvalab.my.canva.site/",
  },
  {
    id: "silva-lab-brand-strategy",
    category: "BRAND STRATEGY",
    number: "04",
    title: "森研社｜品牌企劃",
    description: "從品牌定位、目標受眾到內容方向，整理品牌溝通策略與執行概念。",
    cta: "VIEW PROJECT",
    image: "/images/brand-radar/silva-lab-brand-strategy.png",
    alt: "森研社品牌企劃作品預覽",
    kind: "external",
    href: "https://canva.link/l9oxji3uh2z3b61",
  },
];
