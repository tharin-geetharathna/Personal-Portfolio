"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavigationLink = readonly [label: string, href: string, title: string];

export function HeaderNavigation({ links }: { links: readonly NavigationLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>();
  const navigation = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const activeHref = pathname.startsWith("/projects/") ? "/#work" : pathname === "/" ? activeSection : undefined;

  useEffect(() => {
    if (pathname !== "/") return;
    let frame: number | undefined;

    function scheduleSectionCheck() {
      if (frame !== undefined) return;

      frame = requestAnimationFrame(() => {
        frame = undefined;
        const readingLine = Math.min(180, window.innerHeight * 0.3);
        let current: string | undefined;
        for (const [, href] of links) {
          const section = document.getElementById(href.slice(2));
          if (section && section.getBoundingClientRect().top <= readingLine) current = href;
        }
        setActiveSection(current);
      });
    }

    scheduleSectionCheck();
    window.addEventListener("scroll", scheduleSectionCheck, { passive: true });
    window.addEventListener("resize", scheduleSectionCheck);
    window.addEventListener("hashchange", scheduleSectionCheck);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSectionCheck);
      window.removeEventListener("resize", scheduleSectionCheck);
      window.removeEventListener("hashchange", scheduleSectionCheck);
    };
  }, [links, pathname]);

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !navigation.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  return (
    <>
      <nav aria-label="Main navigation" className="main-navigation">
        {links.map(([label, href, title]) => (
          <Link key={href} href={href} title={title} aria-label={title} aria-current={activeHref === href ? "location" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <Collapsible.Root
        ref={navigation}
        className="mobile-navigation"
        open={open}
        onOpenChange={setOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            setOpen(false);
            trigger.current?.focus();
          }
        }}
      >
        <Collapsible.Trigger ref={trigger} className={cn(buttonVariants({ variant: "outline" }), "mobile-menu-button min-h-11 rounded-full px-3")}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          {open ? "Close menu" : "Menu"}
        </Collapsible.Trigger>
        <Collapsible.Panel className="mobile-menu-panel">
          <nav aria-label="Mobile navigation" className="site-shell mobile-menu-links">
            {links.map(([, href, title]) => (
              <Link key={href} href={href} onNavigate={() => setOpen(false)} aria-current={activeHref === href ? "location" : undefined}>
                {title}
              </Link>
            ))}
          </nav>
        </Collapsible.Panel>
      </Collapsible.Root>
    </>
  );
}
