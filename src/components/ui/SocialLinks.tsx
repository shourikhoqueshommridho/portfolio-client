import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/lib/site-data";

interface SocialLinksProps {
  className?: string;
  hoverClass?: string;
}

export function SocialLinks({
  className = "",
  hoverClass = "hover:border-brand hover:bg-brand/10 hover:text-brand",
}: SocialLinksProps) {
  const links = [
    { label: "GitHub", href: site.github, Icon: FaGithub },
    { label: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn },
    { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
  ];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={label === "Email" ? undefined : "_blank"}
          rel={label === "Email" ? undefined : "noopener noreferrer"}
          className={`w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 transition-all duration-300 ${hoverClass}`}
        >
          <Icon size={17} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
