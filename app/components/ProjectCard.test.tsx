import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import type { Project } from "@/app/data/projects";
import ProjectCard from "./ProjectCard";

const clientProject: Project = {
  title: "Fleuriste · site vitrine",
  text: "Les clients voient les bouquets de la semaine.",
  image: { src: "/fleuriste.jpg", alt: "Page d'accueil du site du fleuriste" },
  isDemo: false,
};

const demoProject: Project = { ...clientProject, isDemo: true };

const projectWithoutImage: Project = { ...clientProject, image: null };

describe("Carte d'un projet", () => {
  it("affiche le titre et le texte du projet", () => {
    render(<ProjectCard project={clientProject} />);

    expect(
      screen.getByRole("heading", { level: 3, name: clientProject.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(clientProject.text)).toBeInTheDocument();
  });

  it("signale un projet de démonstration", () => {
    render(<ProjectCard project={demoProject} />);

    expect(screen.getByText("Projet de démonstration")).toBeInTheDocument();
  });

  it("n'affiche pas la mention pour un vrai projet", () => {
    render(<ProjectCard project={clientProject} />);

    expect(
      screen.queryByText("Projet de démonstration"),
    ).not.toBeInTheDocument();
  });

  it("affiche l'image du projet avec son texte alternatif", () => {
    render(<ProjectCard project={clientProject} />);

    expect(
      screen.getByRole("img", { name: "Page d'accueil du site du fleuriste" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Aperçu à venir")).not.toBeInTheDocument();
  });

  it("annonce un aperçu à venir quand le projet n'a pas d'image", () => {
    render(<ProjectCard project={projectWithoutImage} />);

    expect(screen.getByText("Aperçu à venir")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it.each([
    { name: "avec image", project: clientProject },
    {
      name: "de démonstration sans image",
      project: { ...demoProject, image: null },
    },
  ])(
    "n'a aucune erreur d'accessibilité détectée par axe ($name)",
    async ({ project }) => {
      const { container } = render(<ProjectCard project={project} />);

      const { violations } = await axe.run(container);

      expect(violations).toEqual([]);
    },
  );
});
