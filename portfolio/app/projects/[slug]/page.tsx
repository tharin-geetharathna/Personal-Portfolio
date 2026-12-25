import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { TechnologyMark, stackTechnology } from "@/components/technology-mark";
import { ProjectVisual } from "@/components/project-visual";
import { buttonVariants } from "@/components/ui/button";
import { profile, projects } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main-content" className="work-surface project-surface">
      <div className="site-shell project-page">
        <Link href="/#work" className="project-back inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </Link>
        <div className="project-intro max-w-4xl">
          <p className="mb-2 text-sm font-semibold text-muted-foreground">{project.category}</p>
          <h1 className="section-title">{project.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground sm:text-xl">{project.subtitle}</p>
          <a href={project.repositoryUrl ?? profile.github} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline" }), "action mt-5 min-h-11 gap-2 rounded-full px-4")}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.25.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.65 1.22 3.29.93.1-.73.39-1.23.71-1.52-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.11 2.98.73.79 1.17 1.79 1.17 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
          </svg>
            Code
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <figure className="mt-6"><div className="overflow-hidden rounded-xl border border-border"><ProjectVisual project={project} large /></div><figcaption className="mt-2 text-xs text-muted-foreground">Project illustration</figcaption></figure>
        <div className="mt-9 grid gap-8 md:grid-cols-[1fr_17rem]">
          <div className="max-w-prose">
            <h2 className="font-display text-2xl font-bold">The goal</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{project.goal}</p>
            <h2 className="mt-8 font-display text-2xl font-bold">What I built</h2>
            <ul className="mt-3 grid list-disc gap-3 ps-5 leading-relaxed text-muted-foreground">
              {project.contribution.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <aside className="h-fit rounded-2xl border border-border bg-card p-5">
            <h2 className="font-display text-xl font-bold">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((name) => (
                <li key={name} className="case-stack-item"><TechnologyMark tool={stackTechnology(name)} /> {name}</li>
              ))}
            </ul>
            <h2 className="mt-6 font-display text-xl font-bold">How it works</h2>
            <ol className="mt-3 grid list-decimal gap-2 ps-5 text-sm text-muted-foreground">
              {project.flow.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </aside>
        </div>
        <Link href={`/projects/${nextProject.slug}`} className="mt-10 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
          Next project: {nextProject.name} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
