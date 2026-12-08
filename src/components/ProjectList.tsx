import ProjectCard from "./ProjectCard";
import { Project } from "@/lib/projects";

export type ProjectListProps = { projects: Project[] };

export default function ProjectList({ projects }: ProjectListProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 spanned:grid-cols-2">
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </div>
  );
}
