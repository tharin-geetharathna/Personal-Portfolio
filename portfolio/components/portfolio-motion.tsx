"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PortfolioMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({
        animate: "(prefers-reduced-motion: no-preference)",
        phone: "(max-width: 599px)",
      }, ({ conditions }) => {
        if (!conditions?.animate) return;
        const phone = conditions.phone;
        const portraitReveal = phone
          ? { opacity: 0.64, duration: 0.55 }
          : { clipPath: "inset(0 0 0 100%)", duration: 0.8 };
        const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
        hero
          .from("[data-hero-line]", { yPercent: 105, duration: 0.76, stagger: 0.09 })
          .from("[data-hero-portrait]", portraitReveal, phone ? 0 : 0.08)
          .from("[data-hero-copy]", { y: 14, opacity: 0, duration: 0.46 }, 0.34);

        const portrait = root.current?.querySelector(".portrait-image");
        if (portrait && !phone) {
          gsap.fromTo(portrait, { scale: 1.03, yPercent: 0 }, {
            scale: 1.16,
            yPercent: -5,
            ease: "none",
            scrollTrigger: { trigger: portrait.closest(".home-hero"), start: "top top", end: "bottom top", scrub: 0.24 },
          });
        }

        const education = root.current?.querySelector("[data-education]");
        const rail = education?.querySelector("[data-education-rail]");
        if (education && rail) {
          gsap.from(rail, {
            scaleY: 0,
            ease: "none",
            scrollTrigger: { trigger: education, start: "top 76%", end: "bottom 42%", scrub: 0.2 },
          });
        }

        const progress = root.current?.querySelector("[data-reading-progress]");
        if (progress) {
          gsap.fromTo(progress, { scaleX: 0 }, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.18 },
          });
        }

        root.current?.querySelectorAll("[data-section-rule]").forEach((line) => {
          gsap.from(line, {
            scaleX: 0.12,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: line, start: "top 86%", once: true },
          });
        });
      });
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      if (root.current) observer.observe(root.current);
      return () => {
        observer.disconnect();
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <main id="main-content" ref={root}>
      <div className="reading-progress" data-reading-progress aria-hidden="true" />
      {children}
    </main>
  );
}
