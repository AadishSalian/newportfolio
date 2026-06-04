"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitTextReveal from "@/components/ui/split-text-reveal";
import { TiltCard } from "@/components/ui/tilt-card";

const skillGroups = [
  {
    label: "Frontend",
    skills: [
      { name: "React", color: "#70b8ff" },
      { name: "Next.js", color: "#70b8ff" },
      { name: "TypeScript", color: "#70b8ff" },
      { name: "Tailwind CSS", color: "#70b8ff" },
      { name: "Framer Motion", color: "#70b8ff" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Node.js", color: "#3ad389" },
      { name: "Python", color: "#3ad389" },
      { name: "PostgreSQL", color: "#3ad389" },
      { name: "Prisma", color: "#3ad389" },
      { name: "tRPC", color: "#3ad389" },
      { name: "Redis", color: "#3ad389" },
      { name: "FastAPI", color: "#3ad389" },
    ],
  },
  {
    label: "DevOps & Tooling",
    skills: [
      { name: "Docker", color: "#ffca16" },
      { name: "Vercel", color: "#ffca16" },
      { name: "GitHub Actions", color: "#ffca16" },
      { name: "AWS", color: "#ffca16" },
      { name: "Linux", color: "#ffca16" },
    ],
  },
  {
    label: "AI & Data",
    skills: [
      { name: "OpenAI API", color: "#ff9592" },
      { name: "LangChain", color: "#ff9592" },
      { name: "pgvector", color: "#ff9592" },
      { name: "Pandas", color: "#ff9592" },
    ],
  },
  {
    label: "Currently Learning",
    skills: [
      { name: "Rust", color: "#baa7ff" },
      { name: "Go", color: "#baa7ff" },
      { name: "Kubernetes", color: "#baa7ff" },
    ],
  },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.fromTo(
      ".skills-header-anim",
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
          toggleActions: "play none none none",
        },
      }
    );

    // Group animations
    const groups = gsap.utils.toArray<HTMLElement>(".skill-group");
    groups.forEach((group) => {
      const elements = group.querySelectorAll(".skill-pill-container");
      const label = group.querySelector(".skill-label");
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: group,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      if (label) {
        tl.fromTo(
          label,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      }

      tl.fromTo(
        elements,
        { scale: 0.8, y: 15, opacity: 0, rotationX: -10 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 0.6,
          stagger: {
            amount: 0.3,
            grid: "auto",
            from: "start"
          },
          ease: "back.out(1.5)",
        },
        "-=0.2"
      );
    });
  }, { scope: containerRef });

  return (
    <section id="skills" className="py-16 md:py-[120px] px-4">
      <div ref={containerRef} className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <p
            className="skills-header-anim text-[12px] font-mono text-[#6c6c6c] uppercase tracking-[0.1em] mb-2 opacity-0"
          >
            Stack
          </p>
          <h2
            className="skills-header-anim text-[40px] md:text-[56px] font-sans font-normal text-[#ffffff] leading-none opacity-0"
            style={{ letterSpacing: "-0.05em" }}
          >
            <SplitTextReveal text="The stack" delay={0.1} />
          </h2>
        </div>

        <div className="space-y-10">
          {skillGroups.map((group) => (
            <div key={group.label} className="skill-group">
              <p
                className="skill-label text-[12px] font-sans font-normal text-[#464a4d] uppercase tracking-[0.1em] mb-4 opacity-0"
              >
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2.5 perspective-1000">
                {group.skills.map((skill, idx) => (
                  <div key={skill.name} className="skill-pill-container opacity-0">
                    <TiltCard glareOpacity={0.15}>
                      <div
                        className="skill-pill flex items-center gap-2 px-3.5 py-2 rounded-[6px] border border-[#292d30] bg-[#000000]/40 backdrop-blur-sm hover:border-[#464a4d] transition-colors duration-150 cursor-default"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: skill.color }}
                        />
                        <span className="text-[14px] font-sans font-normal text-[#f0f0f0]">
                          {skill.name}
                        </span>
                      </div>
                    </TiltCard>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
