import Link from "next/link";
import { ABOUT_NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** Switch between the About pages, shown under the hero (mirrors the About Us menu). */
export function AboutTabs({ active }: { active: string }) {
  return (
    <div className="container-page pt-8 sm:pt-10">
      <nav aria-label="About MindsNova Hub" className="-mx-1 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        <div className="inline-flex rounded-full border border-line bg-white p-1 shadow-[0_8px_24px_-16px_rgb(40_36_120/0.35)]">
          {ABOUT_NAV.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active === t.href ? "page" : undefined}
              className={cn(
                "whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                active === t.href ? "bg-brand text-white" : "text-ink hover:bg-accent-50 hover:text-accent",
              )}
            >
              {t.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
