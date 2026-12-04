"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Icon } from "@/components/icons";
import { buttonClass, Container } from "@/components/ui";
import { mainNav } from "@/lib/nav";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage unavailable (private mode): the choice lasts for this page only.
    }
  };
  // Both icons are rendered and CSS shows the right one, so server and client
  // markup always match regardless of the saved theme.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="inline-flex size-11 items-center justify-center rounded-lg text-fg-muted hover:bg-bg-subtle hover:text-fg"
    >
      <Icon name="moon" className="size-5 dark:hidden" />
      <Icon name="sun" className="hidden size-5 dark:block" />
    </button>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center rounded-md" aria-label="DezignAm home">
      <Image src="/brand/lockup-horizontal.svg" alt="" width={150} height={36} loading="eager" className="h-9 w-auto dark:hidden" />
      <Image src="/brand/lockup-horizontal-on-dark.svg" alt="" width={150} height={36} loading="eager" className="hidden h-9 w-auto dark:block" />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape (links close it when tapped).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="rounded-md px-3 py-2 text-sm font-medium text-fg-muted hover:text-fg aria-[current=page]:text-brand-800 dark:aria-[current=page]:text-brand-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/contact" className={buttonClass("primary", "max-sm:hidden")}>
            Start a project
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg text-fg hover:bg-bg-subtle lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </Container>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-bg lg:hidden">
          <Container className="py-3">
            <ul className="flex flex-col">
              {[...mainNav, { href: "/contact", label: "Contact" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="block rounded-md px-3 py-3 text-base font-medium hover:bg-bg-subtle aria-[current=page]:text-brand-800 dark:aria-[current=page]:text-brand-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
