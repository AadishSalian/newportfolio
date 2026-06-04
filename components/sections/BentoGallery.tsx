"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, ScrollTrigger, Flip } from "@/lib/gsap";
import styles from "./BentoGallery.module.css";
import { cn } from "@/lib/utils";

const images = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=2706&auto=format&fit=crop",
];

export default function BentoGallery() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!wrapRef.current || !galleryRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 641px)", () => {
      const galleryElement = galleryRef.current;
      if (!galleryElement) return;
      const galleryItems = galleryElement.querySelectorAll(`.${styles.galleryItem}`);

      // Capture initial state by temporarily adding final class
      galleryElement.classList.add(styles.galleryFinal);
      const flipState = Flip.getState(galleryItems);
      galleryElement.classList.remove(styles.galleryFinal);

      const flip = Flip.to(flipState, {
        simple: true,
        ease: "expoScale(1, 5)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "center center",
          end: "+=150%", // How long to pin (scroll distance)
          scrub: true,
          pin: wrapRef.current,
        },
      });
      
      tl.add(flip);

      // Parallax for images inside the gallery
      const images = galleryElement.querySelectorAll("img");
      images.forEach((img) => {
        gsap.to(img, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      });

      return () => gsap.set(galleryItems, { clearProps: "all" });
    });

    return () => mm.revert();
  }, { scope: wrapRef });

  return (
    <section className={styles.galleryWrap} ref={wrapRef}>
      <div className={cn(styles.gallery, styles.galleryBento)} ref={galleryRef}>
        {images.map((src, i) => (
          <div key={i} className={styles.galleryItem}>
            <Image
              src={src}
              alt={`Gallery image ${i + 1}`}
              fill
              className="object-cover scale-[1.15]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
