"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProjectVisual } from "@/components/project-visual";
import { projectCategories, type Project } from "@/lib/portfolio";

const filters = ["All projects", ...projectCategories] as const;

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All projects");
  const reduceMotion = useReducedMotion();
  const visible = filter === "All projects" ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {filters.map((label) => (
          <Button key={label} type="button" variant={filter === label ? "default" : "outline"} aria-pressed={filter === label} onClick={() => setFilter(label)} className="min-h-11 rounded-full px-4">
            {label}
          </Button>
        ))}
      </div>
      <p role="status" className="sr-only">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {visible.map((project) => (
          <motion.div key={project.slug} layout={reduceMotion ? false : "position"} transition={{ type: "spring", stiffness: 380, damping: 33 }} className="min-w-0">
            <Card className="project-card group relative h-full gap-0 overflow-hidden rounded-xl border border-border bg-card py-0 shadow-none ring-0">
              <ProjectVisual project={project} />
              <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                <Badge variant="secondary" className="w-fit">{project.category}</Badge>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  <Link href={`/projects/${project.slug}`} className="project-card-link">
                    {project.name}
                    <ArrowUpRight size={22} aria-hidden="true" className="project-arrow shrink-0" />
                  </Link>
                </h3>
                <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  );
}
