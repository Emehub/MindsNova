"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CategoryIcon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialIcons";
import { cn } from "@/lib/cn";
import { MAIN_NAV, type NavItem } from "@/lib/nav";
import type { SocialSettings } from "@/lib/settings";

export function SiteHeader({ announcement, social }: { announcement?: string; social: SocialSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuTop, setMenuTop] = useState(72);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
    setDropdown(null);
  }, [pathname]);
  useEffect(() => {
    if (!dropdown) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdown(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dropdown]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    // Place the menu panel directly under the header, wherever it currently sits.
    if (open && headerRef.current) setMenuTop(headerRef.current.getBoundingClientRect().bottom);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/programs" && pathname.startsWith("/green-futures"));
  const hasMenu = (item: NavItem) => Boolean(item.children?.length || item.groups?.length);
  const close = () => setDropdown(null);

  return (
    <>
      {announcement ? (
        <div className="bg-brand-900 px-4 py-2 text-center text-sm font-medium text-white">{announcement}</div>
      ) : null}
      <header
        ref={headerRef}
        // Floating bar: the header strip itself is transparent and lets clicks through;
        // only the rounded bar and the menu panel are interactive.
        className="pointer-events-none sticky top-0 z-50 -mb-[var(--header-space)] h-[var(--header-space)] pt-3 sm:pt-4"
      >
        <div className="container-page">
          <div
            className={cn(
              "pointer-events-auto relative flex h-16 items-center justify-between gap-4 rounded-full border pl-4 pr-2.5 transition-[box-shadow,background-color,border-color] duration-300 sm:pl-6 sm:pr-3 xl:h-[4.5rem]",
              open || scrolled
                ? "border-line/80 bg-white/95 shadow-[0_12px_40px_-16px_rgb(40_36_120/0.35)] backdrop-blur-md"
                : "border-white/70 bg-white/80 shadow-[0_8px_30px_-18px_rgb(40_36_120/0.3)] backdrop-blur-md",
            )}
          >
            <Link href="/" aria-label="MindsNova Hub home" className="shrink-0 rounded-xl">
              <Logo />
            </Link>

            {/* Desktop menu */}
            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-1">
                {MAIN_NAV.map((item) => {
                  const menu = hasMenu(item);
                  const expanded = dropdown === item.href;
                  return (
                    <li
                      key={item.href}
                      className={cn(item.children && "relative")}
                      onMouseEnter={menu ? () => setDropdown(item.href) : undefined}
                      onMouseLeave={menu ? close : undefined}
                      onBlur={menu ? (e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) close(); } : undefined}
                    >
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          onClick={close}
                          className={cn(
                            "whitespace-nowrap rounded-full py-2 text-[0.95rem] font-medium transition-colors",
                            menu ? "pl-4 pr-1" : "px-4",
                            isActive(item.href) || expanded ? "bg-accent-100 text-brand-700" : "text-ink hover:bg-accent-50 hover:text-accent",
                            menu && "rounded-r-none",
                          )}
                        >
                          {item.label}
                        </Link>
                        {menu ? (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls={`menu-${item.href.slice(1)}`}
                            aria-label={`Show ${item.label} menu`}
                            onClick={() => setDropdown(expanded ? null : item.href)}
                            className={cn(
                              "grid h-[2.375rem] place-items-center rounded-r-full pl-0.5 pr-3 transition-colors",
                              isActive(item.href) || expanded ? "bg-accent-100 text-brand-700" : "text-ink hover:bg-accent-50 hover:text-accent",
                            )}
                          >
                            <ChevronDown className={cn("size-4 transition-transform duration-200", expanded && "rotate-180")} aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>

                      {item.children ? (
                        <div id={`menu-${item.href.slice(1)}`} hidden={!expanded} className="absolute left-0 top-full w-72 pt-3">
                          <ul className="menu-in rounded-3xl border border-line bg-white p-2 shadow-lift">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  onClick={close}
                                  aria-current={pathname === c.href ? "page" : undefined}
                                  className={cn(
                                    "flex items-center justify-between rounded-2xl px-4 py-3 text-[0.95rem] font-medium transition-colors",
                                    pathname === c.href ? "bg-accent-50 text-brand-700" : "text-ink hover:bg-accent-50 hover:text-accent",
                                  )}
                                >
                                  {c.label}
                                  <ArrowRight className="size-4 opacity-40" aria-hidden="true" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {item.groups ? (
                        <div id={`menu-${item.href.slice(1)}`} hidden={!expanded} className="absolute inset-x-0 top-full pt-3">
                          <div className="menu-in rounded-[2rem] border border-line bg-white p-6 shadow-lift">
                            <ul className="grid grid-cols-5 gap-2">
                              {item.groups.map((g) => (
                                <li key={g.href} className="rounded-2xl p-3">
                                  <Link href={g.href} onClick={close} className="group/g flex items-center gap-2.5">
                                    {g.icon ? (
                                      <span className="icon-tile size-9 rounded-xl"><CategoryIcon name={g.icon} className="size-[1.15rem]" /></span>
                                    ) : null}
                                    <span className="text-[0.95rem] font-semibold leading-tight text-brand-900 group-hover/g:text-accent">{g.label}</span>
                                  </Link>
                                  <ul className="mt-3 space-y-0.5 border-l border-line pl-3">
                                    {g.items.map((p) => (
                                      <li key={p.href}>
                                        <Link href={p.href} onClick={close} className="block rounded-lg px-2 py-1.5 text-sm text-muted transition-colors hover:bg-accent-50 hover:text-accent">
                                          {p.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 flex items-center justify-between rounded-2xl bg-accent-50 px-5 py-3">
                              <p className="text-sm text-muted">Practical programs, in person and online, for young people ready to grow.</p>
                              <Link href={item.href} onClick={close} className="link-arrow text-sm">
                                View all programs <ArrowRight className="size-4" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <SocialLinks social={social} variant="plain" className="hidden sm:flex" />
              <Link href="/apply" className="btn-primary btn-sm hidden whitespace-nowrap sm:inline-flex">
                Apply Now
              </Link>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full text-ink hover:bg-accent-50 xl:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          style={{ top: menuTop + 8 }}
          className="pointer-events-auto fixed inset-x-3 z-40 max-h-[calc(100dvh-var(--header-space)-1.5rem)] overflow-y-auto rounded-3xl border border-line bg-white shadow-lift sm:inset-x-6 xl:hidden"
        >
          <nav aria-label="Mobile" className="px-5 py-4 sm:px-8">
            <ul className="divide-y divide-line">
              {MAIN_NAV.map((item) => {
                const menu = hasMenu(item);
                const subOpen = mobileSub === item.href;
                return (
                  <li key={item.href}>
                    <div className="flex items-center justify-between gap-3">
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "flex flex-1 items-center gap-2 py-4 text-lg font-semibold",
                          isActive(item.href) ? "text-accent" : "text-ink",
                        )}
                      >
                        {item.label}
                        {isActive(item.href) ? <span className="size-2 rounded-full bg-accent" aria-hidden="true" /> : null}
                      </Link>
                      {menu ? (
                        <button
                          type="button"
                          aria-expanded={subOpen}
                          aria-controls={`mobile-${item.href.slice(1)}`}
                          aria-label={`Show ${item.label} menu`}
                          onClick={() => setMobileSub(subOpen ? null : item.href)}
                          className="grid size-10 place-items-center rounded-full text-ink hover:bg-accent-50"
                        >
                          <ChevronDown className={cn("size-5 transition-transform duration-200", subOpen && "rotate-180")} aria-hidden="true" />
                        </button>
                      ) : null}
                    </div>
                    {item.children ? (
                      <ul id={`mobile-${item.href.slice(1)}`} hidden={!subOpen} className="mb-4 space-y-1 rounded-2xl bg-accent-50 p-2">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className={cn("block rounded-xl px-4 py-2.5 font-medium", pathname === c.href ? "bg-white text-accent" : "text-ink")}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {item.groups ? (
                      <ul id={`mobile-${item.href.slice(1)}`} hidden={!subOpen} className="mb-4 space-y-3 rounded-2xl bg-accent-50 p-3">
                        {item.groups.map((g) => (
                          <li key={g.href}>
                            <Link href={g.href} onClick={() => setOpen(false)} className="flex items-center gap-2.5 px-2 py-1.5 font-semibold text-brand-900">
                              {g.icon ? <span className="icon-tile size-8 rounded-lg bg-white"><CategoryIcon name={g.icon} className="size-4" /></span> : null}
                              {g.label}
                            </Link>
                            <ul className="ml-[1.6rem] mt-1 border-l border-accent-200 pl-4">
                              {g.items.map((p) => (
                                <li key={p.href}>
                                  <Link href={p.href} onClick={() => setOpen(false)} className="block py-1.5 text-[0.95rem] text-muted">
                                    {p.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <Link href="/apply" className="btn-primary mt-6 w-full">
              Apply Now
            </Link>
            <SocialLinks social={social} className="mt-6 justify-center" />
          </nav>
        </div>
      </header>
    </>
  );
}
