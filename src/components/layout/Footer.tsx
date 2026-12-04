import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { navLinks, site } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="relative bg-[#050000] pt-20 pb-10 px-6 md:px-20 overflow-hidden border-t border-white/5">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a
              href="#home"
              className="inline-block text-3xl font-black text-white tracking-tighter italic"
            >
              Dev<span className="text-brand">Shourik</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Full Stack Web Developer building modern, scalable and user-friendly
              web applications with clean code and thoughtful design.
            </p>
            <div className="flex gap-4">
              {[
                { label: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn, hover: "hover:bg-[#0077b5]" },
                { label: "GitHub", href: site.github, Icon: FaGithub, hover: "hover:bg-brand" },
                { label: "Email", href: `mailto:${site.email}`, Icon: Mail, hover: "hover:bg-brand" },
              ].map(({ label, href, Icon, hover }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  className={`w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all duration-300 ${hover}`}
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">
              Navigation
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-brand transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-gray-500 hover:text-brand transition-colors text-sm"
                >
                  <Mail size={15} className="text-brand shrink-0" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-500 hover:text-brand transition-colors text-sm"
                >
                  <FaGithub size={15} className="text-brand shrink-0" aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-500 hover:text-brand transition-colors text-sm"
                >
                  <FaLinkedinIn size={15} className="text-brand shrink-0" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">
              Let&apos;s Build
            </h4>
            <p className="text-gray-500 text-sm mb-3">Have an idea in mind?</p>
            <p className="text-gray-500 text-sm mb-3">
              Open to projects and collaboration.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-2 text-brand hover:text-white transition-colors text-sm font-semibold"
            >
              Start a conversation <ArrowUp size={14} className="rotate-45" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[10px] uppercase tracking-widest">
            © 2026 <span className="text-white">{site.brand}</span>. All Rights Reserved.
          </p>
          <a
            href="#home"
            className="group flex items-center gap-3 text-gray-500 hover:text-white transition-all text-[10px] uppercase tracking-widest"
          >
            Back to Top
            <span className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all">
              <ArrowUp size={12} className="group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
