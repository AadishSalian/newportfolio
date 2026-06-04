"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

export function CloudBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // 1. Mouse Parallax for Image
    const xToImage = gsap.quickTo(imageWrapRef.current, "x", { duration: 0.8, ease: "power3" });
    const yToImage = gsap.quickTo(imageWrapRef.current, "y", { duration: 0.8, ease: "power3" });
    
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40; // Max 40px shift
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      xToImage(-x);
      yToImage(-y);
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    
    window.addEventListener("mousemove", handleMouseMove);

    // Add Scroll Parallax to make the entire site deeply dynamic
    gsap.to(imageWrapRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    gsap.to(canvasRef.current, {
      yPercent: 25,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      }
    });

    // 2. Dynamic Canvas Starfield with Parallax & Glow
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const stars: { x: number; y: number; radius: number; alpha: number; twinkleSpeed: number; driftSpeed: number; twinkling: boolean; depth: number }[] = [];
    const numStars = 400; // More stars for richness

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.8), // Cover more sky
        radius: Math.random() * 1.5 + 0.1,
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.04 + 0.01,
        driftSpeed: Math.random() * 0.15 + 0.02,
        twinkling: Math.random() > 0.1,
        depth: Math.random() * 0.5 + 0.1 // For 3D parallax
      });
    }

    const shootingStars: { x: number; y: number; length: number; speed: number; angle: number; active: boolean }[] = [];
    let shootingStarTimeout: NodeJS.Timeout;
    
    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * width * 1.5,
        y: -20,
        length: Math.random() * 150 + 50,
        speed: Math.random() * 20 + 15,
        angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
        active: true
      });
      shootingStarTimeout = setTimeout(spawnShootingStar, Math.random() * 4000 + 2000);
    };
    shootingStarTimeout = setTimeout(spawnShootingStar, 1000);

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      const mouseOffsetX = (mouseX / width - 0.5) * 50;
      const mouseOffsetY = (mouseY / height - 0.5) * 50;

      // Draw stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        
        if (star.twinkling) {
          star.alpha += star.twinkleSpeed;
          if (star.alpha > 1 || star.alpha < 0.2) {
            star.twinkleSpeed = -star.twinkleSpeed;
          }
        }

        star.x -= star.driftSpeed;
        if (star.x < -10) {
          star.x = width + 10;
          star.y = Math.random() * (height * 0.8);
        }

        // Apply mouse parallax based on star depth
        const drawX = star.x + mouseOffsetX * star.depth;
        const drawY = star.y + mouseOffsetY * star.depth;

        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        
        // Add beautiful glow to larger stars
        if (star.radius > 1) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(255, 255, 255, ${Math.max(0, star.alpha)})`;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, star.alpha)})`;
        ctx.fill();
      }
      
      // Reset shadow for performance
      ctx.shadowBlur = 0;

      // Draw shooting stars with intense glow
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        if (!ss.active) {
          shootingStars.splice(i, 1);
          continue;
        }

        ss.x -= ss.speed * Math.cos(ss.angle);
        ss.y += ss.speed * Math.sin(ss.angle);

        if (ss.y > height || ss.x < -100) ss.active = false;

        const gradient = ctx.createLinearGradient(ss.x, ss.y, ss.x + ss.length * Math.cos(ss.angle), ss.y - ss.length * Math.sin(ss.angle));
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.2, "rgba(112, 184, 255, 0.8)"); // Subtle blue tail
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.shadowBlur = 15;
        ctx.shadowColor = "rgba(112, 184, 255, 0.8)";
        
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x + ss.length * Math.cos(ss.angle), ss.y - ss.length * Math.sin(ss.angle));
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      clearTimeout(shootingStarTimeout);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full bg-[#000000] overflow-hidden pointer-events-none">
      
      <div ref={imageWrapRef} className="absolute inset-[-5%] w-[110%] h-[110%]">
        <Image
          src="/cloud-bg.png"
          alt="Cinematic Clouds"
          fill
          priority
          className="object-cover"
        />
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10"
      />
      
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-[#000000]/40 via-[#000000]/10 to-[#000000]/80 pointer-events-none mix-blend-multiply" />
      
    </div>
  );
}
