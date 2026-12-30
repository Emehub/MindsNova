import { ArrowRight, Check, Leaf } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CategoryIcon } from "@/components/Icon";
import { CtaBand, PageHero, ProgramCard } from "@/components/site/ui";
import { PAGE_PHOTOS } from "@/lib/images";
import { PROGRAM_CATEGORIES, PROGRAM_GROUPS, type ProgramCategory } from "@/lib/catalog";
import { getPrograms } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Our Programs",
  description:
    "MindsNova Hub programs: education and mentorship, digital literacy and AI, enterprise development, community development and climate action.",
  alternates: { canonical: "/programs" },
};

type Program = Awaited<ReturnType<typeof getPrograms>>[number];

function CategorySection({ c, items }: { c: ProgramCategory; items: Program[] }) {
  return (
    <section id={c.slug} className="scroll-mt-40 py-10 sm:py-12" aria-labelledby={`${c.slug}-title`}>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="reveal">
          <span className="icon-tile size-14"><CategoryIcon name={c.icon} className="size-7" /></span>
          <h3 id={`${c.slug}-title`} className="mt-5 text-2xl font-extrabold sm:text-3xl">{c.title}</h3>
          <p className="mt-4 text-lg text-muted">{c.description}</p>
          <h4 className="mt-8 text-sm font-bold uppercase tracking-wider text-brand">What you can learn</h4>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {c.topics.map((t) => (
              <li key={t} className="flex items-start gap-2 text-[0.97rem] font-medium text-brand-900">
                <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          {items.length ? (
            <div className={`grid gap-6 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
              {items.map((p) => <ProgramCard key={p.id} program={p} />)}
            </div>
          ) : (
            <div className="flex h-full flex-col justify-center rounded-[var(--radius-card)] border-2 border-dashed border-line p-8 text-center">
              <p className="font-display text-lg font-bold text-brand-900">Programs in this area are being prepared.</p>
              <p className="mt-2 text-muted">Register your interest and we will contact you when an intake is confirmed.</p>
              <Link href="/apply?program=undecided" className="btn-primary mx-auto mt-6">Register interest</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <>
      <PageHero image={PAGE_PHOTOS.programs}
        eyebrow="Our programs"
        title="Practical programs for every stage of the journey."
        intro="Five program areas that help young people build confidence, learn from professionals, create opportunities and make an impact in their communities. No previous experience needed."
      />

      {/* Group jump links */}
      <nav aria-label="Program areas" className="sticky top-[calc(var(--header-space)+0.5rem)] z-30 border-b border-line bg-white/95 backdrop-blur">
        <ul className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {PROGRAM_GROUPS.map((g) => (
            <li key={g.slug} className="shrink-0">
              <a href={`#${g.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-brand-900 hover:border-brand hover:bg-accent-50">
                <CategoryIcon name={g.icon} className="size-4 text-brand" />
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page">
        {PROGRAM_GROUPS.map((g, gi) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-36 border-b border-line py-12 last:border-b-0 sm:py-14" aria-labelledby={`${g.slug}-title`}>
            <div className="reveal flex flex-wrap items-center gap-4">
              <span className="font-display text-sm font-bold text-accent">0{gi + 1}</span>
              <h2 id={`${g.slug}-title`} className="text-3xl font-semibold sm:text-[2.4rem]">{g.title}</h2>
            </div>
            <p className="reveal mt-3 max-w-3xl text-lg text-muted">{g.short}</p>

            {g.slug === "climate-action" ? (
              <div className="reveal mt-8 grid items-center gap-6 rounded-[2rem] p-8 text-white sm:p-10 md:grid-cols-[auto_1fr_auto] md:gap-8" style={{ backgroundColor: "#3F7E44" }}>
                <span className="grid size-16 place-items-center rounded-2xl bg-white/15"><Leaf className="size-8" aria-hidden="true" /></span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.08em] text-white/80">New · SDG 13 Climate Action</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Green Futures</h3>
                  <p className="mt-2 max-w-2xl text-white/85">Green career talks, women in climate leadership and climate opportunities, helping young people take part in the green economy.</p>
                </div>
                <Link href="/green-futures" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#2d5c31] transition hover:bg-white/90">
                  Explore Green Futures <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-line">
                {g.categories.map((slug) => {
                  const c = PROGRAM_CATEGORIES.find((x) => x.slug === slug)!;
                  return <CategorySection key={slug} c={c} items={programs.filter((p) => p.category === slug)} />;
                })}
              </div>
            )}
          </section>
        ))}
      </div>

      <CtaBand title="Not sure where to start?" text="Tell us about yourself and what you want to achieve. We will help you find the right program.">
        <Link href="/apply?program=undecided" className="btn-primary">Get advice <ArrowRight className="size-4" aria-hidden="true" /></Link>
        <Link href="/contact" className="btn-outline">Contact us</Link>
      </CtaBand>
    </>
  );
}
