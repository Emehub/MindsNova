import { ArrowRight, CalendarDays, Camera, HandHeart, Megaphone, Mic, Sprout, TrendingUp, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutTabs } from "@/components/site/AboutTabs";
import { MemberCard } from "@/components/site/MemberCard";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/ui";
import { getSetting } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Our volunteers",
  description: "Meet the volunteers who give their time to MindsNova Hub, and find out how you can volunteer with us.",
  alternates: { canonical: "/about/volunteers" },
};

const ROLES = [
  { icon: CalendarDays, title: "Programs and sessions", text: "Help plan and host our sessions, in person and online, welcome participants and keep things running smoothly." },
  { icon: Camera, title: "Content and storytelling", text: "Design, write, film or edit content that shares our work and inspires young people." },
  { icon: Megaphone, title: "Outreach", text: "Spread the word in schools, universities and communities so more young people can join." },
  { icon: Mic, title: "Speaking and mentoring", text: "Share your career story, answer questions and guide young people as they grow." },
];

const GAINS = [
  { icon: HandHeart, title: "Make a real difference", text: "Help young people, especially girls and young women, find their confidence and their path." },
  { icon: TrendingUp, title: "Grow your own skills", text: "Gain hands-on experience in events, communication, leadership and teamwork." },
  { icon: Users, title: "Join a community", text: "Work alongside people who care about young people, technology and opportunity." },
];

export default async function VolunteersPage() {
  const team = await getSetting("team");
  const volunteers = team.members.filter((m) => m.name.trim() && m.group === "Volunteers");

  return (
    <>
      <PageHero
        eyebrow="Our volunteers"
        title="The people who give their time to make it happen."
        intro="Volunteers are at the heart of MindsNova Hub. They help us run sessions, reach more young people and tell our story, both in person and online."
      >
        <Link href="/get-involved#volunteer" className="btn-primary">Become a volunteer <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </PageHero>
      <AboutTabs active="/about/volunteers" />

      {/* Volunteers */}
      <section className="section">
        <div className="container-page">
          {volunteers.length ? (
            <>
              <SectionHeading eyebrow="Thank you" title="Meet our volunteers." />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {volunteers.map((m, i) => <MemberCard key={`${m.name}-${i}`} m={m} />)}
              </div>
            </>
          ) : (
            <div className="reveal mx-auto max-w-2xl rounded-[2rem] border-2 border-dashed border-line p-10 text-center">
              <span className="icon-tile mx-auto"><Sprout className="size-6" aria-hidden="true" /></span>
              <h2 className="mt-5 text-2xl font-semibold">Our volunteer community is just getting started.</h2>
              <p className="mt-3 text-lg text-muted">Be one of the first to join us and help shape MindsNova Hub from the beginning.</p>
              <Link href="/get-involved#volunteer" className="btn-primary mt-7">Volunteer with us</Link>
            </div>
          )}
        </div>
      </section>

      {/* Ways to volunteer */}
      <section className="section bg-accent-50">
        <div className="container-page">
          <SectionHeading eyebrow="Ways to help" title="Every skill is useful." align="center" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal card p-6">
                <span className="icon-tile"><Icon className="size-6" aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What you gain */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Why volunteer" title="Give your time, grow with us." align="center" />
          <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
            {GAINS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal group flex flex-col items-center text-center">
                <span className="icon-circle"><Icon className="size-8" aria-hidden="true" /></span>
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-3 max-w-xs text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Ready to volunteer?" text="Tell us a little about yourself and how you would like to help. We will be in touch.">
        <Link href="/get-involved#volunteer" className="btn-primary">Become a volunteer <ArrowRight className="size-4" aria-hidden="true" /></Link>
        <Link href="/about/team" className="btn-outline">Meet our team</Link>
      </CtaBand>
    </>
  );
}
