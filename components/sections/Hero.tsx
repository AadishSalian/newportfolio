"use client";

import ContainerTextFlip from "@/components/ui/container-text-flip";
import BlurText from "@/components/ui/blur-text";
import Magnetic from "@/components/ui/magnetic";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const scrollLine = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Entrance Stagger
    gsap.fromTo(
      ".hero-anim",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.2 }
    );

    // Scroll Indicator loop
    gsap.to(scrollLine.current, {
      y: 8,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, { scope: container });

  return (
    <section
      id="hero"
      ref={container}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent"
    >
      <div className="relative z-10 flex flex-col items-center text-center gap-6 px-4 max-w-2xl">
        {/* Announcement pill */}
        <div
          className="hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-[16px] border border-[#292d30] text-[#f0f0f0] text-[14px] font-sans font-normal opacity-0"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#3ad389]"
            style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
          />
          Available for new opportunities
        </div>

        {/* Name — Domaine serif, display size */}
        <h1
          className="hero-anim text-[42px] sm:text-[56px] md:text-[72px] font-serif font-normal text-[#ffffff] leading-none opacity-0 tracking-tight"
        >
          <BlurText text="AADISH BALAKRISHNA SALIAN" delay={0.4} />
        </h1>

        {/* Role flipper */}
        <div
          className="hero-anim flex items-center gap-3 text-[18px] font-sans font-normal text-[#a1a4a5] opacity-0"
        >
          I build
          <ContainerTextFlip
            words={["web apps", "APIs", "CLIs", "dashboards", "dev tools"]}
          />
        </div>

        {/* Bio */}
        <p
          className="hero-anim max-w-lg text-[16px] font-sans font-normal text-[#a1a4a5] leading-[1.5] opacity-0"
        >
          Full-stack developer crafting performant, type-safe applications from
          database to UI. Obsessed with developer experience and clean
          architecture.
        </p>

        {/* CTAs */}
        <div
          className="hero-anim flex items-center gap-4 mt-2 opacity-0"
        >
          <Magnetic>
            <a
              href="#projects"
              id="hero-view-projects"
              className="relative overflow-hidden group inline-flex items-center justify-center px-6 py-2.5 text-[14px] font-sans font-medium text-[#ffffff] border border-[#3b9eff] rounded-[6px] transition-colors duration-300"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="absolute inset-0 bg-[#3b9eff] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]" />
              <span className="relative z-10">View Projects</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              id="hero-contact"
              className="text-[14px] font-sans font-medium text-[#f0f0f0]/80 hover:text-[#3b9eff] transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get in touch →
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-anim absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
      >
        <p className="text-[12px] font-mono text-[#464a4d] uppercase tracking-[0.15em]">scroll</p>
        <div
          ref={scrollLine}
          className="w-px h-8 bg-gradient-to-b from-[#464a4d] to-transparent"
        />
      </div>
    </section>
  );
}
