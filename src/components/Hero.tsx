import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { EMAIL } from "./socials";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8 lg:pt-32">
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to new opportunities
        </p>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Jose Cruz
        </h1>
        <p className="mt-3 text-xl font-medium tracking-tight text-zinc-400 sm:text-2xl lg:text-3xl">
          Full Stack Engineer
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          I build scalable, user-focused web applications with React, TypeScript, Node.js and Python.
          Previously at <span className="text-zinc-200">JPMorgan Chase</span>, shipping features on chase.com.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
          >
            View my work
            <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
