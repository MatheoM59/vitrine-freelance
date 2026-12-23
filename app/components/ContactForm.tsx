"use client";

import { useId, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { legalInfo } from "@/app/data/legal";
import LegalValue from "./LegalValue";

type RequiredField = "name" | "email" | "message";
type FieldErrors = Partial<Record<RequiredField, string>>;

/** Dans l'ordre d'affichage : le curseur va sur la première erreur. */
const requiredFields: readonly RequiredField[] = ["name", "email", "message"];

// Volontairement simple : repère les oublis (« @ », « .fr »), sans prétendre
// vérifier que l'adresse existe.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Renvoie le message d'erreur du champ, ou `undefined` s'il est bien rempli. */
function getError(field: RequiredField, rawValue: string): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name":
      return value ? undefined : "Indiquez votre nom.";
    case "email":
      if (!value) return "Indiquez votre e-mail.";
      return EMAIL_PATTERN.test(value)
        ? undefined
        : "Vérifiez votre e-mail, par exemple nom@exemple.fr.";
    case "message":
      return value ? undefined : "Écrivez votre message.";
  }
}

type FieldProps = {
  name: string;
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
        <input type={type} {...controlProps} />
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/** Formulaire de contact. L'envoi du message sera branché en T12. */
export default function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const nextErrors: FieldErrors = {};
    for (const field of requiredFields) {
      const error = getError(field, String(data.get(field) ?? ""));
      if (error) nextErrors[field] = error;
    }
    const firstInvalid = requiredFields.find((field) => nextErrors[field]);

    setErrors(nextErrors);
    setSubmitted(!firstInvalid);

    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    }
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

      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        <button
          type="submit"
          className="min-h-12 cursor-pointer rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-white hover:bg-accent-hover"
        >
          Envoyer mon message
        </button>
        {/* Toujours présent, même vide : les lecteurs d'écran n'annoncent que
            ce qui change dans une zone déjà là. */}
        <div role="status">
          {submitted && (
            <p className="[&_a]:whitespace-nowrap">
              {"L'envoi en ligne n'est pas encore disponible. Appelez-moi au "}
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
