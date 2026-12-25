import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { AxonectWorkflow } from "@/components/axonect-workflow";
import { ContactForm } from "@/components/contact-form";
import { PortfolioMotion } from "@/components/portfolio-motion";
import { ProjectGallery } from "@/components/project-gallery";
import { SocialLinks } from "@/components/social-links";
import { ToolDirectory } from "@/components/tool-directory";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { certifications, platformGroups, profile, projects } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="section-heading">
      <h2 id={id} className="section-title">{children}</h2>
      <span data-section-rule aria-hidden="true" />
    </div>
  );
}

const iit = { name: "Informatics Institute of Technology", role: "Teaching institution · Sri Lanka", logo: "iit" };
const universities = [
  { name: "Robert Gordon University", role: "Awarding university · Scotland, UK", logo: "rgu" },
  iit,
];

function SchoolIdentity({ name, logo, role }: { name: string; logo: string; role?: string }) {
  return (
    <div className="school-identity">
      <span className="school-mark"><Image src={`/organizations/${logo}.png`} alt="" width={62} height={32} /></span>
      <div>
        <p className="text-sm font-semibold">{name}</p>
        {role && <p className="mt-0.5 text-xs text-muted-foreground">{role}</p>}
      </div>
    </div>
  );
}

function EducationDate({ children, ongoing = false }: { children: string; ongoing?: boolean }) {
  return (
    <div className="education-meta">
      <span className="education-marker" aria-hidden="true" />
      <p className="education-date">{children}</p>
      <Badge className={cn("education-status", ongoing ? "status-ongoing" : "status-complete")}>
        {ongoing ? "In progress" : "Completed"}
      </Badge>
    </div>
  );
}

