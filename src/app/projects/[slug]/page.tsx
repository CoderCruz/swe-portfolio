import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { allProjects } from "@/lib/projects";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  return { title: project ? `${project.title} | Jose Cruz` : "Project | Jose Cruz" };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) return notFound();

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
      >
        <FaArrowLeft className="h-3 w-3" />
        All projects
      </Link>

      <header className="mt-6">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">{project.title}</h1>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {project.site && (
            <a
              href={project.site}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
            >
              <FaExternalLinkAlt className="h-3 w-3" />
              Visit live site
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <FaGithub className="h-4 w-4" />
              View source
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={1280}
          height={720}
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="h-auto w-full"
          priority
        />
      </div>

      <div className="duo-split mt-10 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-sky-400">Overview</h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">{project.description}</p>
        </section>

        <aside>
          <h2 className="font-mono text-xs uppercase tracking-widest text-sky-400">Tech stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
              >
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
