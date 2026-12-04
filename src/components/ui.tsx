import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { PLACEHOLDER_RE } from "@/lib/placeholder";

/** Renders text, visibly marking any [[placeholder]] segments. */
export function Text({ children }: { children: string }) {
  const parts = children.split(PLACEHOLDER_RE);
  // split() with a capture group alternates: text, placeholder, text, ...
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="ph" title="Placeholder: replace with real content">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  subtle = false,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  children?: ReactNode;
  subtle?: boolean;
  className?: string;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`py-16 sm:py-20 ${subtle ? "bg-bg-subtle" : ""} ${className}`}
    >
      <Container>
        {(eyebrow || title || intro) && (
          <div className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 id={headingId} className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {title}
              </h2>
            )}
            {intro && <div className="mt-4 text-lg text-fg-muted">{intro}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-800 text-white hover:bg-brand-900 dark:bg-brand-300 dark:text-brand-950 dark:hover:bg-brand-200",
  secondary:
    "border border-line bg-surface text-fg hover:border-brand-500 hover:text-brand-800 dark:hover:text-brand-200",
  ghost: "text-link hover:underline underline-offset-4",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  // Text-style (ghost) buttons sit flush with surrounding content: no padding.
  const padding = variant === "ghost" ? "" : "px-5 py-2.5";
  return `inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors ${padding} ${buttonStyles[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "brand" | "accent" }) {
  const tones = {
    neutral: "border-line bg-bg-subtle text-fg-muted",
    brand: "border-brand-200 bg-brand-50 text-brand-800 dark:border-brand-700 dark:bg-brand-950 dark:text-brand-200",
    accent:
      // Dark amber text keeps small badge labels above 4.5:1 contrast.
      "border-accent-500 bg-accent-400/15 text-[#7a4b00] dark:text-accent-400",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  /** Set false for edge-to-edge content such as images. */
  padded?: boolean;
}) {
  return (
    <div className={`rounded-2xl border border-line bg-surface shadow-sm shadow-black/[0.02] ${padded ? "p-6" : ""} ${className}`}>
      {children}
    </div>
  );
}

/** Headline block for inner pages, under the breadcrumbs. */
export function PageHeader({ title, intro, children }: { title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <div className="border-b border-line bg-bg-subtle">
      <Container className="py-12 sm:py-16">
        {children}
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {intro && <div className="mt-4 max-w-2xl text-lg text-fg-muted">{intro}</div>}
      </Container>
    </div>
  );
}
