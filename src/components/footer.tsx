import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui";
import { isPlaceholder, site } from "@/lib/content";
import { footerNav } from "@/lib/nav";

export function Footer() {
  // Social profiles still marked [[placeholder]] are left out until set.
  const socials = site.socials.filter((s) => !isPlaceholder(s.url));
  return (
    <footer className="border-t border-line bg-bg-subtle">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Image src="/brand/lockup-horizontal.svg" alt="DezignAm" width={150} height={36} className="h-9 w-auto dark:hidden" />
          <Image src="/brand/lockup-horizontal-on-dark.svg" alt="DezignAm" width={150} height={36} className="hidden h-9 w-auto dark:block" />
          <p className="mt-4 max-w-xs text-sm text-fg-muted">{site.tagline}</p>
          <address className="mt-4 space-y-1 text-sm not-italic text-fg-muted">
            <p>
              <a className="hover:text-fg" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <a className="hover:text-fg" href={`tel:${site.phoneE164}`}>{site.phone}</a>
              {" · "}
              <a className="hover:text-fg" href={site.whatsapp} rel="noopener">WhatsApp</a>
            </p>
            <p>{site.location.country}</p>
          </address>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-semibold">{group.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-fg-muted hover:text-fg">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="flex flex-col gap-3 border-t border-line py-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} DezignAm. All rights reserved.</p>
        {socials.length > 0 && (
          <ul className="flex flex-wrap gap-4" aria-label="DezignAm on social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} rel="noopener me" className="hover:text-fg">{s.name}</a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </footer>
  );
}
