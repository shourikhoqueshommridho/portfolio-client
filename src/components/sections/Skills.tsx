import { SiGit } from "react-icons/si";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconFor } from "@/lib/icons";
import { ecosystem, skillGroups } from "@/lib/site-data";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-24 px-6 md:px-20 overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="Technical Proficiency"
          title={
            <>
              Technical <span className="gradient-text">Skills</span>
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal x={-30} className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] shadow-2xl h-full hover:border-red-600/20 transition-all duration-500">
              <h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-3">
                <span className="w-8 h-1 gradient-bg rounded-full" />
                Core Stack
              </h3>
              <div className="space-y-9">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
                      {group.title}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {group.skills.map((skill) => {
                        const Icon = iconFor(skill.icon);
                        return (
                          <div
                            key={skill.name}
                            className="group/skill flex items-center gap-3 px-4 py-3 bg-white/[0.03] border border-white/[0.07] rounded-2xl hover:border-brand/40 hover:bg-brand/5 transition-all duration-300"
                          >
                            <span className="text-xl text-gray-400 group-hover/skill:text-brand transition-colors group-hover/skill:scale-110 duration-300">
                              <Icon aria-hidden="true" />
                            </span>
                            <span className="text-gray-200 font-semibold text-sm md:text-base">
                              {skill.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <Reveal x={30} className="h-full">
              <div className="bg-gradient-to-br from-red-900/10 to-transparent border border-white/5 p-8 rounded-[2.5rem] h-full">
                <h3 className="text-2xl font-bold text-white mb-8">Ecosystem</h3>
                <div className="grid grid-cols-3 gap-4">
                  {ecosystem.map((item) => {
                    const Icon = iconFor(item.icon);
                    return (
                      <div
                        key={item.name}
                        className="flex flex-col items-center justify-center aspect-square bg-white/5 rounded-3xl border border-white/5 hover:border-brand/40 hover:bg-brand/5 transition-all duration-500 group"
                      >
                        <span className="text-2xl text-gray-400 group-hover:text-white transition-colors">
                          <Icon aria-hidden="true" />
                        </span>
                        <span className="text-[9px] mt-2 uppercase tracking-widest text-gray-500 font-black group-hover:text-brand transition-colors">
                          {item.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal x={30} delay={0.1}>
              <div className="glass-panel p-8 rounded-[2.5rem] flex items-center justify-between group overflow-hidden relative">
                <div className="space-y-1 relative z-10">
                  <h4 className="text-white font-black text-xl italic uppercase tracking-tighter">
                    Version Control
                  </h4>
                  <p className="text-gray-500 text-sm">Git, GitHub & VS Code</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-red-600/10 flex items-center justify-center text-brand group-hover:rotate-[360deg] transition-transform duration-1000 relative z-10">
                  <SiGit size={28} aria-hidden="true" />
                </div>
                <div className="absolute -right-4 -bottom-2 text-white/[0.02] text-6xl font-black italic">
                  GIT
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
