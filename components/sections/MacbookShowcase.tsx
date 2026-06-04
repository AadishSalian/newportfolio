"use client";

import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { motion } from "motion/react";

export default function MacbookShowcase() {
  return (
    <section className="bg-transparent overflow-hidden">
      <div className="text-center pt-24 pb-0 px-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[11px] font-commitmono text-[#6c6c6c] uppercase tracking-[0.15em] mb-3"
        >
          Featured Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[38px] md:text-[48px] font-inter font-semibold text-[#ffffff] tracking-[-1.5px]"
        >
          Built to ship fast
        </motion.h2>
      </div>

      <MacbookScroll
        title={
          <span className="text-[#f0f0f0] font-inter">
            Production-grade apps, from idea to deploy.
          </span>
        }
        showGradient={true}
      />
    </section>
  );
}
