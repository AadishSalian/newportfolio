"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ExpandableCardList, ExpandableCardData } from "@/components/ui/expandable-card";
import SplitTextReveal from "@/components/ui/split-text-reveal";

const experienceCards: ExpandableCardData[] = [
  {
    title: "Full Stack Developer",
    description: "Freelance · 2023 – Present",
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200&q=80",
    ctaText: "View Work",
    ctaLink: "#projects",
    content: () => (
      <div className="space-y-2.5 text-[#a1a4a5] font-sans text-[14px] leading-[1.5]">
        <p>• Designed and built full-stack web applications for clients across fintech, SaaS, and e-commerce.</p>
        <p>• Delivered 10+ projects using Next.js, PostgreSQL, and tRPC — averaging sub-2s page loads.</p>
        <p>• Integrated AI features (RAG pipelines, semantic search) using OpenAI API and pgvector.</p>
        <p>• Automated deployment pipelines with GitHub Actions and Vercel.</p>
        <div className="flex gap-2 flex-wrap pt-2">
          {["Next.js", "TypeScript", "PostgreSQL", "tRPC", "OpenAI"].map((t) => (
            <span key={t} className="px-2 py-0.5 text-[12px] font-mono border border-[#292d30] rounded-[6px] text-[#9281f7]">{t}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Open Source Contributor",
    description: "Various Projects · 2022 – Present",
    src: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=200&q=80",
    ctaText: "GitHub",
    ctaLink: "https://github.com",
    content: () => (
      <div className="space-y-2.5 text-[#a1a4a5] font-sans text-[14px] leading-[1.5]">
        <p>• Contributed to open-source React libraries, submitting PRs for bug fixes and performance improvements.</p>
        <p>• Maintained 5+ personal open-source repositories with combined 200+ GitHub stars.</p>
        <p>• Published npm packages including a React hooks utility library with zero dependencies.</p>
        <div className="flex gap-2 flex-wrap pt-2">
          {["TypeScript", "React", "Node.js", "Vitest", "npm"].map((t) => (
            <span key={t} className="px-2 py-0.5 text-[12px] font-mono shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] rounded-[6px] text-[#9281f7]">{t}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "AI & ML Projects",
    description: "Personal Research · 2023 – Present",
    src: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=200&q=80",
    ctaText: "Explore",
    ctaLink: "#projects",
    content: () => (
      <div className="space-y-2.5 text-[#a1a4a5] font-sans text-[14px] leading-[1.5]">
        <p>• Built production-ready AI applications leveraging LLMs, RAG architecture, and vector databases.</p>
        <p>• Developed semantic search systems querying 100k+ documents in &lt;100ms.</p>
        <p>• Created data pipelines for preprocessing, embedding, and indexing unstructured text data.</p>
        <div className="flex gap-2 flex-wrap pt-2">
          {["Python", "OpenAI", "LangChain", "pgvector", "FastAPI"].map((t) => (
            <span key={t} className="px-2 py-0.5 text-[12px] font-mono shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] rounded-[6px] text-[#9281f7]">{t}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Finance & Quantitative Projects",
    description: "Personal · 2022 – Present",
    src: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&q=80",
    ctaText: "Explore",
    ctaLink: "#projects",
    content: () => (
      <div className="space-y-2.5 text-[#a1a4a5] font-sans text-[14px] leading-[1.5]">
        <p>• Built algorithmic trading bots and backtesting frameworks using Python and real-time market data.</p>
        <p>• Developed portfolio analysis tools tracking P&L, Sharpe ratio, and risk exposure.</p>
        <p>• Applied machine learning models (LSTM, XGBoost) for price prediction research.</p>
        <div className="flex gap-2 flex-wrap pt-2">
          {["Python", "Pandas", "Redis", "WebSockets", "Chart.js"].map((t) => (
            <span key={t} className="px-2 py-0.5 text-[12px] font-mono shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] rounded-[6px] text-[#9281f7]">{t}</span>
          ))}
        </div>
      </div>
    ),
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".experience-header-anim",
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="experience" className="py-16 md:py-[120px] px-4" ref={containerRef}>
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-16">
          <p
            className="experience-header-anim text-[12px] font-mono text-[#6c6c6c] uppercase tracking-[0.1em] mb-2 opacity-0"
          >
            Career
          </p>
          <h2
            className="experience-header-anim text-[40px] md:text-[56px] font-sans font-normal text-[#ffffff] leading-none opacity-0"
            style={{ letterSpacing: "-0.05em" }}
          >
            <SplitTextReveal text="What I've worked on" delay={0.1} />
          </h2>
        </div>
        <ExpandableCardList cards={experienceCards} />
      </div>
    </section>
  );
}
