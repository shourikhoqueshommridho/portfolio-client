"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

interface TypewriterProps {
  strings: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
}

export function Typewriter({
  strings,
  typeSpeed = 75,
  deleteSpeed = 40,
  pause = 1800,
}: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState(strings[0] ?? "");

  useEffect(() => {
    if (reduceMotion || strings.length === 0) return;

    let stringIndex = 0;
    let charIndex = strings[0].length;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = strings[stringIndex] ?? "";

      if (!deleting && charIndex < current.length) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        timeout = setTimeout(tick, typeSpeed);
        return;
      }

      if (deleting && charIndex > 0) {
        charIndex -= 1;
        setText(current.slice(0, charIndex));
        timeout = setTimeout(tick, deleteSpeed);
        return;
      }

      if (!deleting) {
        deleting = true;
        timeout = setTimeout(tick, pause);
        return;
      }

      deleting = false;
      stringIndex = (stringIndex + 1) % strings.length;
      timeout = setTimeout(tick, typeSpeed);
    };

    timeout = setTimeout(tick, pause);
    return () => clearTimeout(timeout);
  }, [strings, typeSpeed, deleteSpeed, pause, reduceMotion]);

  return (
    <span>
      {text}
      <span className="text-white/60" aria-hidden="true">
        |
      </span>
    </span>
  );
}
