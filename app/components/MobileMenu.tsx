"use client";

import { useEffect, useRef, useState } from "react";
import { sectionLinks } from "@/app/data/navigation";

const PANEL_ID = "menu-mobile";

type MobileMenuProps = {
  /** Page d'accueil à placer devant les ancres, comme dans Header. */
  homePath: "" | "/";
};

/** Bouton « Menu » et panneau de liens, affichés seulement sur petit écran. */
export default function MobileMenu({ homePath }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[10px] border border-border-strong bg-surface font-semibold text-foreground sm:px-4"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
        {/* Sur téléphone, seule l'icône s'affiche : le mot reste lu à voix haute. */}
        <span className="sr-only sm:not-sr-only">Menu</span>
      </button>

      {open && (
        <nav
          id={PANEL_ID}
          aria-label="Menu mobile"
          className="absolute inset-x-0 top-full border-b border-border bg-surface shadow-lg"
        >
          <ul className="mx-auto flex max-w-page flex-col px-6 py-2">
            {sectionLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={homePath + href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center font-medium text-subtle no-underline hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
