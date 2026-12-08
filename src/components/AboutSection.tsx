import Image from "next/image";

const highlights = [
  { value: "7+", label: "Years experience" },
  { value: "JPMC", label: "Wealth Management" },
  { value: "Mentor", label: "Per Scholas" },
];

const skills = [
  "TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Express",
  "Python", "FastAPI", "MongoDB", "SQL", "Tailwind CSS", "REST APIs",
];

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading eyebrow="About" title="A bit about me" />

      <div className="duo-split mt-10 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 lg:gap-16">
        <div className="mx-auto w-full max-w-xs sm:max-w-sm md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
            <Image
              src="/headshot.jpg"
              alt="Portrait of Jose Cruz"
              fill
              sizes="(min-width: 768px) 40vw, 384px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
            I&apos;m a full-stack software engineer with 7 years of experience building scalable, user-focused
            applications. At JPMorgan Chase, I contributed to the Wealth Management team, developing and testing
            features on chase.com. I also mentored aspiring developers at Per Scholas, guiding them through React,
            Node.js, and full-stack fundamentals.
          </p>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            I take pride in writing clean, maintainable code, collaborating across teams, and continuously deepening
            my understanding of data structures, algorithms, and software architecture to build performant,
            impactful solutions.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
            {highlights.map((h) => (
              <div key={h.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
                <dt className="sr-only">{h.label}</dt>
                <dd className="text-lg font-semibold text-white sm:text-2xl">{h.value}</dd>
                <dd className="mt-1 text-[11px] leading-tight text-zinc-500 sm:text-sm">{h.label}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 text-sm font-medium text-zinc-400">Tools I work with</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-sky-400">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
    </div>
  );
}
