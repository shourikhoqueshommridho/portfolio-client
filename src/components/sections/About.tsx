import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconFor } from "@/lib/icons";
import { aboutHighlights, aboutParagraphs, site } from "@/lib/site-data";

export function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#0a0000b4] py-20 px-6 md:px-20 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="My Introduction"
          title="About Me"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal x={-50} className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Passionate Developer <br />
              <span className="gradient-text">{site.role}</span>
            </h3>
            {aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 30)}
                className="text-gray-400 text-base md:text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {aboutHighlights.map((highlight, index) => {
              const Icon = iconFor(highlight.icon);
              return (
                <Reveal
                  key={highlight.title}
                  delay={index * 0.08}
                  className={
                    index === aboutHighlights.length - 1 ? "sm:col-span-2" : ""
                  }
                >
                  <div className="group h-full p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:bg-brand/10 hover:border-brand/30 transition-all duration-500">
                    <div className="text-3xl text-brand mb-4 group-hover:scale-110 transition-transform">
                      <Icon aria-hidden="true" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {highlight.title}
                    </h4>
                    <p className="text-gray-500 text-sm group-hover:text-gray-300 transition-colors">
                      {index === 0
                        ? "From interfaces to APIs, databases and deployment."
                        : index === 4
                          ? "Always exploring new tools and sharpening the craft."
                          : "Applied through hands-on projects and continuous practice."}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute top-1/2 -right-10 text-[15vh] font-black text-white/[0.02] select-none pointer-events-none rotate-90 hidden lg:block uppercase">
        Passion
      </div>
    </section>
  );
}
