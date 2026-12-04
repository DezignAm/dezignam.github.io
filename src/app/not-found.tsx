import Link from "next/link";

import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  const links = [
    { href: "/products", label: "Products" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Case studies" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-brand-800 dark:text-brand-300">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">We couldn&apos;t find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-fg-muted">
        The link may be broken or the page may have moved. Try one of these instead:
      </p>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-medium hover:border-brand-500">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <ButtonLink href="/" className="mt-10">Back to the home page</ButtonLink>
    </Container>
  );
}
