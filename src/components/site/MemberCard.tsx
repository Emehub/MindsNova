import type { TeamMember } from "@/lib/settings";

const LINKEDIN =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export function MemberCard({ m }: { m: TeamMember }) {
  return (
    <article className="reveal flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[0_12px_32px_-24px_rgb(40_36_120/0.4)]">
      {m.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.photo} alt={`${m.name}, ${m.role}`} loading="lazy" className="aspect-[4/4] w-full object-cover" />
      ) : (
        <div aria-hidden="true" className="grid aspect-[4/4] w-full place-items-center bg-[linear-gradient(135deg,#2b2596_0%,#4338ca_40%,#6d5cf0_80%,#a78bfa_100%)]">
          <span className="text-6xl font-extrabold tracking-tight text-white/95">{initials(m.name)}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold text-brand-900">{m.name}</h3>
        {m.role ? <p className="mt-1 font-semibold text-accent">{m.role}</p> : null}
        {m.bio ? <p className="mt-3 text-muted">{m.bio}</p> : null}
        {m.linkedin ? (
          <a
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${m.name} on LinkedIn`}
            className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand hover:text-accent"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d={LINKEDIN} /></svg>
            LinkedIn
          </a>
        ) : null}
      </div>
    </article>
  );
}
