"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Braces, Database, FileText, Search } from "lucide-react";
import type { Project } from "@/lib/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const bars = [24, 34, 29, 48, 43, 62, 56, 68, 60, 82, 76, 93];

export function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!stage.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: large ? "power3.out" : "none" },
        scrollTrigger: large
          ? { trigger: stage.current, start: "top 94%", once: true }
          : { trigger: stage.current, start: "clamp(top bottom)", end: "clamp(top 53%)", scrub: 0.22 },
      })
        .from(".viz-window", { y: 54, scale: 0.87, clipPath: "inset(0 0 50% 0)", duration: large ? 0.65 : 1 })
        .from("[data-viz-mark]", { scaleY: 0.15, opacity: 0.28, transformOrigin: "bottom", stagger: { amount: 0.28 }, duration: 0.62 }, 0.12);
    });
    return () => media.revert();
  }, { scope: stage });

  return (
    <div ref={stage} className={`project-visual project-visual-${project.visual} ${large ? "is-large" : ""}`} aria-hidden="true">
      {project.visual === "forecast" ? (
        <div className="viz-window forecast-viz">
          <div className="viz-header"><span>Manufacturing output</span><span>Forecast</span></div>
          <div className="viz-bars">{bars.map((height, i) => <span key={i} data-viz-mark style={{ height: `${height}%` }} />)}</div>
          <div className="viz-legend"><span>Historical</span><span>Projected</span></div>
        </div>
      ) : project.visual === "search" ? (
        <div className="viz-window search-viz">
          <div className="viz-header"><span>Find a stay</span><Search size={15} /></div>
          <div className="viz-query"><Search size={15} /> Quiet stays by the coast</div>
          <div className="viz-search-rows"><span data-viz-mark /><span data-viz-mark /><span data-viz-mark /></div>
        </div>
      ) : project.visual === "report" ? (
        <div className="viz-window report-viz">
          <div className="viz-header"><span>Financial statements</span><FileText size={15} /></div>
          <div className="viz-report-row"><span>Revenue</span><i data-viz-mark /><i data-viz-mark /></div>
          <div className="viz-report-row"><span>Gross profit</span><i data-viz-mark /><i data-viz-mark /></div>
          <div className="viz-report-row"><span>Cash flow</span><i data-viz-mark /><i data-viz-mark /></div>
        </div>
      ) : (
        <div className="viz-window pipeline-viz">
          <div className="viz-header"><span>Matching pipeline</span><Braces size={15} /></div>
          <div className="viz-pipeline">
            <span data-viz-mark><FileText size={18} /> Résumé</span><ArrowRight size={14} /><span data-viz-mark><Database size={18} /> Retrieval</span><ArrowRight size={14} /><span data-viz-mark><Braces size={18} /> Fit report</span>
          </div>
        </div>
      )}
    </div>
  );
}
