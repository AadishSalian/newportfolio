"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function AmbientBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);
  const orb3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ultra-smooth, realistic volumetric light movement
    gsap.to(orb1.current, {
      x: "20vw",
      y: "15vh",
      duration: 25,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    gsap.to(orb2.current, {
      x: "-25vw",
      y: "20vh",
      duration: 30,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 2
    });
    
    gsap.to(orb3.current, {
      x: "15vw",
      y: "-20vh",
      duration: 35,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 5
    });
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full bg-[#000000] overflow-hidden pointer-events-none">
      
      {/* 
        1. Faint Grid 
        Creates a technical, architectural feel.
      */}
      <div 
        className="absolute inset-0 z-10 opacity-[0.03]" 
        style={{ 
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }} 
      />

      {/* 
        2. Film Grain / Noise
        Adds photorealistic texture to the lights.
      */}
      <div 
        className="absolute inset-0 z-20 opacity-[0.04] mix-blend-overlay" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />
      
      {/* 
        3. Volumetric Lights
        Massive, heavily blurred orbs acting as light sources.
      */}
      <div className="absolute inset-0 z-0 filter blur-[120px] opacity-20 mix-blend-screen">
        <div ref={orb1} className="absolute top-[0%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-[#3b9eff]" />
        <div ref={orb2} className="absolute top-[40%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-[#9281f7]" />
        <div ref={orb3} className="absolute bottom-[-10%] left-[30%] w-[60vw] h-[60vw] rounded-full bg-[#ffffff]" />
      </div>

      {/* 
        4. Radial Vignette 
        Keeps the edges of the screen pitch black, focusing light in the center.
      */}
      <div className="absolute inset-0 z-30 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#000000_100%)] opacity-70" />
      
    </div>
  );
}
