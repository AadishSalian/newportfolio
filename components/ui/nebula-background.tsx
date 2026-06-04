"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function NebulaBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorGlow = useRef<HTMLDivElement>(null);
  const bg1 = useRef<HTMLDivElement>(null);
  const bg2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = cursorGlow.current;
    if (!glow) return;

    // Center it initially
    gsap.set(glow, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 });

    const xTo = gsap.quickTo(glow, "x", { duration: 0.8, ease: "power3" });
    const yTo = gsap.quickTo(glow, "y", { duration: 0.8, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Subtle breathing for background elements
    gsap.to(bg1.current, {
      scale: 1.2,
      opacity: 0.3,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    gsap.to(bg2.current, {
      scale: 1.2,
      opacity: 0.3,
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 2
    });

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[-1] bg-[#000000] overflow-hidden pointer-events-none">
      {/* Heavy noise overlay for texture */}
      <div 
        className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none mix-blend-overlay" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />
      
      {/* Dynamic contrasting glow that follows cursor */}
      <div 
        ref={cursorGlow} 
        className="absolute top-0 left-0 w-[45vw] h-[45vw] rounded-full pointer-events-none filter blur-[100px] opacity-50 mix-blend-screen"
        style={{
          background: "radial-gradient(circle, #00f0ff 0%, #7000ff 40%, #ff003c 80%, transparent 100%)",
          willChange: "transform"
        }}
      />
      
      {/* Background static accents */}
      <div className="absolute inset-0 z-0 filter blur-[150px] opacity-15 pointer-events-none">
        <div ref={bg1} className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-[#ff003c] mix-blend-screen" />
        <div ref={bg2} className="absolute bottom-[10%] right-[20%] w-[40vw] h-[40vw] rounded-full bg-[#00f0ff] mix-blend-screen" />
      </div>
    </div>
  );
}
