import { contactLink, sectionLinks } from "@/app/data/navigation";
import Container from "./Container";
import MobileMenu from "./MobileMenu";

type HeaderProps = {
  /**
   * À mettre à « / » hors de l'accueil : les liens du menu sont des ancres de
   * l'accueil (« #services »), sans effet sur une autre page.
   */
  homePath?: "" | "/";
};

export default function Header({ homePath = "" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <a
        href="#contenu"
        className="sr-only rounded-[10px] bg-accent px-4 py-3 font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 hover:text-white"
      >
        Aller au contenu
      </a>

      <Container className="flex items-center justify-between gap-4 py-4">
        <a
          href={`${homePath}#accueil`}
          className="font-display text-[22px] font-bold text-foreground no-underline hover:text-foreground"
        >
          Mathéo<span className="text-accent">.</span>
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex gap-6 text-[15px] font-medium">
            {sectionLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={homePath + href}
                  className="text-subtle no-underline hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={homePath + contactLink.href}
            className="inline-flex min-h-11 items-center rounded-[10px] bg-accent px-3.5 text-sm font-semibold whitespace-nowrap text-white no-underline hover:bg-accent-hover hover:text-white sm:px-5 sm:text-[15px]"
          >
            {contactLink.label}
          </a>
          <MobileMenu homePath={homePath} />
        </div>
      </Container>
    </header>
  );
}
