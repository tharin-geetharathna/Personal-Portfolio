import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-600.css";
import "./globals.css";
import { HeaderNavigation } from "@/components/header-navigation";
import { SocialLinks } from "@/components/social-links";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: { default: "Tharin Geetharathna — AI & Data Science", template: "%s | Tharin Geetharathna" },
  description: "Tharin Geetharathna’s portfolio of AI agents, machine learning, data science, and full-stack projects.",
};

const navigation = [
  ["certs", "/#credentials", "Certifications"],
  ["work", "/#experience", "Experience"],
  ["builds", "/#work", "Projects"],
  ["edu", "/#education", "Education"],
  ["stack", "/#stack", "Platforms & Tools"],
  ["contact", "/#contact", "Get in touch"],
] as const;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="site-shell header-grid">
            <Link href="/" className="brand-link" aria-label="Tharin Geetharathna, home">
              <span aria-hidden="true">TG</span>
            </Link>
            <HeaderNavigation links={navigation} />
          </div>
        </header>
        {children}
        <footer className="border-t border-border">
          <div className="site-shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-sm">
            <p className="font-medium">{profile.name}</p>
            <SocialLinks />
          </div>
        </footer>
        {process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true" && <Analytics />}
      </body>
    </html>
  );
}
