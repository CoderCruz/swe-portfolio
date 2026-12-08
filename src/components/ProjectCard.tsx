import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Project } from "@/lib/projects";

export type ProjectCardProps = { project: Project };

const MAX_TAGS = 4;

export default function ProjectCard({ project }: ProjectCardProps) {
  const extra = project.tech.length - MAX_TAGS;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-zinc-900/70 hover:shadow-2xl hover:shadow-sky-500/5">
      <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-zinc-900">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight text-white">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, MAX_TAGS).map((t) => (
            <li key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
              {t}
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-md px-2 py-0.5 font-mono text-[11px] text-zinc-500">+{extra}</li>
          )}
        </ul>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-sky-400">
          View project
          <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
