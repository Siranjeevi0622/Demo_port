import Section, { SectionHeading } from "../components/common/Section";
import { SITE } from "../utils/constants";
import Button from "../components/common/Button";

const stats = [
  { value: "1+", label: "Years Experience" },
  { value: "10+", label: "Projects Built" },
  { value: "5+", label: "Tech Stacks" },
  { value: "2", label: "Internships" },
];

export default function About() {
  return (
    <Section id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — Text */}
        <div>
          <SectionHeading
            label="About Me"
            title="Full Stack Developer Focused on the Web"
          />

          <div className="space-y-4 text-zinc-400 text-base leading-relaxed">
            <p>
              I'm <span className="text-zinc-200 font-medium">P Siranjeevi</span>, a Full Stack Web Developer
              specializing in the <span className="text-cyan-400 font-medium">MERN stack</span> — building
              end-to-end web applications that are fast, scalable, and maintainable.
            </p>
            <p>
              My experience spans crafting{" "}
              <span className="text-zinc-200 font-medium">responsive, component-driven frontends</span> with
              React.js and Tailwind CSS, and architecting{" "}
              <span className="text-zinc-200 font-medium">RESTful backends</span> with Node.js, Express.js,
              and MongoDB.
            </p>
            <p>
              I care deeply about code quality, clean architecture, and developer experience — writing
              code that others can read, maintain, and build on.
            </p>
          </div>

          {/* Highlights */}
          <ul className="mt-6 space-y-2">
            {[
              "REST API design & MVC architecture",
              "JWT-based authentication & authorization",
              "MongoDB & MySQL schema design",
              "Agile workflow with Jira & Bitbucket",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-zinc-400 text-sm">
                <span className="mt-0.5 text-cyan-500 flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mt-8">
            <Button as="a" href="#contact" variant="primary">
              Let's Connect
            </Button>
            <Button as="a" href={SITE.github} target="_blank" rel="noreferrer" variant="outline">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </Button>
          </div>
        </div>

        {/* Right — Stats & Info card */}
        <div className="flex flex-col gap-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6
                  hover:border-zinc-600 transition-all group"
              >
                <p className="font-display text-3xl font-bold text-zinc-50 group-hover:text-cyan-400 transition-colors">
                  {s.value}
                </p>
                <p className="text-zinc-500 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Info card */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4">
            {[
              { label: "Location", value: SITE.location, icon: "📍" },
              { label: "Email", value: SITE.email, icon: "📧" },
              { label: "Status", value: "Open to opportunities", icon: "🟢" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="text-lg">{item.icon}</span>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">{item.label}</p>
                  <p className="text-zinc-200 text-sm font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
