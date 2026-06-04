"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { cn } from "@/lib/utils";
import { IconX } from "@tabler/icons-react";

export interface CardData {
  category: string;
  title: string;
  src: string;
  content: React.ReactNode;
}

export function AppleCardsCarousel({ items }: { items: React.ReactNode[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Import gsap dynamically or assume it's available globally via lib
    import("@/lib/gsap").then(({ gsap, ScrollTrigger }) => {
      if (!sliderRef.current || !containerRef.current) return;

      const slider = sliderRef.current;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const getScrollAmount = () => -(slider.scrollWidth - window.innerWidth);

        const tween = gsap.to(slider, {
          x: getScrollAmount,
          ease: "none",
        });

        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top 15%",
          end: () => `+=${getScrollAmount() * -1}`,
          pin: true,
          animation: tween,
          scrub: 1,
          invalidateOnRefresh: true,
        });
      });

      return () => mm.revert();
    });
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[600px] overflow-x-auto md:overflow-hidden">
      <div
        ref={sliderRef}
        className="flex gap-4 md:gap-8 w-max px-4 md:px-[max(1rem,calc((100vw-1200px)/2))] pt-10"
      >
        {items}
      </div>
    </div>
  );
}

export function Card({
  card,
  index,
}: {
  card: CardData;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useOutsideClick(containerRef, () => setOpen(false));

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#000000]/90 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              ref={containerRef}
              layoutId={`card-${card.title}-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[16px] bg-[var(--color-base)] shadow-[var(--shadow-neo-card)]"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--color-base)] shadow-[var(--shadow-neo-button)] active:shadow-[var(--shadow-neo-button-pressed)] text-[#6c6c6c] hover:text-[#3b9eff] transition-all"
              >
                <IconX size={14} />
              </button>

              {/* Card image */}
              <div className="relative h-48 w-full overflow-hidden rounded-t-[16px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.src}
                  alt={card.title}
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.6)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-base)] to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-[11px] font-commitmono text-[#9281f7] uppercase tracking-[0.1em] mb-1">
                    {card.category}
                  </p>
                  <h3 className="text-[24px] font-inter font-semibold text-[#ffffff] tracking-[-0.8px]">
                    {card.title}
                  </h3>
                </div>
              </div>

              <div className="p-8">{card.content}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Card thumbnail */}
      <motion.div
        layoutId={`card-${card.title}-${index}`}
        onClick={() => setOpen(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative flex-shrink-0 w-72 md:w-80 cursor-pointer rounded-[16px] overflow-hidden group bg-[var(--color-base)] shadow-[var(--shadow-neo-card)] hover:shadow-[var(--shadow-neo-outer)] transition-shadow duration-300"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div style={{ transform: "translateZ(30px)" }} className="relative h-44 overflow-hidden rounded-t-[16px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.src}
            alt={card.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ filter: "brightness(0.65) saturate(0.9)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-base)] via-[var(--color-base)]/40 to-transparent" />
        </div>

        <div style={{ transform: "translateZ(40px)" }} className="p-5">
          <span className="inline-block px-2 py-0.5 rounded-[6px] shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] text-[#9281f7] text-[11px] font-commitmono mb-3">
            {card.category}
          </span>
          <h3 className="text-[17px] font-inter font-semibold text-[#ffffff] tracking-[-0.4px] leading-snug mb-2">
            {card.title}
          </h3>
          <p className="text-[12px] font-inter text-[#6c6c6c]">Click to explore →</p>
        </div>
      </motion.div>
    </>
  );
}
