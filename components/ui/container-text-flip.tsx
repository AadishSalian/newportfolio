"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface ContainerTextFlipProps {
  words?: string[];
  interval?: number;
  className?: string;
}

export default function ContainerTextFlip({
  words = ["web apps", "APIs", "CLIs", "dashboards", "dev tools"],
  interval = 2500,
  className,
}: ContainerTextFlipProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden rounded-[6px] border border-[#292d30] bg-[#0b0e14] px-3 py-1 min-w-[130px] h-[32px]",
        className
      )}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute text-[16px] font-inter font-medium text-[#3b9eff] whitespace-nowrap"
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
