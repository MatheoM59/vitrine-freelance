import {
  contactFields,
  getError,
  TRAP_FIELD,
  type ContactMessage,
} from "../../app/lib/contact";

/** Réglages privés : .dev.vars en local, tableau de bord Cloudflare en ligne. */
type Env = {
  RESEND_API_KEY?: string;
  /** Adresse qui reçoit les messages. */
  CONTACT_TO?: string;
  /** Adresse d'expédition, sur un domaine autorisé dans Resend. */
  CONTACT_FROM?: string;
};

type Context = { request: Request; env: Env };

const RESEND_URL = "https://api.resend.com/emails";
const RESEND_TIMEOUT_MS = 10_000;

function reply(status: number) {
  return new Response(null, { status });
}

/** Lit le JSON reçu, ou renvoie `null` si ce n'est pas un objet. */
async function readBody(
  request: Request,
): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return typeof body === "object" && body !== null
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** Revérifie tout : on peut appeler cette adresse sans passer par le site. */
function parseMessage(body: Record<string, unknown>): ContactMessage | null {
  const message: ContactMessage = {
    name: "",
    email: "",
    activity: "",
    city: "",
    message: "",
  };

  for (const field of contactFields) {
    const value = body[field] ?? "";
    if (typeof value !== "string" || getError(field, value)) return null;
    message[field] = value.trim();
  }
  return message;
}

function formatText({ name, email, activity, city, message }: ContactMessage) {
  return [
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Activité : ${activity || "non précisée"}`,
    `Ville : ${city || "non précisée"}`,
    "",
    message,
  ].join("\n");
}

/** POST /api/contact : envoie le message du formulaire par mail, avec Resend. */
export async function onRequestPost({
  request,
  env,
}: Context): Promise<Response> {
  const body = await readBody(request);
  if (!body) return reply(400);

  // Le robot croit avoir réussi : il n'a pas de raison d'essayer autrement.
  if (body[TRAP_FIELD]) return reply(200);

  const message = parseMessage(body);
  if (!message) return reply(400);

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Formulaire de contact : un réglage privé manque.");
    return reply(500);
  }

  // Les journaux ne contiennent jamais le message ni l'adresse du visiteur.
  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: message.email,
        subject: `Nouveau message de ${message.name.replace(/\s+/g, " ")}`,
        text: formatText(message),
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
    if (response.ok) return reply(200);
    console.error(`Resend a refusé l'envoi (code ${response.status}).`);
  } catch {
    console.error("Resend est injoignable.");
  }
  return reply(502);
}
