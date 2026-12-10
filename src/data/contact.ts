/** Contact links shared by every side of the site. */
export type ContactLink = {
  id: "email" | "github" | "linkedin" | "instagram" | "resume" | "cv";
  label: string;
  value: string;
  href: string;
  external: boolean;
};

export const EMAIL = "j.meng1024@gmail.com";

export const CONTACT_LINKS: ContactLink[] = [
  { id: "email", label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  {
    id: "github",
    label: "GitHub",
    value: "@AtumCor",
    href: "https://github.com/AtumCor",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "in/jmeng1024",
    href: "https://linkedin.com/in/jmeng1024",
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@atumcor",
    href: "https://instagram.com/atumcor",
    external: true,
  },
  {
    id: "resume",
    label: "Resume",
    value: "View PDF",
    href: `${import.meta.env.BASE_URL}Jiaming_(Jerry)_Meng.pdf`,
    external: true,
  },
  {
    id: "cv",
    label: "CV",
    value: "Academic CV (PDF)",
    href: `${import.meta.env.BASE_URL}Jiaming_(Jerry)_Meng_CV.pdf`,
    external: true,
  },
];

export const linkProps = (link: ContactLink) =>
  link.external ? { href: link.href, target: "_blank", rel: "noreferrer" } : { href: link.href };
