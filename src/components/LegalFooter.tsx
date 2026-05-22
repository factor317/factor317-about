/**
 * Reusable footer for TanStack/React routes.
 * Static HTML pages in public/ use matching markup — keep in sync when updating links.
 */
const LEGAL_LINKS = {
  hub: "/legal/",
  terms: "/legal/terms/",
  privacy: "/legal/privacy/",
} as const;

type LegalFooterProps = {
  className?: string;
  showHub?: boolean;
  showEmail?: boolean;
};

export function LegalFooter({ className, showHub = false, showEmail = true }: LegalFooterProps) {
  return (
    <footer className={className ?? "site-footer border-t border-rule py-10 text-sm text-fg-soft"}>
      <div className="container mx-auto flex flex-wrap items-start justify-between gap-4 px-6">
        <span>© factor317</span>
        <nav className="footer-links inline-flex flex-wrap gap-x-5 gap-y-1" aria-label="Legal">
          {showHub && (
            <a href={LEGAL_LINKS.hub} className="text-fg-muted hover:text-accent">
              Legal
            </a>
          )}
          <a href={LEGAL_LINKS.terms} className="text-fg-muted hover:text-accent">
            Terms
          </a>
          <a href={LEGAL_LINKS.privacy} className="text-fg-muted hover:text-accent">
            Privacy
          </a>
          {showEmail && (
            <a href="mailto:info@factor317.com" className="text-fg-muted hover:text-accent">
              info@factor317.com
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}

export { LEGAL_LINKS };
