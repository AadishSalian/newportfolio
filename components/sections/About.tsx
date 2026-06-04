"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import SplitTextReveal from "@/components/ui/split-text-reveal";

const stats = [
  { value: "3+",  label: "Years building",    color: "#3ad389" },
  { value: "20+", label: "Projects shipped",  color: "#70b8ff" },
  { value: "5+",  label: "Open source repos", color: "#baa7ff" },
  { value: "∞",   label: "Coffees consumed",  color: "#ffca16" },
];

export default function About() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(
      ".about-anim",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, { scope: container });

  return (
    <section id="about" className="py-16 md:py-[120px] px-4" ref={container}>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Bio */}
        <div>
          <p
            className="about-anim text-[12px] font-mono text-[#6c6c6c] uppercase tracking-[0.1em] mb-4 opacity-0"
          >
            $ whoami
          </p>
          <h2
            className="about-anim text-[40px] md:text-[56px] font-sans font-normal text-[#ffffff] leading-none mb-8 opacity-0"
            style={{ letterSpacing: "-0.05em" }}
          >
            <SplitTextReveal text="Behind the code" delay={0.1} />
          </h2>
          <div
            className="about-anim space-y-4 opacity-0"
          >
            <p className="text-[16px] font-sans font-normal text-[#a1a4a5] leading-[1.5]">
              Hi, I&apos;m Aadish Salian, a passionate developer and designer who enjoys building creative
              and practical digital solutions. I combine technical skills in programming with an eye for
              design to create projects that are both functional and user-friendly.
            </p>
            <p className="text-[16px] font-sans font-normal text-[#a1a4a5] leading-[1.5]">
              My interests span across software development, artificial intelligence, finance, and
              technology-driven innovation. I am constantly learning and exploring new tools, frameworks,
              and technologies to stay ahead in the rapidly evolving tech landscape.
            </p>
            <p className="text-[16px] font-sans font-normal text-[#a1a4a5] leading-[1.5]">
              Beyond coding, I enjoy solving complex problems, optimizing systems, and turning ideas into
              real-world applications. I believe in continuous growth, lifelong learning, and using
              technology to make a positive difference.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="about-anim p-8 rounded-[16px] border border-[#292d30] bg-transparent hover:border-[#464a4d] transition-colors duration-150 opacity-0"
            >
              <p
                className="text-[40px] font-sans font-normal leading-none mb-2"
                style={{ color: stat.color }}
              >
                {stat.value}
              </p>
              <p className="text-[14px] font-sans font-normal text-[#6c6c6c]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
