"use client";

import { KeyboardEvent, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { NeedOption } from "@/content/site";

interface SelectMenuProps {
  id: string;
  labelId: string;
  options: NeedOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  tone: "dark" | "light";
  className: string;
  invalid?: boolean;
  describedBy?: string;
  showNote?: boolean;
}

const GAP = 8;
const keepHyphens = (t: string) => t.split(/(\S+-\S+)/).map((p, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{p}</span> : p));
const EDGE = 12;

export function SelectMenu({ id, labelId, options, value, onChange, placeholder, tone, className, invalid, describedBy, showNote }: SelectMenuProps) {
  const listId = useId();
  const comboRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ s: "", t: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const dark = tone === "dark";
  const last = options.length - 1;
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = options[selectedIndex];
  const optionId = (i: number) => `${listId}-${i}`;

  function show(i: number) {
    setActive(i);
    setOpen(true);
  }

  function commit(i: number) {
    onChange(options[i].value);
    setOpen(false);
  }

  function match(ch: string) {
    const now = Date.now();
    const buf = now - typed.current.t < 600 ? typed.current.s + ch : ch;
    typed.current = { s: buf, t: now };
    const repeat = [...buf].every((c) => c === buf[0]);
    const q = (repeat ? buf[0] : buf).toLowerCase();
    const start = open ? active : selectedIndex;
    const from = repeat ? start + 1 : Math.max(start, 0);
    for (let k = 0; k < options.length; k++) {
      const i = (from + k) % options.length;
      if (options[i].label.toLowerCase().startsWith(q)) return i;
    }
    return -1;
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const { key, altKey, ctrlKey, metaKey } = e;
    const typing = Date.now() - typed.current.t < 600;
    const printable = key.length === 1 && !ctrlKey && !metaKey && !altKey && (key !== " " || typing);

    if (printable) {
      e.preventDefault();
      const i = match(key);
      if (i >= 0) show(i);
      else if (!open) show(Math.max(selectedIndex, 0));
      return;
    }

    if (!open) {
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Enter" || key === " ") {
        e.preventDefault();
        show(Math.max(selectedIndex, 0));
      } else if (key === "Home") {
        e.preventDefault();
        show(0);
      } else if (key === "End") {
        e.preventDefault();
        show(last);
      }
      return;
    }

    const go = (i: number) => {
      e.preventDefault();
      setActive(Math.min(Math.max(i, 0), last));
    };
    if (key === "ArrowUp" && altKey) {
      e.preventDefault();
      commit(active);
    } else if (key === "ArrowDown") go(altKey ? active : active + 1);
    else if (key === "ArrowUp") go(active - 1);
    else if (key === "Home") go(0);
    else if (key === "End") go(last);
    else if (key === "PageDown") go(active + 10);
    else if (key === "PageUp") go(active - 10);
    else if (key === "Enter" || key === " ") {
      e.preventDefault();
      commit(active);
    } else if (key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (key === "Tab") setOpen(false);
  }

  useLayoutEffect(() => {
    const combo = comboRef.current;
    const list = listRef.current;
    if (!open || !combo || !list) return;
    list.style.maxHeight = "none";
    const natural = list.offsetHeight;
    const place = () => {
      const r = combo.getBoundingClientRect();
      const vh = window.innerHeight;
      const below = vh - r.bottom - GAP - EDGE;
      const above = r.top - GAP - EDGE;
      const up = natural > below && above > below;
      list.dataset.side = up ? "top" : "bottom";
      list.style.left = `${r.left}px`;
      list.style.width = `${r.width}px`;
      list.style.top = up ? "" : `${r.bottom + GAP}px`;
      list.style.bottom = up ? `${vh - r.top + GAP}px` : "";
      list.style.maxHeight = `${Math.max(up ? above : below, 120)}px`;
    };
    place();
    const onScroll = (e: Event) => {
      if (e.target !== list) place();
    };
    window.addEventListener("resize", place);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    const opt = list?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!open || !list || !opt) return;
    if (opt.offsetTop < list.scrollTop) list.scrollTop = opt.offsetTop - 6;
    else if (opt.offsetTop + opt.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = opt.offsetTop + opt.offsetHeight - list.clientHeight + 6;
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!comboRef.current?.contains(t) && !listRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const muted = dark ? "text-on-dark-muted" : "text-ink-muted";
  const pop = dark
    ? "bg-ink text-paper border border-line-dark shadow-[0_24px_56px_-12px_rgb(0_0_0/0.55)]"
    : "bg-popover text-ink border border-line shadow-[0_24px_48px_-16px_rgb(14_20_27/0.28),0_2px_6px_rgb(14_20_27/0.05)]";
  const hover = dark ? "bg-white/10" : "bg-ink/5";
  const edge = invalid ? (dark ? "border-accent" : "border-clay-text") : dark ? "aria-expanded:not-focus-visible:border-accent" : "aria-expanded:not-focus-visible:border-accent-deep";

  return (
    <>
      <div
        ref={comboRef}
        id={id}
        role="combobox"
        tabIndex={0}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-required="true"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show(Math.max(selectedIndex, 0)))}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={`${className} ${edge} flex items-center gap-3 cursor-pointer select-none`}
      >
        <span className="min-w-0 flex-1 flex items-baseline gap-3">
          <span className={`truncate ${selected ? "" : dark ? "text-on-dark-subtle" : "text-ink-subtle"}`}>{selected ? selected.label : placeholder}</span>
          {showNote && selected?.note && <span className={`hidden sm:block truncate text-body-s ${muted}`}>{selected.note}</span>}
        </span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`menu-chevron w-[18px] h-[18px] shrink-0 ${dark ? "text-on-dark-subtle" : "text-ink-subtle"}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      {createPortal(
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={labelId}
          tabIndex={-1}
          hidden={!open}
          onMouseDown={(e) => e.preventDefault()}
          className={`menu-pop fixed z-[60] overflow-y-auto overscroll-contain rounded-md p-1.5 ${pop}`}
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={optionId(i)}
              data-index={i}
              role="option"
              aria-selected={i === selectedIndex}
              onPointerMove={() => i !== active && setActive(i)}
              onClick={() => commit(i)}
              className={`flex items-start gap-3 rounded-sm px-3.5 py-2.5 min-h-11 cursor-pointer ${i === active ? hover : ""}`}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-body font-medium">{o.label}</span>
                {o.note && <span className={`block text-body-s ${muted}`}>{keepHyphens(o.note)}</span>}
              </span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`w-4 h-4 mt-[0.3125rem] shrink-0 ${dark ? "text-accent" : "text-accent-deep"} ${i === selectedIndex ? "" : "invisible"}`}>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </li>
          ))}
        </ul>,
        document.body,
      )}
    </>
  );
}
