"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

export default function VelocityMarquee({ text }: { text: string }) {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(textRef.current, {
      xPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });
  }, { scope: container });

  return (
    <div ref={container} className="relative w-full overflow-hidden bg-transparent py-16 border-y border-[#292d30]/30 my-8">
      <div 
        ref={textRef} 
        className="flex whitespace-nowrap text-[64px] md:text-[96px] font-mono text-[#292d30] uppercase tracking-tighter opacity-80"
        style={{ width: "200%" }}
      >
        <span className="w-1/2 flex-shrink-0">{text} &nbsp;</span>
        <span className="w-1/2 flex-shrink-0">{text} &nbsp;</span>
      </div>
    </div>
  );
}
