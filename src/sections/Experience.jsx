import Section, { SectionHeading } from "../components/common/Section";
import { experiences, education } from "../data/experience";
import Badge from "../components/common/Badge";

function ExperienceCard({ exp, isLast }) {
  return (
    <div className="relative pl-8 pb-10">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[11px] top-3 bottom-0 w-px bg-zinc-800" />
      )}

      {/* Dot */}
      <div className={`
        absolute left-0 top-2 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center
        ${exp.highlight
          ? "border-cyan-500 bg-cyan-500/20"
          : "border-zinc-700 bg-zinc-900"
        }
      `}>
        <div className={`w-2 h-2 rounded-full ${exp.highlight ? "bg-cyan-400" : "bg-zinc-600"}`} />
      </div>

      {/* Card */}
      <div className={`
        bg-zinc-900/60 border rounded-2xl p-6
        ${exp.highlight ? "border-zinc-700 hover:border-zinc-600" : "border-zinc-800"}
        transition-all duration-300 hover:-translate-y-0.5
      `}>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display font-bold text-zinc-100 text-lg">{exp.role}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-cyan-400 font-medium text-sm">{exp.company}</span>
              <span className="text-zinc-700">·</span>
              <span className="text-zinc-500 text-sm">{exp.location}</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <Badge color={exp.highlight ? "cyan" : "zinc"}>{exp.type}</Badge>
            <span className="text-zinc-500 text-xs">{exp.duration}</span>
          </div>
        </div>

        <p className="text-zinc-400 text-sm leading-relaxed mb-4">{exp.description}</p>

        <ul className="space-y-1.5 mb-5">
          {exp.responsibilities.map((r) => (
            <li key={r} className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="mt-1 w-1 h-1 rounded-full bg-cyan-500 flex-shrink-0" />
              {r}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-800">
          {exp.techUsed.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs rounded-md bg-zinc-800 border border-zinc-700 text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" className="relative">
      <div className="absolute top-20 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <SectionHeading
        label="Experience"
        title="Work & Education"
        subtitle="Building real-world skills through hands-on development and team collaboration."
      />

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Experience */}
        <div>
          <h3 className="font-display font-semibold text-zinc-300 text-base mb-8 flex items-center gap-2">
            <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Work Experience
          </h3>
          {experiences.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              isLast={i === experiences.length - 1}
            />
          ))}
        </div>

        {/* Education */}
        <div>
          <h3 className="font-display font-semibold text-zinc-300 text-base mb-8 flex items-center gap-2">
            <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
            Education
          </h3>

          {education.map((edu) => (
            <div
              key={edu.id}
              className="bg-zinc-900/60 border border-zinc-700 rounded-2xl p-6"
            >
              <Badge color="cyan" className="mb-4">B.E. Degree</Badge>
              <h4 className="font-display font-bold text-zinc-100 text-lg mb-1">
                {edu.degree}
              </h4>
              <p className="text-cyan-400 font-medium text-sm mb-1">{edu.institution}</p>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-zinc-500 text-xs">{edu.duration}</span>
                <span className="text-zinc-700">·</span>
                <span className="text-emerald-400 text-xs font-medium">{edu.grade}</span>
              </div>
              <ul className="space-y-2">
                {edu.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="mt-1 w-1 h-1 rounded-full bg-cyan-500 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
