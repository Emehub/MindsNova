import { ArrowRight, BadgeCheck, Compass, FileText, Lock, Scale, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutTabs } from "@/components/site/AboutTabs";
import { MemberCard } from "@/components/site/MemberCard";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/ui";
import { SITE } from "@/lib/catalog";
import { getSetting } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Governance and leadership",
  description: "How MindsNova Hub is led and governed: our legal status, leadership team and commitments to safeguarding, data protection and accountability.",
  alternates: { canonical: "/about/governance" },
};

const STRUCTURE = [
  {
    icon: BadgeCheck,
    title: "Registered social enterprise",
    text: `MindsNova Hub is registered with the Registrar of Companies, Ghana, registration number ${SITE.legal.registrationNo}.`,
  },
  {
    icon: Compass,
    title: "Clear leadership",
    text: "Our Team Lead sets our direction and is accountable for our work, supported by a core team who plan and deliver our programs.",
  },
  {
    icon: Users,
    title: "Powered by people",
    text: "Mentors, speakers and volunteers share their time and experience, guided by our safeguarding and conduct standards.",
  },
];

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: "Safeguarding first",
    text: "The safety and wellbeing of every young person comes first. Everyone who works with young people on our behalf follows our safeguarding policy.",
    href: "/safeguarding",
    cta: "Read our safeguarding policy",
  },
  {
    icon: Lock,
    title: "Protecting your data",
    text: "We collect only what we need, keep it secure and handle personal information in line with Ghana's Data Protection Act, 2012 (Act 843).",
    href: "/privacy",
    cta: "Read our privacy policy",
  },
  {
    icon: Scale,
    title: "Transparency and accountability",
    text: "We are honest about what we do and what we achieve. We only share impact figures we can verify, and we welcome questions from partners and participants.",
    href: "/contact",
    cta: "Contact us",
  },
  {
    icon: FileText,
    title: "Integrity and inclusion",
    text: "We act fairly and respectfully, and design our programs so that young people, especially girls and young women, feel welcome and able to take part.",
    href: "/terms",
    cta: "Read our terms",
  },
];

export default async function GovernancePage() {
  const team = await getSetting("team");
  const leaders = team.members.filter((m) => m.name.trim() && m.group === "Team Members");

  return (
    <>
      <PageHero
        eyebrow="Governance and leadership"
        title="Led with purpose. Run with integrity."
        intro="Good governance is how we earn the trust of young people, families and partners. Here is how MindsNova Hub is set up, who leads it and the standards we hold ourselves to."
      />
      <AboutTabs active="/about/governance" />

      {/* Structure */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="How we are set up" title="Our structure." />
          <ul className="grid gap-6 md:grid-cols-3">
            {STRUCTURE.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal card p-6 sm:p-7">
                <span className="icon-tile"><Icon className="size-6" aria-hidden="true" /></span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      {leaders.length ? (
        <section className="section bg-accent-50">
          <div className="container-page">
            <SectionHeading
              eyebrow="Leadership"
              title="Our leadership team."
              action={<Link href="/about/team" className="link-arrow">Meet the whole team <ArrowRight className="size-4" aria-hidden="true" /></Link>}
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {leaders.map((m, i) => <MemberCard key={`${m.name}-${i}`} m={m} />)}
            </div>
          </div>
        </section>
      ) : null}

      {/* Commitments */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Our commitments" title="The standards we hold ourselves to." />
          <ul className="grid gap-6 md:grid-cols-2">
            {COMMITMENTS.map(({ icon: Icon, title, text, href, cta }) => (
              <li key={title} className="reveal card flex gap-5 p-6 sm:p-7">
                <span className="icon-tile"><Icon className="size-6" aria-hidden="true" /></span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-muted">{text}</p>
                  <Link href={href} className="link-arrow mt-4 text-sm">{cta} <ArrowRight className="size-4" aria-hidden="true" /></Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Lend us your experience."
        text="As MindsNova Hub grows, we welcome experienced professionals who want to guide our work as mentors and advisers."
      >
        <Link href="/get-involved#mentor" className="btn-primary">Get involved <ArrowRight className="size-4" aria-hidden="true" /></Link>
        <Link href="/contact" className="btn-outline">Contact us</Link>
      </CtaBand>
    </>
  );
}
