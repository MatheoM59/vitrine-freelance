import Image from "next/image";
import type { Project } from "@/app/data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, text, image, isDemo } = project;

  return (
    <article className="flex flex-col gap-3">
      <div className="relative flex aspect-16/10 items-center justify-center overflow-hidden rounded-[14px] bg-accent-soft">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover object-top"
          />
        ) : (
          <p className="text-subtle">Aperçu à venir</p>
        )}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      {isDemo && (
        <p className="self-start rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent">
          Projet de démonstration
        </p>
      )}
      <p className="text-muted">{text}</p>
    </article>
  );
}