export default function Home() {
  const contactKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

  return (
    <PortfolioMotion>
      <section className="home-hero" aria-labelledby="intro-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="intro-title" className="hero-name" aria-label={profile.name}>
              <span className="hero-line"><span data-hero-line>Tharin</span></span>{" "}
              <span className="hero-line"><span data-hero-line>Geetharathna</span></span>
            </h1>
            <div className="hero-details" data-hero-copy>
              <p className="hero-role text-pretty">Data Science Intern @Axonect | 3x Microsoft AI Associate</p>
              <p className="hero-profile mt-3 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Turning emerging AI capabilities into practical applications through intelligent automation, agentic systems, and data-driven solutions that address real-world challenges.
              </p>
              <div className="hero-actions mt-7 flex flex-wrap gap-3">
                <Link href="#work" className={cn(buttonVariants(), "action min-h-11 rounded-full px-5")}>
                  Explore my work <ArrowDown aria-hidden="true" />
                </Link>
                <a href="/tharin-geetharathna-cv.pdf" download className={cn(buttonVariants({ variant: "outline" }), "action min-h-11 rounded-full px-5")}>
                  Download CV <Download aria-hidden="true" />
                </a>
              </div>
              <div className="hero-socials mt-3"><SocialLinks /></div>
              <p className="hero-location">
                <Image src="/organizations/sri-lanka.svg" alt="" width={24} height={12} className="rounded-xs" />
                Sri Lanka
              </p>
            </div>
          </div>
          <figure className="portrait-panel">
            <div className="portrait-frame" data-hero-portrait>
              <Image src="/profile-photo.png" alt="Tharin Geetharathna in a dark suit" fill sizes="(max-width: 599px) 100vw, 46vw" className="portrait-image" preload />
            </div>
          </figure>
        </div>
      </section>

      <section id="credentials" aria-labelledby="credentials-title" className="work-surface">
        <div className="site-shell section-space">
          <SectionHeading id="credentials-title">Certifications</SectionHeading>
          <p className="credential-issuer">Microsoft Learn</p>
          <ul className="credential-gallery">
            {certifications.map((certificate) => (
              <li key={certificate.code} className="credential-item" data-level={certificate.level}>
                <a href={certificate.url} target="_blank" rel="noopener noreferrer" className="credential-link action">
                  <Image src={`/certifications/${certificate.level}.svg`} width={130} height={130} alt="" className="credential-mark" />
                  <p className="credential-name">{certificate.name}</p>
                  <span className="credential-code">{certificate.code}</span>
                  <span className="credential-verify">Verify credential <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-title" className="site-shell section-space">
        <SectionHeading id="experience-title">Experience</SectionHeading>
        <div className="experience-grid">
          <div>
            <a href="https://axonect.com/about-us/" target="_blank" rel="noopener noreferrer" className="action inline-flex min-h-11 items-center gap-3 font-semibold">
              <Image src="/organizations/axonect.png" alt="" width={32} height={32} className="size-8 object-contain" />
              Axonect <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">Data Science Intern</h3>
            <p className="mt-2 text-sm text-muted-foreground"><time dateTime="2026-06">June 2026</time> – Present</p>
            <div className="mt-8 border-t border-border pt-6">
              <h4 className="text-pretty text-lg font-semibold">One entry point for employee AI agents</h4>
              <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">
                I architected a unified chatbot for Axonect, formerly Axiata Digital Labs, and connected Microsoft Copilot Studio agents for HR and Governance, Risk and Compliance. Employees can ask questions and start workflows from the same conversation.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5">
              <p className="text-4xl leading-none font-bold tracking-tight tabular-nums sm:text-5xl">700+</p>
              <div>
                <p className="text-sm font-semibold">Employees in the intended audience</p>
                <p className="mt-1 text-sm text-muted-foreground">Sri Lanka, Malaysia, and Indonesia · In development</p>
              </div>
            </div>
          </div>
          <AxonectWorkflow />
        </div>
      </section>

      <div className="work-surface">
        <section id="work" aria-labelledby="work-title" className="site-shell section-space">
          <SectionHeading id="work-title">Projects</SectionHeading>
          <ProjectGallery projects={projects} />
        </section>

        <section id="education" aria-labelledby="education-title" className="site-shell section-space border-t border-border">
          <SectionHeading id="education-title">Education</SectionHeading>
          <div className="education-timeline" data-education>
            <div className="education-rail" aria-hidden="true"><span data-education-rail /></div>
            <ol className="education-list">
              <li className="education-entry">
                <EducationDate ongoing>Sep 2024 – Sep 2028</EducationDate>
                <div>
                  <h3>BSc (Hons) in Artificial Intelligence and Data Science</h3>
                  <div className="mt-3 flex flex-wrap gap-x-7 gap-y-3">
                    {universities.map((school) => <SchoolIdentity key={school.logo} {...school} />)}
                  </div>
                  <p className="education-achievement">Distinction in Years 1 and 2</p>
                </div>
              </li>
              <li className="education-entry">
                <EducationDate>Sep 2023 – Sep 2024</EducationDate>
                <div>
                  <h3>Foundation Degree</h3>
                  <div className="mt-3">
                    <SchoolIdentity {...iit} />
                  </div>
                  <p className="education-achievement">Distinction</p>
                </div>
              </li>
              <li className="education-entry">
                <EducationDate>2011 – 2022</EducationDate>
                <div>
                  <h3>G.C.E. Ordinary Level</h3>
                  <div className="mt-3">
                    <SchoolIdentity name="Royal Institute International School" logo="royal-institute" />
                  </div>
                  <p className="education-achievement">7 A grades · 2 B grades</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
      </div>

      <section id="stack" aria-labelledby="stack-title" className="tool-section">
        <div className="site-shell section-space">
          <ToolDirectory groups={platformGroups} />
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="border-t border-border bg-card">
        <div className="site-shell section-space">
          <SectionHeading id="contact-title">Get in touch</SectionHeading>
          <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">I’m interested in AI engineering opportunities, research, and projects we could build together.</p>
              <div className="mt-5"><SocialLinks /></div>
            </div>
            <ContactForm accessKey={contactKey} linkedin={profile.linkedin} />
          </div>
        </div>
      </section>
    </PortfolioMotion>
  );
}
