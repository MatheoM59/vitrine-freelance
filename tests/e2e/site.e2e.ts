import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";

/** Adresse qui n'existe pas, à deux niveaux comme un ancien lien. */
const unknownPath = "/ancienne-page/inconnue";

const pages = [
  { name: "accueil", path: "/" },
  { name: "mentions légales", path: "/mentions-legales" },
  { name: "404", path: unknownPath },
];

const phone = { name: "téléphone", width: 390, height: 844 };
const desktop = { name: "ordinateur", width: 1280, height: 800 };

/** Attend la fin des chargements : avant, les boutons ne réagissent pas encore. */
async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" });
}

/** Lance axe sur toute la page et résume chaque erreur en une ligne. */
async function findAxeErrors(page: Page): Promise<string[]> {
  await page.addScriptTag({ content: axe.source });
  const { violations } = await page.evaluate(() =>
    (window as unknown as { axe: typeof axe }).axe.run(document),
  );
  return violations.flatMap(({ id, nodes }) =>
    nodes.map(({ target }) => `${id} : ${target.join(" ")}`),
  );
}

for (const { name, path } of pages) {
  test.describe(`Page ${name}`, () => {
    for (const width of [320, 390, 768, 1280]) {
      test(`ne défile pas horizontalement à ${width} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await open(page, path);

        const contentWidth = await page.evaluate(
          () => document.documentElement.scrollWidth,
        );

        expect(contentWidth).toBeLessThanOrEqual(width);
      });
    }

    for (const { name: device, ...size } of [phone, desktop]) {
      test(`n'a aucune erreur axe sur ${device}`, async ({ page }) => {
        await page.setViewportSize(size);
        await open(page, path);

        expect(await findAxeErrors(page)).toEqual([]);
      });
    }

    // À inverser au vrai lancement, une fois les mentions légales complètes.
    test("demande aux moteurs de recherche de ne pas l'indexer", async ({
      page,
    }) => {
      await page.goto(path);

      // Next.js peut écrire la balise deux fois sur la 404 : on les lit toutes.
      const rules = await page
        .locator('meta[name="robots"]')
        .evaluateAll((tags) => tags.map((tag) => tag.getAttribute("content")));

      expect(rules.join(", ")).toContain("noindex");
    });
  });
}

test("donne la vraie adresse du site à l'image de partage", async ({
  page,
}) => {
  await page.goto("/");

  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");

  expect(new URL(String(image)).origin).toBe(
    "https://vitrine-freelance.pages.dev",
  );
});

test("affiche dans l'onglet une icône aux couleurs du logo", async ({
  page,
}) => {
  await page.goto("/");

  const colors = await page.evaluate(async () => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const icon = new Image();
    icon.src = String(link?.href);
    await icon.decode();

    const canvas = document.createElement("canvas");
    canvas.width = icon.naturalWidth;
    canvas.height = icon.naturalHeight;
    const context = canvas.getContext("2d")!;
    context.drawImage(icon, 0, 0);
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);

    const found = new Set<string>();
    for (let i = 0; i < data.length; i += 4) {
      found.add(data.slice(i, i + 3).join(" "));
    }
    return [...found];
  });

  // Le M foncé (--color-foreground) et le point bleu (--color-accent).
  expect(colors).toContain("16 24 40");
  expect(colors).toContain("29 78 216");
});

test("répond avec le code 404 et la page en français à une adresse inconnue", async ({
  page,
}) => {
  const response = await page.goto(unknownPath);

  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Page introuvable | Mathéo, développeur web");
  await expect(
    page.getByRole("heading", { level: 1, name: "Cette page n'existe pas." }),
  ).toBeVisible();
});

test("n'a aucune erreur axe avec le menu ouvert sur téléphone", async ({
  page,
}) => {
  await page.setViewportSize(phone);
  await open(page, "/");

  await page.getByRole("button", { name: "Menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Menu mobile" }),
  ).toBeVisible();

  expect(await findAxeErrors(page)).toEqual([]);
});

for (const { name: device, ...size } of [phone, desktop]) {
  test(`n'a aucune erreur axe avec les questions ouvertes sur ${device}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await open(page, "/");

    const questions = await page
      .getByRole("region", { name: "Vos questions" })
      .getByRole("button")
      .all();
    expect(questions.length).toBeGreaterThan(0);
    for (const question of questions) {
      await question.click();
      await expect(question).toHaveAttribute("aria-expanded", "true");
    }

    expect(await findAxeErrors(page)).toEqual([]);
  });

  test(`n'a aucune erreur axe avec le formulaire en erreur sur ${device}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await open(page, "/");

    await page.getByRole("button", { name: "Envoyer mon message" }).click();
    await expect(page.getByText("Indiquez votre nom.")).toBeVisible();

    expect(await findAxeErrors(page)).toEqual([]);
  });
}
