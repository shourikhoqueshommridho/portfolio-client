"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { iconFor } from "@/lib/icons";
import { navLinks, site } from "@/lib/site-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
        scrolled
          ? "py-4 bg-black/50 backdrop-blur-md border-b border-red-900/20"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a
          href="#home"
          className="text-2xl md:text-3xl font-bold gradient-text tracking-tighter"
          onClick={() => setOpen(false)}
        >
          {site.brand}
        </a>

        <nav aria-label="Main navigation">
          <ul className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => {
              const Icon = iconFor(link.icon);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group relative flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-300 font-medium text-[15px]"
                  >
                    <span className="text-brand text-lg group-hover:scale-110 transition-transform">
                      <Icon aria-hidden="true" />
                    </span>
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] gradient-bg transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="md:hidden text-white cursor-pointer"
        >
          {open ? (
            <X size={30} className="text-brand" aria-hidden="true" />
          ) : (
            <Menu size={30} className="text-brand" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              reduceMotion
                ? { duration: 0.15 }
                : { type: "spring", damping: 25, stiffness: 200 }
            }
            className="fixed top-0 right-0 w-[75%] max-w-xs h-screen bg-ink border-l border-red-900/30 flex flex-col p-10 gap-6 md:hidden shadow-2xl"
          >
            <div className="flex justify-end">
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="text-brand"
              >
                <X size={30} aria-hidden="true" />
              </button>
            </div>
            {navLinks.map((link) => {
              const Icon = iconFor(link.icon);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 text-xl font-medium text-white hover:text-brand transition-colors border-b border-white/5 pb-4"
                >
                  <span className="text-brand-deep">
                    <Icon aria-hidden="true" />
                  </span>
                  {link.name}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
