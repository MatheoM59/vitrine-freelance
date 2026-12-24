import type { MetadataRoute } from "next";
import { siteUrl } from "@/app/data/site";

// Obligatoire en export statique : le fichier est écrit à la compilation.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
