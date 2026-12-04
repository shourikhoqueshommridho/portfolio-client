import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconFor } from "@/lib/icons";
import { capabilities } from "@/lib/site-data";

export function Capabilities() {
  return (
    <section
      id="services"
      className="relative w-full py-24 px-6 md:px-20 overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="What I Bring"
          title={
            <>
              What I <span className="gradient-text">Can Do</span>
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {capabilities.map((capability, index) => {
            const Icon = iconFor(capability.icon);
            return (
              <Reveal key={capability.title} delay={index * 0.07}>
                <article className="group relative h-full overflow-hidden rounded-[2rem] glass-panel p-8 hover:border-brand/30 hover:bg-brand/5 transition-all duration-500">
                  <span className="absolute -right-2 -bottom-4 text-white/[0.03] text-7xl font-black italic select-none">
                    0{index + 1}
                  </span>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-red-600/10 flex items-center justify-center text-brand mb-6 group-hover:rotate-[360deg] transition-transform duration-1000">
                      <Icon size={26} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {capability.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                      {capability.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
