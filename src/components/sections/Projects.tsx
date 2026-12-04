"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { iconFor } from "@/lib/icons";
import { projects } from "@/lib/site-data";
import type { Project } from "@/types";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [usePinnedScroll, setUsePinnedScroll] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setUsePinnedScroll(wide.matches && !calm.matches);
    update();
    wide.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useLayoutEffect(() => {
    if (!usePinnedScroll) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          snap: 1 / 2,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => context.revert();
  }, [usePinnedScroll]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden mt-15 mb-15"
    >
      <div
        className={`flex h-screen items-center px-6 md:px-24 hide-scrollbar scroll-pl-6 md:scroll-pl-24 ${
          usePinnedScroll ? "overflow-hidden" : "overflow-x-auto snap-x snap-mandatory"
        }`}
      >
        <div ref={trackRef} className="flex items-center">
          <div className="project-card min-w-[85vw] sm:min-w-[70vw] md:min-w-[50vw] h-full flex flex-col justify-center pr-10 snap-start">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-[12vw] md:text-[10vw] font-black text-white leading-[0.85] tracking-tighter uppercase">
                My <br />
                <span className="gradient-text italic">Projects.</span>
              </h2>
              <div className="flex items-center gap-4 mt-6">
                <div className="w-12 h-[2px] gradient-bg" />
                <p className="text-white/20 text-[10px] uppercase tracking-[0.4em]">
                  Scroll to Explore
                </p>
              </div>
            </motion.div>
          </div>

          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card min-w-[85vw] sm:min-w-[70vw] md:min-w-[600px] h-[560px] md:h-[520px] mr-8 md:mr-12 relative group overflow-hidden rounded-[2.5rem] border border-white/5 shadow-2xl bg-[#0a0a0a] snap-start">
      <div className="absolute inset-0 z-0 bg-[#080000]">
        <div className="absolute inset-0 bg-brand/10 blur-3xl" />
        <SmartImage
          src={project.image}
          fallbackSrc={project.fallbackImage}
          alt={`${project.title} project screenshot`}
          className="w-full h-full object-contain object-center p-4 md:p-6 opacity-70 grayscale-[0.2] brightness-[0.55] group-hover:grayscale-0 group-hover:brightness-90 group-hover:scale-[1.02] transition-all duration-[1.2s]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050000] via-[#050000]/75 to-[#050000]/35 z-10" />
      </div>

      <div className="absolute inset-0 z-20 p-6 md:p-12 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full gradient-bg" />
              <span className="text-[9px] font-bold uppercase text-white/50 tracking-widest">
                {project.category}
              </span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight">
              {project.title}
            </h3>
          </div>
          <span className="text-white/5 font-black text-6xl italic">
            0{index + 1}
          </span>
        </div>

        <div className="space-y-3 md:space-y-5">
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[9px] md:text-[10px] uppercase tracking-wider text-gray-500">
            {project.features.map((feature) => (
              <span key={feature} className="before:mr-1.5 before:text-brand before:content-['•']">
                {feature}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] md:text-[10px] uppercase tracking-wider text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex flex-wrap gap-3 md:gap-4 text-lg md:text-xl gradient-text">
              {project.technologies.map((tech) => {
                const Icon = iconFor(tech);
                return (
                  <span
                    key={tech}
                    title={tech}
                    className="hover:scale-110 transition-transform"
                  >
                    <Icon aria-hidden="true" />
                  </span>
                );
              })}
            </div>

            {project.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.links.map((link) => {
                  const isLive = link.label.toLowerCase().includes("live");
                  const Icon = isLive ? Globe2 : FaGithub;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} — ${project.title}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 md:px-3 md:py-2 rounded-full bg-white/10 hover:bg-brand text-white text-[10px] md:text-[11px] font-semibold transition-colors"
                    >
                      <Icon size={13} aria-hidden="true" />
                      {link.label}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
