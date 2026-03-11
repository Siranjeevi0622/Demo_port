import { useState } from "react";
import Section, { SectionHeading } from "../components/common/Section";
import { skillCategories } from "../data/skills";

export default function Skills() {
  const [active, setActive] = useState("frontend");
  const current = skillCategories.find((c) => c.id === active);

  return (
    <Section id="skills" className="relative">
      {/* Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <SectionHeading
        label="Skills"
        title="Technical Expertise"
        subtitle="A focused skill set built around the MERN stack and modern web development."
      />

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Category Tabs */}
        <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 flex-shrink-0">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`
                flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium
                whitespace-nowrap text-left transition-all duration-200
                ${active === cat.id
                  ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
                  : "bg-zinc-900/40 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600"
                }
              `}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Panel */}
        <div className="flex-1 bg-zinc-900/40 border border-zinc-800 rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-8">
            <span className="text-xl">{current.icon}</span>
            <h3 className="font-display text-lg font-semibold text-zinc-100">
              {current.label}
            </h3>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {current.skills.map((skill, i) => (
              <div
                key={skill.name}
                className="
                  group relative p-4 rounded-xl
                  bg-gradient-to-br from-zinc-800/50 to-zinc-900/50
                  border border-zinc-700/50 hover:border-cyan-500/50
                  transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10
                  hover:-translate-y-1 cursor-default
                  flex flex-col items-center justify-center gap-2
                "
                style={{
                  animation: `slideUp 0.4s ease-out ${i * 50}ms forwards`,
                  opacity: 0,
                }}
              >
                <style>{`
                  @keyframes slideUp {
                    from {
                      opacity: 0;
                      transform: translateY(12px);
                    }
                    to {
                      opacity: 1;
                      transform: translateY(0);
                    }
                  }
                `}</style>

                <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                  {skill.icon}
                </span>
                <span className="text-xs font-medium text-zinc-300 text-center group-hover:text-cyan-400 transition-colors">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>

          {/* Skill Count */}
          {/* <div className="mt-8 pt-6 border-t border-zinc-800">
            <p className="text-xs text-zinc-500 uppercase tracking-wider">
              <span className="text-cyan-400 font-semibold">{current.skills.length}</span> skills in this category
            </p>
          </div> */}
        </div>
      </div>

      {/* Tech Badge Cloud */}
      <div className="mt-16">
        <p className="text-zinc-600 text-xs uppercase tracking-[0.18em] text-center mb-6">
          All Technologies
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {skillCategories.flatMap((cat) =>
            cat.skills.map((s) => s.name)
          ).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-xs font-medium rounded-lg
                bg-zinc-900/60 border border-zinc-800 text-zinc-400
                hover:border-cyan-500/30 hover:text-cyan-400
                hover:-translate-y-0.5 transition-all cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}