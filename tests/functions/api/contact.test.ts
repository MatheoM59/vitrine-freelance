// @vitest-environment node

// Ce fichier n'est pas à côté de la fonction : Cloudflare Pages transforme
// chaque fichier du dossier functions/ en adresse du site.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { onRequestPost } from "@/functions/api/contact";

const env = {
  RESEND_API_KEY: "cle-de-test",
  CONTACT_TO: "matheo@exemple.fr",
  CONTACT_FROM: "Site vitrine <site@exemple.fr>",
};

const validMessage = {
  name: "Marie Dupont",
  email: "marie@exemple.fr",
  activity: "Boulangerie",
  city: "Lille",
  message: "Je voudrais un site pour ma boulangerie.",
  // Champ piège : invisible pour les visiteurs, donc toujours vide.
  subject: "",
};

// Remplace l'appel à Resend : aucun vrai mail ne part pendant les tests.
const resend = vi.fn<typeof fetch>();

beforeEach(() => {
  resend.mockReset();
  resend.mockImplementation(async () => Response.json({ id: "mail-de-test" }));
  vi.stubGlobal("fetch", resend);
  // Les pannes sont notées dans le journal de Cloudflare, pas dans celui des tests.
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function postRaw(body: string, settings: Partial<typeof env> = env) {
  const request = new Request("https://exemple.fr/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  return onRequestPost({ request, env: settings });
}

function post(body: unknown, settings?: Partial<typeof env>) {
  return postRaw(JSON.stringify(body), settings);
}

/** Le mail demandé à Resend, lu dans l'unique appel attendu. */
function getSentMail() {
  expect(resend).toHaveBeenCalledTimes(1);
  const [url, init] = resend.mock.calls[0];
  return {
    url: String(url),
    method: init?.method,
    headers: new Headers(init?.headers),
    body: JSON.parse(String(init?.body)),
  };
}

describe("Message valide", () => {
  it("demande à Resend d'envoyer le mail, avec la clé privée", async () => {
    const response = await post(validMessage);

    expect(response.status).toBe(200);
    const mail = getSentMail();
    expect(mail.url).toBe("https://api.resend.com/emails");
    expect(mail.method).toBe("POST");
    expect(mail.headers.get("Authorization")).toBe("Bearer cle-de-test");
    expect(mail.headers.get("Content-Type")).toBe("application/json");
  });

  it("utilise les adresses des réglages et répond directement au client", async () => {
    await post(validMessage);

    const { body } = getSentMail();
    expect([body.to].flat()).toEqual(["matheo@exemple.fr"]);
    expect(body.from).toBe("Site vitrine <site@exemple.fr>");
    expect([body.reply_to].flat()).toEqual(["marie@exemple.fr"]);
  });

  it("met le nom dans l'objet et toutes les réponses dans le texte", async () => {
    await post(validMessage);

    const { body } = getSentMail();
    expect(body.subject).toContain("Marie Dupont");
    for (const answer of [
      "Marie Dupont",
      "marie@exemple.fr",
      "Boulangerie",
      "Lille",
      "Je voudrais un site pour ma boulangerie.",
    ]) {
      expect(body.text).toContain(answer);
    }
  });

  it("envoie du texte simple, jamais le HTML d'un inconnu", async () => {
    await post({ ...validMessage, message: "<b>Bonjour</b>" });

    const { body } = getSentMail();
    expect(body.text).toContain("<b>Bonjour</b>");
    expect(body).not.toHaveProperty("html");
  });

  it("garde l'objet du mail sur une seule ligne", async () => {
    await post({ ...validMessage, name: "Marie\r\nDupont" });

    expect(getSentMail().body.subject).not.toMatch(/[\r\n]/);
  });

  it("retire les espaces autour des réponses", async () => {
    await post({ ...validMessage, email: "  marie@exemple.fr  " });

    expect([getSentMail().body.reply_to].flat()).toEqual(["marie@exemple.fr"]);
  });

  it("accepte un message sans activité ni ville", async () => {
    const { name, email, message } = validMessage;

    const response = await post({ name, email, message });

    expect(response.status).toBe(200);
    expect(getSentMail().body.text).not.toMatch(/undefined|null/);
  });
});

describe("Message refusé", () => {
  it.each([
    { problem: "nom vide", change: { name: "" } },
    { problem: "nom fait d'espaces", change: { name: "   " } },
    { problem: "nom absent", change: { name: undefined } },
    { problem: "e-mail vide", change: { email: "" } },
    { problem: "e-mail incomplet", change: { email: "marie@exemple" } },
    { problem: "message vide", change: { message: "" } },
    { problem: "nom qui n'est pas du texte", change: { name: 42 } },
    { problem: "ville qui n'est pas du texte", change: { city: ["Lille"] } },
  ])("n'envoie rien : $problem", async ({ change }) => {
    const response = await post({ ...validMessage, ...change });

    expect(response.status).toBe(400);
    expect(resend).not.toHaveBeenCalled();
  });

  it.each(["", "pas du JSON", "null", "[]", '"texte"'])(
    "n'envoie rien quand la requête contient « %s »",
    async (body) => {
      const response = await postRaw(body);

      expect(response.status).toBe(400);
      expect(resend).not.toHaveBeenCalled();
    },
  );
});

describe("Longueur maximale", () => {
  const emailEnd = "@exemple.fr";
  const limits = [
    { field: "name", max: 100, end: "" },
    { field: "email", max: 254, end: emailEnd },
    { field: "activity", max: 100, end: "" },
    { field: "city", max: 100, end: "" },
    { field: "message", max: 5000, end: "" },
  ];

  it.each(limits)(
    "accepte $max caractères dans « $field »",
    async ({ field, max, end }) => {
      const value = "a".repeat(max - end.length) + end;

      const response = await post({ ...validMessage, [field]: value });

      expect(response.status).toBe(200);
      expect(resend).toHaveBeenCalledTimes(1);
    },
  );

  it.each(limits)(
    "refuse un caractère de plus dans « $field »",
    async ({ field, max, end }) => {
      const value = "a".repeat(max + 1 - end.length) + end;

      const response = await post({ ...validMessage, [field]: value });

      expect(response.status).toBe(400);
      expect(resend).not.toHaveBeenCalled();
    },
  );
});

describe("Champ piège", () => {
  it("fait croire au robot que son message est parti, sans rien envoyer", async () => {
    const response = await post({ ...validMessage, subject: "Promo" });

    expect(response.status).toBe(200);
    expect(resend).not.toHaveBeenCalled();
  });
});

describe("Pannes", () => {
  it.each(["RESEND_API_KEY", "CONTACT_TO", "CONTACT_FROM"])(
    "signale une erreur si le réglage %s manque",
    async (setting) => {
      const response = await post(validMessage, {
        ...env,
        [setting]: undefined,
      });

      expect(response.status).toBe(500);
      expect(resend).not.toHaveBeenCalled();
    },
  );

  it.each([403, 429, 500])(
    "signale l'échec quand Resend répond %i, sans en donner le détail",
    async (status) => {
      resend.mockImplementation(async () =>
        Response.json({ message: "détail interne" }, { status }),
      );

      const response = await post(validMessage);

      expect(response.status).toBe(502);
      expect(await response.text()).not.toContain("détail interne");
    },
  );

  it("signale l'échec quand Resend est injoignable", async () => {
    resend.mockRejectedValue(new TypeError("Failed to fetch"));

    const response = await post(validMessage);

    expect(response.status).toBe(502);
  });
});
