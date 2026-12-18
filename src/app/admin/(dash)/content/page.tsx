import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ImageField, SubmitButton } from "@/components/admin/client";
import { Flash, Input, PageHeader, Panel, Select, Textarea } from "@/components/admin/kit";
import { requireUser } from "@/lib/auth";
import { DEFAULT_SETTINGS, getSetting, saveSetting, TEAM_GROUPS, type TeamMember } from "@/lib/settings";
import { lines } from "@/lib/utils";

export const metadata = { title: "Site content" };

const s = (fd: FormData, k: string, max = 10000) => String(fd.get(k) ?? "").trim().slice(0, max);
const url = (v: string) => (v === "" || v.startsWith("/") || /^https?:\/\//.test(v) ? v : "");

async function saveContent(fd: FormData) {
  "use server";
  await requireUser("content");
  const section = s(fd, "section");
  if (section === "contact") {
    const email = s(fd, "email", 200);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect("/admin/content?error=Enter+a+valid+email+address#contact");
    await saveSetting("contact", {
      email,
      phone: s(fd, "phone", 40),
      whatsapp: s(fd, "whatsapp", 40),
      location: s(fd, "location", 120) || DEFAULT_SETTINGS.contact.location,
      address: s(fd, "address", 300),
      officeHours: s(fd, "officeHours", 200),
    });
  } else if (section === "social") {
    await saveSetting("social", {
      linkedin: url(s(fd, "linkedin", 300)),
      instagram: url(s(fd, "instagram", 300)),
      x: url(s(fd, "x", 300)),
      facebook: url(s(fd, "facebook", 300)),
      youtube: url(s(fd, "youtube", 300)),
      tiktok: url(s(fd, "tiktok", 300)),
      whatsapp: url(s(fd, "whatsapp", 300)),
    });
  } else if (section === "home") {
    await saveSetting("home", {
      heroImage: url(s(fd, "heroImage", 500)),
      heroImageAlt: s(fd, "heroImageAlt", 300),
      communityImage: url(s(fd, "communityImage", 500)),
      communityImageAlt: s(fd, "communityImageAlt", 300),
      announcement: s(fd, "announcement", 200),
    });
  } else if (section === "about") {
    const values = lines(s(fd, "values")).map((l) => {
      const [title, ...rest] = l.split("|");
      return { title: title.trim(), text: rest.join("|").trim() };
    });
    await saveSetting("about", {
      whoWeAre: s(fd, "whoWeAre"),
      vision: s(fd, "vision", 1000),
      mission: s(fd, "mission", 1000),
      objectives: lines(s(fd, "objectives")),
      values,
      philosophy: s(fd, "philosophy"),
      brandMeaning: s(fd, "brandMeaning"),
      image: url(s(fd, "image", 500)),
      imageAlt: s(fd, "imageAlt", 300),
    });
  } else if (section === "team") {
    const count = Math.min(Number(s(fd, "count", 4)) || 0, 60);
    const rows: (TeamMember & { order: number })[] = [];
    for (let i = 0; i < count; i++) {
      const name = s(fd, `m${i}_name`, 100);
      if (!name) continue; // an empty name removes the person
      rows.push({
        name,
        role: s(fd, `m${i}_role`, 100),
        group: s(fd, `m${i}_group`, 60) || "Team Members",
        bio: s(fd, `m${i}_bio`, 600),
        photo: url(s(fd, `m${i}_photo`, 500)),
        linkedin: url(s(fd, `m${i}_linkedin`, 300)),
        order: Number(s(fd, `m${i}_order`, 4)) || i + 1,
      });
    }
    rows.sort((a, b) => a.order - b.order);
    await saveSetting("team", {
      intro: s(fd, "intro", 400) || DEFAULT_SETTINGS.team.intro,
      members: rows.map(({ order: _order, ...m }) => m),
    });
  }
  revalidatePath("/", "layout");
  redirect(`/admin/content?ok=${section}#${section}`);
}

function Section({ id, title, description, children }: { id: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <Panel className="scroll-mt-6">
      <form action={saveContent} id={id} className="space-y-5">
        <input type="hidden" name="section" value={id} />
        <div>
          <h2 className="text-lg font-bold">{title}</h2>
          {description ? <p className="text-sm text-muted">{description}</p> : null}
        </div>
        {children}
        <SubmitButton variant="primary">Save {title.toLowerCase()}</SubmitButton>
      </form>
    </Panel>
  );
}

export default async function ContentAdmin({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  await requireUser("content");
  const { ok, error } = await searchParams;
  const [contact, social, home, about, team] = await Promise.all([getSetting("contact"), getSetting("social"), getSetting("home"), getSetting("about"), getSetting("team")]);
  const slots = [...team.members, ...Array.from({ length: 3 }, () => ({ name: "", role: "", group: "", bio: "", photo: "", linkedin: "" }))];

  return (
    <>
      <PageHeader title="Site content" description="Edit contact details, social links, homepage images, the About Us page and the team page." />
      <Flash ok={ok ? "Changes saved and live on the website." : undefined} error={error} />
      <nav aria-label="Sections" className="mb-6 flex flex-wrap gap-2 text-sm">
        {[["contact", "Contact details"], ["social", "Social media"], ["home", "Homepage"], ["about", "About Us page"], ["team", "Team page"]].map(([id, l]) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-line bg-white px-3 py-1.5 font-semibold text-brand-900 hover:border-brand">{l}</a>
        ))}
      </nav>
      <div className="space-y-6">
        <Section id="contact" title="Contact details" description="Shown on the Contact page, footer and in the Privacy Policy. Leave fields empty until official details are confirmed.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input name="email" type="email" label="Official email" defaultValue={contact.email} />
            <Input name="phone" label="Phone number" defaultValue={contact.phone} placeholder="+233 ..." />
            <Input name="whatsapp" label="WhatsApp number" defaultValue={contact.whatsapp} />
            <Input name="location" label="Location" defaultValue={contact.location} />
            <Input name="address" label="Full address" defaultValue={contact.address} className="sm:col-span-2" />
            <Input name="officeHours" label="Office hours" defaultValue={contact.officeHours} className="sm:col-span-2" />
          </div>
        </Section>

        <Section id="social" title="Social media" description="Full links, for example https://www.linkedin.com/company/... Empty links are hidden.">
          <div className="grid gap-5 sm:grid-cols-2">
            {(["linkedin", "instagram", "x", "facebook", "whatsapp", "youtube", "tiktok"] as const).map((k) => (
              <Input key={k} name={k} type="url" label={k === "x" ? "X (Twitter)" : k === "whatsapp" ? "WhatsApp (community or channel link)" : k[0].toUpperCase() + k.slice(1)} defaultValue={social[k]} placeholder="https://" />
            ))}
          </div>
        </Section>

        <Section id="home" title="Homepage" description="Use authentic photos of MindsNova Hub activities. Do not show planned programs as if they have already happened.">
          <Input name="announcement" label="Announcement bar" defaultValue={home.announcement} hint="A short message shown at the top of every page, for example: Applications for our first cohort are now open. Leave empty to hide." />
          <ImageField name="heroImage" label="Hero image" defaultValue={home.heroImage} hint="Without a photo, a branded illustration is shown." />
          <Input name="heroImageAlt" label="Hero image description (alt text)" defaultValue={home.heroImageAlt} />
          <ImageField name="communityImage" label="Innovation and community image" defaultValue={home.communityImage} />
          <Input name="communityImageAlt" label="Community image description (alt text)" defaultValue={home.communityImageAlt} />
        </Section>

        <Section id="about" title="About Us page">
          <Textarea name="whoWeAre" label="Who we are" rows={6} defaultValue={about.whoWeAre} hint="Leave a blank line between paragraphs." />
          <Textarea name="vision" label="Vision" rows={3} defaultValue={about.vision} />
          <Textarea name="mission" label="Mission" rows={3} defaultValue={about.mission} />
          <Textarea name="objectives" label="Core objectives" rows={8} defaultValue={about.objectives.join("\n")} hint="One per line." />
          <Textarea name="values" label="Core values" rows={9} mono defaultValue={about.values.map((v) => `${v.title} | ${v.text}`).join("\n")} hint="One per line: Value name | short description" />
          <Textarea name="philosophy" label="Our philosophy" rows={5} defaultValue={about.philosophy} />
          <Textarea name="brandMeaning" label="Meaning behind the name" rows={6} defaultValue={about.brandMeaning} />
          <ImageField name="image" label="About page image" defaultValue={about.image} />
          <Input name="imageAlt" label="Image description (alt text)" defaultValue={about.imageAlt} />
        </Section>

        <Section id="team" title="Team page" description="Shown at /about/team, linked from the About Us page. Only add people who have agreed to appear on the website. To remove someone, clear their name and save.">
          <Textarea name="intro" label="Introduction" rows={2} defaultValue={team.intro} />
          <input type="hidden" name="count" value={slots.length} />
          <div className="space-y-4">
            {slots.map((m, i) => (
              <fieldset key={i} className="rounded-2xl border border-line p-4 sm:p-5">
                <legend className="px-2 text-sm font-bold text-brand-900">{m.name || (i < team.members.length ? `Person ${i + 1}` : "Add a person")}</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input name={`m${i}_name`} label="Full name" defaultValue={m.name} />
                  <Input name={`m${i}_role`} label="Role or title" defaultValue={m.role} placeholder="e.g. Program Lead" />
                  <Select name={`m${i}_group`} label="Section" defaultValue={m.group || "Team Members"} options={[...TEAM_GROUPS, ...(m.group && !(TEAM_GROUPS as readonly string[]).includes(m.group) ? [m.group] : [])].map((g) => ({ value: g, label: g }))} required />
                  <Input name={`m${i}_order`} type="number" label="Position on the page" defaultValue={i + 1} min={1} hint="Lower numbers show first." />
                  <Input name={`m${i}_linkedin`} type="url" label="LinkedIn link (optional)" defaultValue={m.linkedin} placeholder="https://" className="sm:col-span-2" />
                  <Textarea name={`m${i}_bio`} label="Short bio (optional)" rows={3} defaultValue={m.bio} className="sm:col-span-2" hint="One or two sentences." />
                </div>
                <div className="mt-4">
                  <ImageField name={`m${i}_photo`} label="Photo (optional)" defaultValue={m.photo} hint="A clear, square head-and-shoulders photo works best. Without a photo, their initials are shown." />
                </div>
              </fieldset>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
