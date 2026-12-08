import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export const EMAIL = "cruzjosework@gmail.com";

export const socials = [
  { label: "Email", href: `mailto:${EMAIL}`, icon: FaEnvelope, external: false },
  { label: "GitHub", href: "https://github.com/CoderCruz", icon: FaGithub, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/josecruzsoftware/", icon: FaLinkedin, external: true },
];
