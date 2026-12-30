import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutTabs } from "@/components/site/AboutTabs";
import { CtaBand, EmptyState, PageHero } from "@/components/site/ui";
import { MemberCard } from "@/components/site/MemberCard";
import { getSetting, TEAM_GROUPS } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Our team",
  description: "Meet the people behind MindsNova Hub.",
  alternates: { canonical: "/about/team" },
};

export default async function TeamPage() {
  const team = await getSetting("team");
  // Volunteers have their own page (/about/volunteers).
  const members = team.members.filter((m) => m.name.trim() && m.group !== "Volunteers");
  const extra = [...new Set(members.map((m) => m.group || "Team"))].filter((g) => !(TEAM_GROUPS as readonly string[]).includes(g));
  const groups = [...TEAM_GROUPS.filter((g) => g !== "Volunteers"), ...extra]
    .map((g) => ({ name: g, people: members.filter((m) => (m.group || "Team") === g) }))
    .filter((g) => g.people.length > 0);

  return (
    <>
      <PageHero eyebrow="About us" title="The team behind MindsNova Hub." intro={team.intro} />
      <AboutTabs active="/about/team" />

      <section className="section">
        <div className="container-page space-y-16">
          {groups.length === 0 ? (
            <EmptyState title="Our team is growing">Check back soon to meet the people behind MindsNova Hub.</EmptyState>
          ) : (
            groups.map((g) => (
              <div key={g.name}>
                <h2 className="reveal text-2xl font-extrabold sm:text-3xl">{g.name}</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {g.people.map((m, i) => <MemberCard key={`${m.name}-${i}`} m={m} />)}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <CtaBand title="Want to join the team?" text="We welcome mentors, speakers and volunteers who want to help young people grow in their skills and careers.">
        <Link href="/get-involved" className="btn-primary">Get involved <ArrowRight className="size-4" aria-hidden="true" /></Link>
        <Link href="/about" className="btn-outline">Back to our story</Link>
      </CtaBand>
    </>
  );
}
