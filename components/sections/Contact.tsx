"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { IconBrandGithub, IconBrandLinkedin, IconBrandX, IconFileText } from "@tabler/icons-react";
import Magnetic from "@/components/ui/magnetic";
import SplitTextReveal from "@/components/ui/split-text-reveal";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/yourusername", icon: <IconBrandGithub size={16} /> },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourprofile", icon: <IconBrandLinkedin size={16} /> },
  { label: "Twitter", href: "https://twitter.com/yourhandle", icon: <IconBrandX size={16} /> },
  { label: "Resume", href: "/resume.pdf", icon: <IconFileText size={16} /> },
];

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Parallax Curtain Reveal
    gsap.fromTo(
      parallaxRef.current,
      { yPercent: -50 },
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        }
      }
    );
    gsap.fromTo(
      ".contact-anim",
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="contact" className="relative overflow-hidden" ref={containerRef}>
      <div className="py-16 md:py-[120px] px-4 text-center" ref={parallaxRef}>
        <div className="max-w-xl mx-auto">
          <p
            className="contact-anim text-[12px] font-mono text-[#6c6c6c] uppercase tracking-[0.1em] mb-3 opacity-0"
        >
          Let&apos;s talk
        </p>

        <h2
          className="contact-anim text-[40px] md:text-[77px] font-serif font-normal text-[#ffffff] leading-none mb-6 opacity-0"
          style={{ letterSpacing: "-0.01em" }}
        >
          <SplitTextReveal text="Say hello." delay={0.2} />
        </h2>

        <p
          className="contact-anim text-[18px] font-sans font-normal text-[#a1a4a5] max-w-md mx-auto leading-[1.6] mb-10 opacity-0"
        >
          Open to full-time roles, contracts, and interesting collaborations.
          Response time: usually same day.
        </p>

        {/* CTA */}
        <div
          className="contact-anim mb-14 opacity-0"
        >
          <Magnetic>
            <a
              href="mailto:aadishsalian@example.com"
              id="contact-email-cta"
              className="relative overflow-hidden group inline-flex items-center gap-2.5 px-6 py-3 border border-[#3b9eff] rounded-[6px] text-[#ffffff] font-sans font-medium text-[14px] transition-colors duration-300"
            >
              <span className="relative z-10">Send an email</span>
              <div className="absolute inset-0 bg-[#3b9eff]/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
          </Magnetic>
        </div>

        {/* Social links */}
        <div
          className="contact-anim flex items-center justify-center gap-3 opacity-0"
        >
          {socialLinks.map((link) => (
            <Magnetic key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                id={`contact-${link.label.toLowerCase()}`}
                className="flex items-center gap-2 px-3.5 py-2 rounded-[16px] border border-[#292d30] text-[14px] font-sans font-normal text-[#a1a4a5] hover:text-[#f0f0f0] hover:border-[#464a4d] transition-all duration-150"
              >
                {link.icon}
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            </Magnetic>
          ))}
        </div>

        <div className="mt-20 mb-6 w-12 h-px bg-[#292d30] mx-auto" />

        <p
          className="contact-anim text-[12px] font-sans font-normal text-[#464a4d] opacity-0"
        >
          Built with Next.js · Deployed on Vercel · {new Date().getFullYear()}
        </p>
      </div>
      </div>
    </section>
  );
}
