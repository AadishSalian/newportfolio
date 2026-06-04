"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let velX = 0;
    let velY = 0;
    
    // Smooth interpolators
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3.out" });
    const rotationTo = gsap.quickTo(cursor, "rotation", { duration: 0.2, ease: "power2.out" });
    const scaleXTo = gsap.quickTo(cursor, "scaleX", { duration: 0.2, ease: "power2.out" });
    const scaleYTo = gsap.quickTo(cursor, "scaleY", { duration: 0.2, ease: "power2.out" });

    let isHovering = false;
    let lastTime = Date.now();
    let lastMouseX = mouseX;
    let lastMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      mouseX = e.clientX;
      mouseY = e.clientY;
      xTo(mouseX - 10);
      yTo(mouseY - 10);
    };

    // Calculate velocity stretching every frame
    const ticker = gsap.ticker.add(() => {
      const now = Date.now();
      const dt = Math.max(1, now - lastTime);
      
      const dx = mouseX - lastMouseX;
      const dy = mouseY - lastMouseY;
      
      velX = dx / dt;
      velY = dy / dt;
      
      const speed = Math.sqrt(velX * velX + velY * velY);
      
      if (!isHovering) {
        if (speed > 0.1) {
          const angle = Math.atan2(velY, velX) * (180 / Math.PI);
          rotationTo(angle);
          scaleXTo(1 + Math.min(speed * 0.5, 1.5));
          scaleYTo(1 - Math.min(speed * 0.1, 0.4));
        } else {
          scaleXTo(1);
          scaleYTo(1);
        }
      }

      lastTime = now;
      lastMouseX = mouseX;
      lastMouseY = mouseY;
    });

    const handleMouseEnter = () => {
      isHovering = true;
      gsap.to(cursor, { scale: 3, opacity: 0.5, duration: 0.3, ease: "power2.out" });
    };

    const handleMouseLeave = () => {
      isHovering = false;
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
    };

    window.addEventListener("mousemove", handleMouseMove);

    const attachListeners = () => {
      const interactables = document.querySelectorAll("a, button, input, textarea, [role='button']");
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });
    };

    attachListeners();
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      gsap.ticker.remove(ticker);
      observer.disconnect();
    };
  }, [isVisible]);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 w-5 h-5 bg-[#ffffff] rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ 
        transformOrigin: "center center",
        willChange: "transform" 
      }}
    />
  );
}
