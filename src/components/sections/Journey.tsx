import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconFor } from "@/lib/icons";
import { journey } from "@/lib/site-data";

export function Journey() {
  return (
    <section
      id="journey"
      className="relative w-full py-24 px-6 md:px-20 overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="The Path So Far"
          title={
            <>
              My Journey <span className="gradient-text">&amp; Experience</span>
            </>
          }
        />

        <div className="relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand via-brand/40 to-transparent" />

          <div className="space-y-10">
            {journey.map((entry, index) => {
              const Icon = iconFor(entry.icon);
              const rightSide = index % 2 === 1;
              return (
                <Reveal
                  key={entry.title}
                  delay={index * 0.06}
                  x={rightSide ? 30 : -30}
                  className={`relative pl-16 md:pl-0 md:w-1/2 ${
                    rightSide ? "md:ml-auto" : ""
                  }`}
                >
                  <div
                    className={`absolute left-0 md:left-auto top-6 w-10 h-10 rounded-full bg-ink border border-brand/40 flex items-center justify-center text-brand shadow-[0_0_20px_rgba(206,38,38,0.25)] ${
                      rightSide ? "md:-left-5" : "md:-right-5"
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </div>

                  <article className="glass-panel group p-6 md:p-8 rounded-3xl hover:border-brand/30 hover:bg-brand/5 transition-all duration-500">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-brand tracking-widest">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-lg md:text-xl font-bold text-white">
                          {entry.title}
                        </h3>
                      </div>
                    </div>
                    {entry.organization && (
                      <p className="text-brand/80 text-sm mt-2 font-medium">
                        {entry.organization}
                      </p>
                    )}
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-4">
                      {entry.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
