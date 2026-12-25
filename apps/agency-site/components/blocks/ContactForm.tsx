"use client";

import { FormEvent, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SelectMenu } from "@/components/ui/SelectMenu";
import { contactEmail as email, needFromSearch, type NeedOption } from "@/content/site";

interface ContactFormProps {
  options: NeedOption[];
  tone?: "dark" | "light";
  compact?: boolean;
  dense?: boolean;
}

type Status = "idle" | "submitting" | "success" | "error";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const noop = () => () => {};

export function ContactForm({ options, tone = "light", compact = false, dense = false }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  // Hydration reads ?need= in the initializer, so the first client render already matches what the inline script set.
  // Links that carry ?need= are full page loads (see Button), so this never runs before the URL has changed.
  const [product, setProduct] = useState(() => (typeof window === "undefined" ? "" : needFromSearch(window.location.search, options)));
  const [missing, setMissing] = useState(false);
  const enhanced = useSyncExternalStore(noop, () => true, () => false);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const labelId = `${uid}-label`;
  const comboId = `${uid}-combo`;
  const errorId = `${uid}-error`;
  const dark = tone === "dark";

  function choose(value: string) {
    setProduct(value);
    setMissing(false);
  }

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const onInvalid = (e: Event) => {
      const select = form.elements.namedItem("product") as HTMLSelectElement;
      if (!select.hidden) return;
      const first = Array.from(form.elements).find((el) => "validity" in el && !(el as HTMLInputElement).validity.valid);
      if (e.target === select) {
        e.preventDefault();
        setMissing(true);
        if (first === select) document.getElementById(comboId)?.focus();
      } else if (first === select) e.preventDefault();
    };
    form.addEventListener("invalid", onInvalid, true);
    return () => form.removeEventListener("invalid", onInvalid, true);
  }, [comboId]);

  const surface = dark ? "bg-white/8 border-line-dark text-paper" : "bg-white/60 border-line text-ink";
  const field = dark ? "placeholder:text-on-dark-subtle focus:border-accent" : "placeholder:text-ink-subtle focus:border-accent-deep";
  const gap = dense ? "gap-2.5" : compact ? "gap-3" : "gap-6";
  const box = `w-full rounded-sm border px-4 ${dense ? "py-2.5" : compact ? "py-3" : "py-3.5"} text-body transition-colors duration-[var(--dur-fast)] ${surface}`;
  const input = `${box} outline-none ${field}`;
  const label = `block text-eyebrow mb-2 ${dark ? "text-on-dark-muted" : "text-ink-muted"} ${compact ? "sr-only" : ""}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;

    if (!endpoint) {
      const subject = encodeURIComponent(`Project inquiry: ${data.product}`);
      const body = encodeURIComponent(`${data.name}\n${data.email}\n\n${data.message}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className={`${dark ? "text-paper" : "text-ink"} py-6`}>
        <p className="text-heading mb-2">Got it.</p>
        <p className={dark ? "text-on-dark-muted" : "text-ink-muted"}>We read every message and reply within two business days.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={`flex flex-col ${gap}`}>
      <div className={`grid ${gap} ${dense ? "grid-cols-1 [@media(min-width:80rem)_and_(max-height:50rem)]:grid-cols-2" : compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="cf-name" className={label}>Name</label>
          <input id="cf-name" name="name" type="text" required placeholder="Name" autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Email</label>
          <input id="cf-email" name="email" type="email" required placeholder="Email" autoComplete="email" className={input} />
        </div>
      </div>
      <div>
        <label
          id={labelId}
          htmlFor={enhanced ? undefined : "cf-product"}
          onClick={enhanced ? () => document.getElementById(comboId)?.focus() : undefined}
          className={label}
        >
          What do you need?
        </label>
        <select id="cf-product" name="product" required value={product} onChange={(e) => choose(e.target.value)} hidden={enhanced} className={`${input} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23999%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-11 ${dark ? "[&>option]:text-ink" : ""}`}>
          <option value="" disabled>What do you need?</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        {enhanced && (
          <SelectMenu
            id={comboId}
            labelId={labelId}
            options={options}
            value={product}
            onChange={choose}
            placeholder="What do you need?"
            tone={tone}
            className={box}
            invalid={missing}
            describedBy={missing ? errorId : undefined}
            showNote={!compact}
          />
        )}
        {missing && (
          <p id={errorId} className={`text-body-s mt-2 ${dark ? "text-paper" : "text-clay-text"}`}>
            Choose what you need to continue.
          </p>
        )}
      </div>
      <div>
        <label htmlFor="cf-message" className={label}>Message</label>
        <textarea id="cf-message" name="message" required rows={dense ? 2 : compact ? 3 : 5} placeholder="Tell us about the project" className={`${input} resize-none`} />
      </div>
      <div className={dense ? "" : compact ? "pt-1" : "pt-2"}>
        <Button type="submit" variant={dark ? "onDark" : "primary"} size={compact ? "md" : "lg"} arrow disabled={status === "submitting"} className={compact ? "w-full justify-between" : ""}>
          {status === "submitting" ? "Sending" : "Start a conversation"}
        </Button>
        <p role="alert" className="text-body-s text-clay-text mt-3 empty:hidden">
          {status === "error" && `Something broke on our end. Email us directly at ${email}.`}
        </p>
        <p className={`text-body-s ${dense ? "mt-3" : "mt-4"} ${dark ? "text-on-dark-subtle" : "text-ink-subtle"}`}>
          We save your message so we can reply and follow up. No marketing list, and we never sell it. <Link href="/privacy" className={`underline underline-offset-4 hover:decoration-2 ${dark ? "text-paper decoration-accent" : "text-ink decoration-accent-deep"}`}>Privacy policy</Link>
        </p>
      </div>
    </form>
  );
}
