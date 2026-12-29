import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { siteUrl } from "@/app/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Pas d'adresse officielle (`alternates.canonical`) ici : toutes les pages en
// hériteraient, chacune déclare donc la sienne. Le titre et la description de
// partage sont repris de ceux de la page par Next.js, et l'image de partage
// vient de opengraph-image.png.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Création de site web à Lille | Commerces et artisans",
  description:
    "Développeur web à Lille, je crée le site de votre commerce et je le fais évoluer avec vous. Réponse sous 24 h, devis gratuit, un seul interlocuteur.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Mathéo, développeur web à Lille",
  },
  // Cache toutes les pages aux moteurs de recherche pendant la version de test.
  // À retirer au vrai lancement (T16), une fois les mentions légales complètes.
  robots: { index: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
