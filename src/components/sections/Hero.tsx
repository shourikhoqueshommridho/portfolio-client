"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Typewriter } from "@/components/ui/Typewriter";
import { heroTitles, heroDescription, site } from "@/lib/site-data";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-6 md:px-20 pt-32 pb-28"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -30 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center md:text-left min-w-0"
        >
          <p className="text-brand font-mono tracking-widest text-base md:text-lg uppercase font-bold">
            {site.role}
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight tracking-tight break-words">
            Hi, I&apos;m <br />
            <span className="gradient-text grid w-full">
              {heroTitles.map((title) => (
                <span
                  key={title}
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1"
                >
                  {title}
                </span>
              ))}
              <span className="col-start-1 row-start-1">
                <Typewriter strings={heroTitles} />
              </span>
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed mx-auto md:mx-0">
            {heroDescription}
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
            <a
              href="#projects"
              className="group relative px-8 py-3 bg-gradient-to-r from-brand to-brand-deep text-white font-bold rounded-full transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-red-900/20"
            >
              View My Work
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </a>

            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open my resume PDF in a new tab (Google Drive)"
              className="px-8 py-3 border border-red-900/50 text-white font-bold rounded-full hover:bg-red-900/10 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(206,38,38,0.1)]"
            >
              Download Resume <Download size={18} aria-hidden="true" />
            </a>
          </div>

          <SocialLinks className="justify-center md:justify-start pt-2" />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full border-2 border-dashed border-red-600/20 spin-slow" />
          <div className="relative w-[260px] h-[260px] md:w-[400px] md:h-[400px] rounded-full p-2 bg-gradient-to-tr from-brand to-transparent shadow-[0_0_50px_rgba(206,38,38,0.3)]">
            <SmartImage
              src={site.profileImage}
              fallbackSrc={site.profileFallback}
              alt={`${site.name} profile photograph`}
              className="w-full h-full object-cover rounded-full border-4 border-ink"
            />
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-brand transition-colors text-[10px] uppercase tracking-[0.3em]"
      >
        Scroll to Explore
        <span className="scroll-cue w-[1px] h-8 gradient-bg" />
      </a>
    </section>
  );
}
