import Link from "next/link";
import { cn } from "@/lib/utils";

/** "Our story | Our team" switch shown under the hero on the About pages (kept out of the main menu). */
export function AboutTabs({ active }: { active: "story" | "team" }) {
  const tabs = [
    { id: "story", href: "/about", label: "Our story" },
    { id: "team", href: "/about/team", label: "Our team" },
  ] as const;
  return (
    <div className="container-page pt-8 sm:pt-10">
      <nav aria-label="About MindsNova Hub" className="inline-flex rounded-full border border-line bg-white p-1 shadow-[0_8px_24px_-16px_rgb(40_36_120/0.35)]">
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={t.href}
            aria-current={active === t.id ? "page" : undefined}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
              active === t.id ? "bg-brand text-white" : "text-ink hover:bg-accent-50 hover:text-accent",
            )}
          >
            {t.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
