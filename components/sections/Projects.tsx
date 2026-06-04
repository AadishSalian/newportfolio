"use client";

import { useState, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { AppleCardsCarousel, Card, CardData } from "@/components/ui/apple-cards-carousel";
import GooeyInput from "@/components/ui/gooey-input";
import SplitTextReveal from "@/components/ui/split-text-reveal";

const projects: CardData[] = [
  {
    category: "Full Stack",
    title: "DevFlow — Project Management",
    src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&q=80",
    content: (
      <div className="space-y-4">
        <p className="text-[#a1a4a5] font-sans text-[15px] leading-[1.7]">
          A full-stack project management tool built for developer teams. Features real-time
          collaboration, Kanban boards, GitHub integration, and automated CI/CD status tracking.
        </p>
        <div className="flex gap-2 flex-wrap">
          {["Next.js", "PostgreSQL", "tRPC", "Tailwind", "WebSockets"].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-[6px] border border-[#292d30] text-[#9281f7] text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2">
          <a href="#" className="text-[14px] font-sans text-[#3b9eff] hover:underline transition-colors duration-150">
            Live Demo →
          </a>
          <a href="#" className="text-[14px] font-sans text-[#f0f0f0]/70 hover:text-[#f0f0f0] transition-colors duration-150">
            GitHub
          </a>
        </div>
      </div>
    ),
  },
  {
    category: "AI / ML",
    title: "NeuralSearch — Semantic Engine",
    src: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    content: (
      <div className="space-y-4">
        <p className="text-[#a1a4a5] font-sans text-[15px] leading-[1.7]">
          Semantic search engine powered by vector embeddings. Indexes documents, code snippets,
          and notes using OpenAI embeddings stored in pgvector. Sub-50ms query latency.
        </p>
        <div className="flex gap-2 flex-wrap">
          {["Python", "FastAPI", "pgvector", "OpenAI", "React"].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-[6px] shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] text-[#9281f7] text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2">
          <a href="#" className="text-[14px] font-sans text-[#3b9eff] hover:underline transition-colors duration-150">
            Live Demo →
          </a>
          <a href="#" className="text-[14px] font-sans text-[#f0f0f0]/70 hover:text-[#f0f0f0] transition-colors duration-150">
            GitHub
          </a>
        </div>
      </div>
    ),
  },
  {
    category: "CLI Tool",
    title: "gitpilot — AI Commit Helper",
    src: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&q=80",
    content: (
      <div className="space-y-4">
        <p className="text-[#a1a4a5] font-sans text-[15px] leading-[1.7]">
          CLI tool that generates conventional commit messages from staged diffs using GPT-4.
          Supports multiple commit styles, interactive editing, and git hooks integration.
        </p>
        <div className="flex gap-2 flex-wrap">
          {["TypeScript", "Node.js", "OpenAI", "Ink", "npm"].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-[6px] shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] text-[#9281f7] text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2">
          <a href="#" className="text-[14px] font-sans text-[#3b9eff] hover:underline transition-colors duration-150">
            npm →
          </a>
          <a href="#" className="text-[14px] font-sans text-[#f0f0f0]/70 hover:text-[#f0f0f0] transition-colors duration-150">
            GitHub
          </a>
        </div>
      </div>
    ),
  },
  {
    category: "Finance",
    title: "PortfolioLens — Stock Tracker",
    src: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
    content: (
      <div className="space-y-4">
        <p className="text-[#a1a4a5] font-sans text-[15px] leading-[1.7]">
          Real-time stock portfolio tracker with P&L analysis, technical indicators, and
          AI-powered market sentiment analysis. Integrates with multiple broker APIs.
        </p>
        <div className="flex gap-2 flex-wrap">
          {["React", "Python", "Redis", "WebSockets", "Chart.js"].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-[6px] shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] text-[#9281f7] text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2">
          <a href="#" className="text-[14px] font-sans text-[#3b9eff] hover:underline transition-colors duration-150">
            Live Demo →
          </a>
          <a href="#" className="text-[14px] font-sans text-[#f0f0f0]/70 hover:text-[#f0f0f0] transition-colors duration-150">
            GitHub
          </a>
        </div>
      </div>
    ),
  },
  {
    category: "Open Source",
    title: "reacthooks-extra — Utility Library",
    src: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    content: (
      <div className="space-y-4">
        <p className="text-[#a1a4a5] font-sans text-[15px] leading-[1.7]">
          Collection of 30+ production-ready React hooks. Covers async state management,
          DOM interactions, storage, and animation. Fully typed with zero dependencies.
        </p>
        <div className="flex gap-2 flex-wrap">
          {["TypeScript", "React", "Vitest", "Rollup", "npm"].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-[6px] shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] text-[#9281f7] text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2">
          <a href="#" className="text-[14px] font-sans text-[#3b9eff] hover:underline transition-colors duration-150">
            Docs →
          </a>
          <a href="#" className="text-[14px] font-sans text-[#f0f0f0]/70 hover:text-[#f0f0f0] transition-colors duration-150">
            GitHub
          </a>
        </div>
      </div>
    ),
  },
  {
    category: "DevOps",
    title: "CloudPulse — Infrastructure Monitor",
    src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80",
    content: (
      <div className="space-y-4">
        <p className="text-[#a1a4a5] font-sans text-[15px] leading-[1.7]">
          Self-hosted infrastructure monitoring dashboard. Tracks Kubernetes pods, Docker
          containers, and cloud costs. Sends alerts via Slack, email, and PagerDuty.
        </p>
        <div className="flex gap-2 flex-wrap">
          {["Go", "Kubernetes", "Prometheus", "Next.js", "Docker"].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-[6px] shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] text-[#9281f7] text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2">
          <a href="#" className="text-[14px] font-sans text-[#3b9eff] hover:underline transition-colors duration-150">
            Live Demo →
          </a>
          <a href="#" className="text-[14px] font-sans text-[#f0f0f0]/70 hover:text-[#f0f0f0] transition-colors duration-150">
            GitHub
          </a>
        </div>
      </div>
    ),
  },
];

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(
      ".projects-anim",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, { scope: containerRef });

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="projects" className="py-16 md:py-[120px] px-4 bg-transparent" ref={containerRef}>
      {/* Header */}
      <div
        ref={headerRef}
        className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16"
      >
        <div>
          <p
            className="projects-anim text-[12px] font-mono text-[#6c6c6c] uppercase tracking-[0.1em] mb-2 opacity-0"
          >
            Selected Work
          </p>
          <h2
            className="projects-anim text-[40px] md:text-[56px] font-sans font-normal text-[#ffffff] leading-none opacity-0"
            style={{ letterSpacing: "-0.05em" }}
          >
            <SplitTextReveal text="Things I've built" delay={0.1} />
          </h2>
        </div>
        <div
          className="projects-anim opacity-0"
        >
          <GooeyInput
            placeholder="Search projects..."
            onValueChange={setSearchQuery}
            expandedWidth={220}
          />
        </div>
      </div>

      {/* Carousel */}
      {filteredProjects.length > 0 ? (
        <AppleCardsCarousel
          items={filteredProjects.map((card, i) => (
            <Card key={`${card.title}-${i}`} card={card} index={i} />
          ))}
        />
      ) : (
        <div className="text-center py-16 text-[#6c6c6c] font-sans text-[14px]">
          No projects match &quot;{searchQuery}&quot;
        </div>
      )}
    </section>
  );
}
