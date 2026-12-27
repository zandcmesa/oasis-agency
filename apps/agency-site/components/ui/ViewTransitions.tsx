"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { isMotionPaused } from "@/lib/motionPref";

const trim = (p: string) => p.replace(/\/$/, "") || "/";

// next/link routes client-side, so @view-transition never fires on internal clicks. This runs the same crossfade
// through document.startViewTransition: it takes the click, snapshots, then pushes the route and resolves once the
// new pathname commits. Shared names are set only on the clicked card's [data-vt-name] and its match on the new
// page, so a name is never on two elements at once.
export function ViewTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const settle = useRef<(() => void) | null>(null);

  useEffect(() => {
    settle.current?.();
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!("startViewTransition" in document) || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (isMotionPaused() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href);
      // Query links (/contact/?need=) are plain anchors that load fresh on purpose; @view-transition covers those.
      if (url.origin !== location.origin || url.search || trim(url.pathname) === trim(location.pathname)) return;
      e.preventDefault();

      const source = a.closest<HTMLElement>("[data-vt-name]") ?? a.closest("[data-vt-card]")?.querySelector<HTMLElement>("[data-vt-name]");
      // A title wrapped across lines has several boxes, which would abort the transition.
      const from = source && source.getClientRects().length === 1 ? source : null;
      const name = from?.dataset.vtName;
      let to: HTMLElement | null = null;
      if (from && name) from.style.viewTransitionName = name;

      const vt = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const finish = () => {
              clearTimeout(timer);
              settle.current = null;
              if (name && from && !from.isConnected) {
                to = document.querySelector<HTMLElement>(`[data-vt-name="${name}"]`);
                if (to) to.style.viewTransitionName = name;
              }
              resolve();
            };
            // A slow route shouldn't hold the frozen frame; past this it lands without the crossfade.
            const timer = setTimeout(finish, 1500);
            settle.current = finish;
            router.push(url.pathname + url.hash);
          }),
      );
      const clear = () => {
        from?.style.removeProperty("view-transition-name");
        to?.style.removeProperty("view-transition-name");
      };
      vt.finished.then(clear, clear);
      vt.ready.catch(() => {});
      vt.updateCallbackDone.catch(() => {});
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
