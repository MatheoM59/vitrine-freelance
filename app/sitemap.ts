import type { MetadataRoute } from "next";
import { siteUrl } from "@/app/data/site";

// Obligatoire en export statique : le fichier est écrit à la compilation.
export const dynamic = "force-static";

// Les mentions légales sont à ajouter quand leur noindex sera retiré (T16).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
