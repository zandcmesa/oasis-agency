"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { Wordmark } from "@/components/ui/Wordmark";
import { navLinks as links } from "@/content/site";
import { dur, ease } from "@/lib/motion";

const norm = (p: string) => p.replace(/\/$/, "") || "/";

export function Header() {
  const current = norm(usePathname());
  const overHero = ["/", "/system"].includes(current);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 80);
    setScrolled(y > 8);
    setPastHero(y > window.innerHeight * 0.8);
  });

  const solid = overHero ? pastHero : scrolled;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = overHero && !solid && !open;

  // Sliding highlight: one pill behind the nav, clipped to the hovered, focused or current link.
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const hovered = useRef<HTMLElement | null>(null);
  const focused = useRef<HTMLElement | null>(null);
  const place = useCallback((snap = false) => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const el = hovered.current ?? focused.current ?? nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !nav.offsetWidth) {
      pill.dataset.on = "false";
      return;
    }
    pill.dataset.snap = String(snap || pill.dataset.on !== "true");
    pill.style.setProperty("--l", `${el.offsetLeft}px`);
    pill.style.setProperty("--r", `${nav.offsetWidth - el.offsetLeft - el.offsetWidth}px`);
    pill.dataset.on = "true";
  }, []);

  useEffect(() => {
    hovered.current = null;
    focused.current = null;
    place();
  }, [current, place]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const ro = new ResizeObserver(() => place(true));
    ro.observe(nav);
    return () => ro.disconnect();
  }, [place]);

  return (
    <>
      <motion.header
        className="site-header fixed top-0 inset-x-0 z-50"
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: dur.base, ease: ease.outExpo }}
      >
        <div
          className={`px-6 lg:px-8 transition-[background-color,border-color,color,padding] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] border-b ${
            solid ? "glass-paper border-line py-4" : "border-transparent py-6"
          } ${light ? "text-paper surface-video" : "text-ink"}`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link href="/" className="block hover:opacity-80 transition-opacity" onClick={() => setOpen(false)} aria-label="Oasis home">
              <Wordmark className="h-8 w-auto" />
            </Link>

            <div className="flex items-center gap-2 md:gap-8">
              <nav
                ref={navRef}
                className="relative hidden md:flex items-center gap-2 -mx-3"
                aria-label="Primary"
                onPointerLeave={() => {
                  hovered.current = null;
                  place();
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    focused.current = null;
                    place();
                  }
                }}
              >
                <span ref={pillRef} aria-hidden="true" className={`nav-pill absolute inset-x-0 -inset-y-2.5 ${light ? "bg-ink/30" : "bg-ink/[0.06]"}`} />
                {links.map((l) => {
                  const active = current === norm(l.href);
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse") return;
                        hovered.current = e.currentTarget;
                        place();
                      }}
                      onFocus={(e) => {
                        if (!e.currentTarget.matches(":focus-visible")) return;
                        focused.current = e.currentTarget;
                        place();
                      }}
                      className={`relative rounded-pill px-3 py-2.5 -my-2.5 text-base leading-[1.3] font-medium transition-opacity duration-[var(--dur-fast)] ${
                        active ? "opacity-100" : "opacity-70 hover:opacity-100 focus-visible:opacity-100"
                      }`}
                    >
                      {l.label}
                    </Link>
                  );
                })}
              </nav>
              <MotionToggle onDark={light} />
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden relative w-11 h-11 -mr-2 rounded-sm"
                aria-expanded={open}
                aria-label="Toggle menu"
              >
                <span className={`absolute left-1/2 top-1/2 -translate-x-1/2 block w-6 h-0.5 bg-current transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
                <span className={`absolute left-1/2 top-1/2 -translate-x-1/2 block w-6 h-0.5 bg-current transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden fixed inset-0 z-40 bg-paper text-ink flex flex-col justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: dur.fast }}
          >
            <ul className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur.base, delay: 0.1 + i * 0.08, ease: ease.outExpo }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={current === norm(l.href) ? "page" : undefined}
                    className={`block text-display-m py-3 text-ink ${current === norm(l.href) ? "underline decoration-accent-deep decoration-2 underline-offset-[10px]" : ""}`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
