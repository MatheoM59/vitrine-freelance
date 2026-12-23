"use client";

import { useId, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { legalInfo } from "@/app/data/legal";
import {
  getError,
  maxLengths,
  TRAP_FIELD,
  type ContactField,
} from "@/app/lib/contact";
import LegalValue from "./LegalValue";

type RequiredField = Extract<ContactField, "name" | "email" | "message">;
type FieldErrors = Partial<Record<RequiredField, string>>;
type SendStatus = "idle" | "sending" | "sent" | "failed";

/** Dans l'ordre d'affichage : le curseur va sur la première erreur. */
const requiredFields: readonly RequiredField[] = ["name", "email", "message"];

type FieldProps = {
  name: ContactField;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
  error?: string;
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
};

/** Un champ avec son label et, s'il y en a une, son erreur juste en dessous. */
function Field({
  name,
  label,
  type = "text",
  autoComplete,
  required = false,
  multiline = false,
  error,
  onChange,
}: FieldProps) {
  const id = useId();
  const errorId = `${id}-erreur`;
  const controlProps = {
    id,
    name,
    autoComplete,
    required,
    onChange,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: `w-full rounded-lg border p-3 ${error ? "border-red-700" : "border-border-strong"}`,
  };

  return (
    <div
      className={`flex flex-col gap-1.5 ${multiline ? "sm:col-span-2" : ""}`}
    >
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required && (
          <span aria-hidden="true" className="text-red-700">
            {" *"}
          </span>
        )}
      </label>
      {multiline ? (
        <textarea rows={4} {...controlProps} />
      ) : (
        // Pas de limite sur le message : le navigateur couperait un texte collé
        // sans prévenir. Une erreur s'affiche à la place.
        <input type={type} maxLength={maxLengths[name]} {...controlProps} />
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/** Envoie les réponses à la fonction du site. Renvoie `false` en cas d'échec. */
async function sendMessage(data: FormData): Promise<boolean> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data)),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/** Formulaire de contact. Les messages passent par functions/api/contact.ts. */
export default function ContactForm() {
  const trapId = useId();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SendStatus>("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const nextErrors: FieldErrors = {};
    for (const field of requiredFields) {
      const error = getError(field, String(data.get(field) ?? ""));
      if (error) nextErrors[field] = error;
    }
    const firstInvalid = requiredFields.find((field) => nextErrors[field]);

    setErrors(nextErrors);
    if (firstInvalid) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const sent = await sendMessage(data);
    if (sent) form.reset();
    setStatus(sent ? "sent" : "failed");
  }

  /** Props communes aux champs obligatoires. */
  function requiredProps(field: RequiredField) {
    return {
      name: field,
      required: true,
      error: errors[field],
      // Seul un champ déjà en erreur est revérifié pendant la saisie : on ne
      // signale rien à quelqu'un qui n'a pas fini d'écrire.
      onChange: (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => {
        if (!errors[field]) return;
        setErrors({ ...errors, [field]: getError(field, event.target.value) });
      },
    };
  }

  return (
    // noValidate : nos messages remplacent les bulles du navigateur, qui
    // s'affichent dans sa langue et pas dans celle du site.
    <form
      noValidate
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-[18px] bg-surface p-6 text-foreground sm:grid-cols-2 sm:p-8"
    >
      <p className="text-sm text-muted sm:col-span-2">* Champ obligatoire</p>

      <Field label="Votre nom" autoComplete="name" {...requiredProps("name")} />
      <Field
        label="Votre e-mail"
        type="email"
        autoComplete="email"
        {...requiredProps("email")}
      />
      <Field label="Votre activité" name="activity" />
      <Field label="Votre ville" name="city" autoComplete="address-level2" />
      <Field label="Votre message" multiline {...requiredProps("message")} />

      {/* Piège à robots : caché à l'écran, aux lecteurs d'écran et au clavier.
          La fonction d'envoi écarte les messages où il est rempli. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor={trapId}>Ne pas remplir ce champ</label>
        <input
          id={trapId}
          type="text"
          name={TRAP_FIELD}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        {/* aria-disabled plutôt que disabled, qui ferait perdre le curseur aux
            visiteurs au clavier. C'est handleSubmit qui bloque le double envoi. */}
        <button
          type="submit"
          aria-disabled={status === "sending" ? true : undefined}
          className="min-h-12 cursor-pointer rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-white hover:bg-accent-hover aria-disabled:cursor-default aria-disabled:opacity-60"
        >
          Envoyer mon message
        </button>
        {/* Toujours présent, même vide : les lecteurs d'écran n'annoncent que
            ce qui change dans une zone déjà là. */}
        <div role="status">
          {status === "sending" && <p>Envoi en cours…</p>}
          {status === "sent" && (
            <p>
              Merci, votre message est bien envoyé. Je vous réponds sous 24 h.
            </p>
          )}
          {status === "failed" && (
            <p className="[&_a]:whitespace-nowrap">
              {"Votre message n'est pas parti. Réessayez, ou appelez-moi au "}
              <LegalValue
                value={legalInfo.phone}
                label="téléphone"
                linkPrefix="tel:"
              />
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
