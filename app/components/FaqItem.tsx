"use client";

import { useId, useState } from "react";
import type { FaqEntry } from "@/app/data/faq";

/** Une question de la FAQ : un bouton qui montre ou cache sa réponse. */
export default function FaqItem({ question, answer }: FaqEntry) {
  const [open, setOpen] = useState(false);
  const answerId = useId();

  return (
    <div className="border-t border-border">
      <h3 className="text-[19px] font-bold">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={answerId}
          onClick={() => setOpen((isOpen) => !isOpen)}
          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 py-5 text-left hover:text-accent"
        >
          {question}
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`shrink-0 text-accent ${open ? "rotate-180" : ""}`}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </h3>
      {/* Cachée plutôt que retirée : la réponse reste dans le HTML, où Google
          peut la lire. */}
      <p id={answerId} hidden={!open} className="pb-5 text-muted">
        {answer}
      </p>
    </div>
  );
}
