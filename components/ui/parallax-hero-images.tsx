"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ParallaxHeroImagesProps {
  images?: string[];
}

const defaultImages = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
  "https://images.unsplash.com/photo-1550439062-609e1531270e?w=400&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80",
  "https://images.unsplash.com/photo-1592609931095-54a2168ae893?w=400&q=80",
];

const imagePositions = [
  { x: "-38%", y: "-15%", rotate: -12, delay: 0, scale: 0.78, floatClass: "float-slow" },
  { x: "30%",  y: "-25%", rotate: 8,   delay: 0.1, scale: 0.72, floatClass: "float-medium" },
  { x: "-48%", y: "25%",  rotate: 6,   delay: 0.2, scale: 0.65, floatClass: "float-fast" },
  { x: "42%",  y: "20%",  rotate: -8,  delay: 0.15, scale: 0.70, floatClass: "float-medium" },
  { x: "-20%", y: "50%",  rotate: 12,  delay: 0.05, scale: 0.60, floatClass: "float-slow" },
  { x: "18%",  y: "52%",  rotate: -5,  delay: 0.25, scale: 0.62, floatClass: "float-fast" },
];

export default function ParallaxHeroImages({ images = defaultImages }: ParallaxHeroImagesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax transforms for different depths
  const y1 = useTransform(scrollY, [0, 600], [0, -120]);
  const y2 = useTransform(scrollY, [0, 600], [0, -80]);
  const y3 = useTransform(scrollY, [0, 600], [0, -50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const parallaxValues = [y1, y2, y3, y1, y2, y3];

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {images.slice(0, 6).map((src, idx) => {
        const pos = imagePositions[idx];
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: pos.scale * 0.8 }}
            animate={{ opacity: 1, scale: pos.scale }}
            transition={{ duration: 0.8, delay: pos.delay + 0.5, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              x: pos.x,
              y: parallaxValues[idx],
              rotate: pos.rotate,
              opacity,
              zIndex: 1,
            }}
            className={pos.floatClass}
          >
            <div className="relative overflow-hidden rounded-xl border border-[#292d30] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Project showcase ${idx + 1}`}
                className="w-[160px] md:w-[200px] h-[110px] md:h-[140px] object-cover"
                style={{ filter: "brightness(0.7) saturate(0.8)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/60 to-transparent" />
            </div>
          </motion.div>
        );
      })}

      {/* Subtle radial glow in center */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,158,255,0.04) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
