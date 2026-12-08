import { socials } from "./socials";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-zinc-500">© {new Date().getFullYear()} Jose Cruz. All rights reserved.</p>
        <ul className="flex items-center gap-5">
          {socials.map(({ label, href, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="text-sm text-zinc-500 transition-colors hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
