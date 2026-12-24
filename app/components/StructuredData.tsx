import { legalInfo } from "@/app/data/legal";
import { siteUrl } from "@/app/data/site";

/** « 06 12 34 56 78 » devient « +33612345678 ». */
function toInternationalPhone(phone: string) {
  return phone.replace(/\s/g, "").replace(/^0/, "+33");
}

/** Fiche « entreprise locale », invisible, lue par les moteurs de recherche. */
export default function StructuredData() {
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Mathéo, développeur web",
    url: siteUrl,
    image: `${siteUrl}/matheo.jpg`,
    // JSON.stringify retire les champs `undefined` : pas de téléphone vide.
    telephone: legalInfo.phone
      ? toInternationalPhone(legalInfo.phone)
      : undefined,
    // Sans la rue, volontairement : elle ne figure que dans les mentions légales.
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lille",
      addressCountry: "FR",
    },
    areaServed: "Lille et métropole lilloise",
  };

  return (
    <script
      type="application/ld+json"
      // Un « < » dans une valeur pourrait fermer la balise : il est encodé,
      // comme le recommande la documentation de Next.js.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(business).replace(/</g, "\\u003c"),
      }}
    />
  );
}
