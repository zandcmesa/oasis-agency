import Link from "next/link";
import { ReactNode } from "react";
import { ArrowIcon } from "./ArrowIcon";

export interface ButtonProps {
  variant?: "primary" | "onDark" | "ghost" | "ghostOnDark";
  size?: "md" | "lg";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center font-medium rounded-pill min-h-11 transition-[background-color,color,transform,opacity] duration-[var(--dur-base)] ease-[var(--ease-arrow)] disabled:opacity-50 disabled:cursor-not-allowed";

const pill = "bg-accent text-ink hover:bg-accent-hover";

const variants = {
  primary: pill,
  onDark: pill,
  ghost:
    "text-current underline underline-offset-[6px] decoration-accent-deep decoration-1 hover:decoration-2 rounded-none min-h-0 p-0",
  ghostOnDark:
    "text-accent underline underline-offset-[6px] decoration-current decoration-1 hover:decoration-2 rounded-none min-h-0 p-0",
};

const sizes = {
  md: "text-base px-6 py-3",
  lg: "text-lg px-8 py-4",
};

const circle = "bg-ink text-paper";

export function Button({
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  arrow = false,
  className = "",
  children,
}: ButtonProps) {
  const ghost = variant === "ghost" || variant === "ghostOnDark";
  const withArrow = arrow && !ghost;
  const styles = [
    base,
    variants[variant],
    withArrow ? `btn-arrow ${size === "lg" ? "text-lg [--icon:44px]" : "text-base [--icon:36px]"}` : ghost ? "gap-2 text-base" : sizes[size],
    className,
  ].join(" ");

  const inner = withArrow ? (
    <>
      <span>{children}</span>
      <span className={`btn-arrow__circle ${circle}`}>
        <ArrowIcon />
        <ArrowIcon className="is-hover" />
      </span>
    </>
  ) : ghost && arrow ? (
    <>
      <span>{children}</span>
      <ArrowIcon className="w-4 h-4" />
    </>
  ) : (
    children
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    // Links into /contact/?need= load the page fresh so the form reads the query before it renders.
    if (/[?&]need=/.test(href)) {
      return (
        <a href={href} className={styles} onClick={onClick}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={styles} onClick={onClick} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {inner}
    </button>
  );
}
