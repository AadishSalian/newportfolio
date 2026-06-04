"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { IconX, IconExternalLink } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/ui/tilt-card";

export interface ExpandableCardData {
  title: string;
  description: string;
  src: string;
  ctaText?: string;
  ctaLink?: string;
  content: () => React.ReactNode;
}

function ExpandableCard({ card }: { card: ExpandableCardData }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useOutsideClick(ref, () => setActive(false));

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  return (
    <>
      {/* Expanded modal */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#000000]/90 backdrop-blur-sm"
            />
            <motion.div
              ref={ref}
              layoutId={`card-modal-${card.title}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative z-10 w-full max-w-xl max-h-[80vh] overflow-y-auto rounded-[16px] bg-[var(--color-base)] shadow-[var(--shadow-neo-card)]"
            >
              <button
                onClick={() => setActive(false)}
                className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--color-base)] shadow-[var(--shadow-neo-button)] active:shadow-[var(--shadow-neo-button-pressed)] text-[#6c6c6c] hover:text-[#3b9eff] transition-all"
              >
                <IconX size={14} />
              </button>

              <div className="relative h-40 rounded-t-[16px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.src}
                  alt={card.title}
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.4)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-base)] to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-[24px] font-inter font-semibold text-[#ffffff] tracking-[-0.6px] leading-tight">
                    {card.title}
                  </p>
                  <p className="text-[13px] font-inter text-[#6c6c6c] mt-0.5">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-6">{card.content()}</div>
                {card.ctaLink && (
                  <a
                    href={card.ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-inter text-[#3b9eff] bg-[var(--color-base)] shadow-[var(--shadow-neo-button)] active:shadow-[var(--shadow-neo-button-pressed)] rounded-[6px] transition-shadow"
                  >
                    {card.ctaText || "Visit"}
                    <IconExternalLink size={13} />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Card row */}
      <TiltCard className="w-full">
        <motion.div
          layoutId={`card-modal-${card.title}`}
          onClick={() => setActive(true)}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="group flex items-center gap-4 p-4 rounded-[12px] bg-[var(--color-base)] shadow-[var(--shadow-neo-outer)] cursor-pointer hover:shadow-[var(--shadow-neo-button)] active:shadow-[var(--shadow-neo-inner)] transition-shadow duration-300"
        >
          {/* Company logo */}
          <div className="flex-shrink-0 w-12 h-12 rounded-[10px] shadow-[var(--shadow-neo-inner)] overflow-hidden bg-[var(--color-base)] p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.src}
              alt={card.title}
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.7)" }}
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="text-[15px] font-inter font-medium text-[#ffffff] truncate">
              {card.title}
            </p>
            <p className="text-[13px] font-inter text-[#6c6c6c] truncate">
              {card.description}
            </p>
          </div>

          {/* CTA hint */}
          <div className="flex-shrink-0">
            <span className="px-3 py-1 text-[12px] font-inter text-[#3b9eff] shadow-[var(--shadow-neo-inner)] bg-[var(--color-base)] rounded-full transition-shadow group-hover:shadow-[var(--shadow-neo-button)]">
              {card.ctaText || "Details"}
            </span>
          </div>
        </motion.div>
      </TiltCard>
    </>
  );
}

interface ExpandableCardListProps {
  cards: ExpandableCardData[];
  className?: string;
}

export function ExpandableCardList({ cards, className }: ExpandableCardListProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {cards.map((card) => (
        <ExpandableCard key={card.title} card={card} />
      ))}
    </div>
  );
}

export default ExpandableCard;
