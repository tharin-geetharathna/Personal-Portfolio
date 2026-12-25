import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main id="main-content" className="site-shell section-space">
      <p className="eyebrow mb-4">404</p>
      <h1 className="section-title">Page not found</h1>
      <p className="my-5 max-w-md leading-relaxed text-muted-foreground">This page may have moved. You can find my current projects on the portfolio homepage.</p>
      <Link href="/#work" className={cn(buttonVariants(), "min-h-11 rounded-full px-5")}><ArrowLeft size={16} aria-hidden="true" /> View my work</Link>
    </main>
  );
}
