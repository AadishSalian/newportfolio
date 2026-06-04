"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lock scroll during preloader
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        if (containerRef.current) {
          containerRef.current.style.display = "none";
        }
      }
    });

    tl.to(textRef.current, {
      opacity: 1,
      duration: 0.5,
      ease: "power2.out"
    })
    .to(textRef.current, {
      opacity: 0,
      duration: 0.5,
      delay: 0.8,
      ease: "power2.in"
    })
    .to(containerRef.current, {
      yPercent: -100,
      duration: 1.0,
      ease: "expo.inOut"
    });

  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#000000]">
      <div ref={textRef} className="opacity-0 flex flex-col items-center gap-6">
        <div className="w-10 h-10 rounded-full border border-[#292d30] border-t-[#f0f0f0] animate-spin" />
        <span className="text-[12px] font-mono text-[#6c6c6c] uppercase tracking-[0.2em]">
          Initializing Experience
        </span>
      </div>
    </div>
  );
}
