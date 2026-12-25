import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml } from "lucide-react";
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
            <CodeXml size={18} aria-hidden="true" />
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
