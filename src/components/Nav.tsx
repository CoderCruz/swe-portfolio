import Link from "next/link";
import { socials } from "./socials";

const links = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-md supports-[backdrop-filter]:bg-background/50 pt-[env(safe-area-inset-top)]">
      <nav className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-mono text-sm sm:text-base font-semibold tracking-tight text-white">
          cruz<span className="text-sky-400">code</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-6">
          <ul className="flex items-center gap-1 sm:gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-md px-2 py-1.5 text-xs sm:text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <span aria-hidden className="hidden sm:block h-5 w-px bg-white/10" />

          <ul className="flex items-center">
            {socials.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid h-9 w-9 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
