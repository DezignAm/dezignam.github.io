// Browser-safe helpers for the [[placeholder]] content convention (no Node
// APIs here, so client components can import them).

/** Content wrapped in [[double brackets]] is a placeholder awaiting real data. */
export const PLACEHOLDER_RE = /\[\[(.+?)\]\]/g;

export function isPlaceholder(value: string | null | undefined): boolean {
  return !!value && /^\s*\[\[.*\]\]\s*$/.test(value);
}

/** The value with placeholder markers removed (for metadata, alt text...). */
export function stripPlaceholders(value: string): string {
  return value.replace(PLACEHOLDER_RE, "").replace(/\s{2,}/g, " ").trim();
}
