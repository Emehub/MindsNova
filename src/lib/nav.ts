import { PROGRAM_CATEGORIES, PROGRAM_GROUPS, type IconName } from "./catalog";

export type NavLink = { href: string; label: string };
export type NavGroup = NavLink & { items: NavLink[]; icon?: IconName };
export type NavItem = NavLink & {
  /** Simple dropdown. */
  children?: NavLink[];
  /** Wide dropdown with grouped columns. */
  groups?: NavGroup[];
};

export const ABOUT_NAV: NavLink[] = [
  { href: "/about", label: "Who we are" },
  { href: "/about/governance", label: "Governance and leadership" },
  { href: "/about/team", label: "Our team" },
  { href: "/about/volunteers", label: "Our volunteers" },
];

export const PROGRAM_NAV: NavGroup[] = PROGRAM_GROUPS.map((g) => ({
  href: `/programs#${g.slug}`,
  label: g.title,
  icon: g.icon,
  items: [
    ...g.categories.map((slug) => {
      const c = PROGRAM_CATEGORIES.find((x) => x.slug === slug)!;
      return { href: `/programs#${c.slug}`, label: c.title };
    }),
    ...(g.links ?? []),
  ],
}));

export const MAIN_NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us", children: ABOUT_NAV },
  { href: "/programs", label: "Our Programs", groups: PROGRAM_NAV },
  { href: "/career-talks", label: "Career Talks" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
];

export const LEGAL_NAV = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms and Conditions" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/safeguarding", label: "Safeguarding" },
];
