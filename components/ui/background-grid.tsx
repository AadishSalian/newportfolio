"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useEffect } from "react";

export function BackgroundGrid() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 z-[-1] h-full w-full bg-[#000000]">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      {/* Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              800px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.05),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Vignette Mask */}
      <div className="absolute inset-0 bg-[#000000] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_30%,black_100%)] pointer-events-none" />
    </div>
  );
}
