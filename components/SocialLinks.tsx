import {
  IconBrandBehance,
  IconBrandInstagram,
  IconBrandLinkedin,
} from "@tabler/icons-react";

export const SOCIALS = [
  {
    href: "https://www.instagram.com/bymaizy/",
    label: "Instagram",
    Icon: IconBrandInstagram,
  },
  {
    href: "https://www.linkedin.com/in/mayashoukry/",
    label: "LinkedIn",
    Icon: IconBrandLinkedin,
  },
  {
    href: "https://www.behance.net/bymaizy",
    label: "Behance",
    Icon: IconBrandBehance,
  },
] as const;

// Pressable round icon buttons linking to Maya's actual profiles.
export default function SocialLinks({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  const box = size === "lg" ? "h-12 w-12" : "h-9 w-9";
  const icon = size === "lg" ? 26 : 20;
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {SOCIALS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Maya on ${label}`}
            className={`pressable flex ${box} items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-ink`}
          >
            <Icon size={icon} stroke={1.75} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
