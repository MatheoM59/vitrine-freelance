import { projects } from "@/app/data/projects";
import Container from "./Container";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="realisations"
      aria-labelledby="realisations-titre"
      className="border-y border-border bg-surface"
    >
      <Container className="flex flex-col gap-10 py-16 lg:py-22">
        <div className="flex max-w-[680px] flex-col gap-3">
          <p className="text-[15px] font-semibold text-accent">Réalisations</p>
          <h2
            id="realisations-titre"
            className="text-3xl leading-[1.15] font-bold sm:text-[40px]"
          >
            Des sites pensés pour les commerces.
          </h2>
        </div>

        {/* Autant de colonnes de 300 px au moins que la largeur le permet :
            la grille reste remplie avec deux projets comme avec trois. */}
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-6 gap-y-10">
          {projects.map((project) => (
            <li key={project.title}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
