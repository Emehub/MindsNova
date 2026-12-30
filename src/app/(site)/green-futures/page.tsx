import { ArrowRight, BrainCircuit, Briefcase, Leaf, Lightbulb, Mic, Search, Sprout, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Green Futures: Climate Action",
  description:
    "Green Futures is MindsNova Hub's climate action initiative, supporting UN Sustainable Development Goal 13. Green career talks, women in climate leadership, climate opportunities and more, in person and online.",
  alternates: { canonical: "/green-futures" },
};

/** Official UN colour for SDG 13 Climate Action. */
const SDG13 = "#3F7E44";

const WHY = [
  {
    icon: Briefcase,
    title: "The green economy needs digital minds",
    text: "New careers are growing in renewable energy, sustainability and climate technology, and many of them need the digital, AI and professional skills we already help young people build.",
  },
  {
    icon: Users,
    title: "Women's voices belong in climate solutions",
    text: "Climate change affects everyone, and women and young people are often among the hardest hit. We want young women to be at the table where solutions are designed.",
  },
  {
    icon: Sprout,
    title: "Young people are ready to act",
    text: "With the right knowledge, role models and opportunities, young people can turn concern about the climate into careers, ideas and action in their communities.",
  },
];

type Initiative = { icon: typeof Mic; title: string; text: string; status: "launching" | "soon"; sdgs: number[] };

const INITIATIVES: Initiative[] = [
  {
    icon: Mic,
    title: "Green Careers Talks",
    text: "Sessions, in person and online, with professionals working in renewable energy, sustainability, climate policy, environmental science and green technology, sharing how they got there and how young people can follow.",
    status: "launching",
    sdgs: [13, 8, 4],
  },
  {
    icon: Users,
    title: "Women in Climate Leadership",
    text: "Conversations with women leading climate work as scientists, founders, advocates and policymakers, alongside mentoring for young women who want to build a future in the field.",
    status: "launching",
    sdgs: [13, 5],
  },
  {
    icon: Search,
    title: "Green Opportunities",
    text: "We share climate-related scholarships, fellowships, internships, competitions and grants with our community, so young people can find their way into the green economy.",
    status: "launching",
    sdgs: [13, 8],
  },
  {
    icon: BrainCircuit,
    title: "AI for Climate",
    text: "Sessions exploring how AI and data are used to tackle climate challenges, from weather prediction and smart farming to saving energy and protecting forests.",
    status: "soon",
    sdgs: [13, 4],
  },
  {
    icon: Lightbulb,
    title: "Youth Climate Innovation Challenge",
    text: "Young people team up, choose a climate problem in their community and pitch a digital solution to a panel of experts.",
    status: "soon",
    sdgs: [13, 4, 9],
  },
];

const SDG_COLORS: Record<number, string> = { 4: "#C5192D", 5: "#FF3A21", 8: "#A21942", 9: "#FD6925", 13: SDG13 };

function Status({ status }: { status: Initiative["status"] }) {
  return status === "launching" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: SDG13 }}>
      <span className="size-1.5 animate-pulse rounded-full bg-white" aria-hidden="true" /> Launching
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-accent-100 px-3 py-1 text-xs font-bold text-brand-800">Coming soon</span>
  );
}

export default function GreenFuturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Green Futures · SDG 13 Climate Action"
        title="Empowering minds for a greener future."
        intro="Green Futures is our climate action initiative. We connect young people, especially young women, with the experts, skills and opportunities they need to take part in the green economy and shape solutions to climate change."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#initiatives" className="btn-primary">Explore the initiatives</a>
          <Link href="/get-involved#partner" className="btn-outline">Partner with us</Link>
        </div>
      </PageHero>

      {/* Why climate */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why climate action"
            title="The climate crisis needs young minds."
            intro="Climate action is not a separate cause for us. It is where our work on digital skills, careers and empowering women meets one of the biggest challenges of our time."
            align="center"
          />
          <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
            {WHY.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal group flex flex-col items-center text-center">
                <span className="icon-circle" style={{ backgroundColor: SDG13 }}><Icon className="size-8" aria-hidden="true" /></span>
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-3 max-w-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SDG 13 commitment */}
      <section className="section bg-accent-50">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          <div className="reveal mx-auto grid size-44 place-items-center rounded-[2rem] text-white shadow-lift sm:size-52" style={{ backgroundColor: SDG13 }}>
            <div className="text-center">
              <Leaf className="mx-auto size-10" aria-hidden="true" />
              <p className="mt-2 font-display text-5xl font-bold leading-none">13</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.08em]">Climate Action</p>
            </div>
          </div>
          <div className="reveal">
            <p className="eyebrow">Our SDG commitment</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-[2.4rem] sm:leading-[1.15]">Supporting UN Sustainable Development Goal 13.</h2>
            <p className="mt-5 text-lg text-muted">
              SDG 13 calls for urgent action to combat climate change and its impacts, including better education and awareness. Green Futures adds this goal to our existing
              commitment to Quality Education (SDG 4), Gender Equality (SDG 5) and Decent Work (SDG 8), because skills, opportunity and a healthy planet go together.
            </p>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section id="initiatives" className="section scroll-mt-28">
        <div className="container-page">
          <SectionHeading eyebrow="Our initiatives" title="How Green Futures works." intro="Green Futures runs in person and online, so more young people can take part wherever they are." align="center" />
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map(({ icon: Icon, title, text, status, sdgs }) => (
              <li key={title} id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="reveal card flex scroll-mt-28 flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl text-white" style={{ backgroundColor: status === "launching" ? SDG13 : "var(--color-brand)" }}>
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <Status status={status} />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 flex-1 text-muted">{text}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Sustainable Development Goals">
                  {sdgs.map((n) => (
                    <li key={n} className="rounded-md px-2 py-0.5 text-xs font-bold text-white" style={{ backgroundColor: SDG_COLORS[n] }}>
                      SDG {n}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Get involved */}
      <CtaBand
        title="Help us build a greener future."
        text="Do you work in climate, energy or sustainability? Share your story with our young people as a speaker or mentor, or partner with us to bring Green Futures to more young minds."
      >
        <Link href="/get-involved#mentor" className="btn-primary">Become a speaker <ArrowRight className="size-4" aria-hidden="true" /></Link>
        <Link href="/get-involved#partner" className="btn-outline">Partner with us</Link>
        <Link href="/apply?program=undecided" className="btn-outline">Join as a young person</Link>
      </CtaBand>
    </>
  );
}
