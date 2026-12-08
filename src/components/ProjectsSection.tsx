import ProjectList from "./ProjectList";
import { SectionHeading } from "./AboutSection";
import { allProjects } from "@/lib/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading eyebrow="Projects" title="Selected work" />
      <div className="mt-10">
        <ProjectList projects={allProjects} />
      </div>
    </section>
  );
}
