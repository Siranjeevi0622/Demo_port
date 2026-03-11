import { useState } from "react";
import Section, { SectionHeading } from "../components/common/Section";
import { projects, categories } from "../data/projects";
import Badge from "../components/common/Badge";

const colorKeys = ["cyan", "amber", "violet", "green", "rose"];

function ProjectCard({ project, index }) {
  const colorKey = colorKeys[index % colorKeys.length];

  return (
    <article
      className="group relative bg-zinc-900/60 border border-zinc-800 rounded-2xl
        overflow-hidden hover:border-zinc-600 transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl hover:shadow-zinc-900/60 flex flex-col"
    >
      {/* Top accent bar */}
      <div
        className="h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ background: project.color }}
      />

      {/* Image Container */}
      {project.image && (
        <div className="relative h-40 overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-950 opacity-50" />
          
          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-3 right-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1
                bg-zinc-950/90 border border-cyan-500/50 rounded-full text-xs font-medium text-cyan-400">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Featured
              </div>
            </div>
          )}
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display font-bold text-zinc-100 text-lg leading-snug
              group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
          </div>
          <Badge color={colorKey}>{project.category}</Badge>
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Key Features */}
        <div className="mb-5">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
            Key Features
          </p>
          <ul className="space-y-1">
            {project.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs text-zinc-400">
                <span className="mt-0.5 text-cyan-500 flex-shrink-0">›</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs rounded-md
                bg-zinc-800 border border-zinc-700 text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-400
              hover:text-zinc-100 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            GitHub
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-400
              hover:text-cyan-400 transition-colors ml-auto"
          >
            Live Demo
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" className="relative">
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <SectionHeading
          label="Projects"
          title="Things I've Built"
          subtitle="Real-world projects focused on scalability, clean code, and solid architecture."
        />

        {/* Filter */}
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`
                px-3 py-1.5 text-xs font-medium rounded-lg transition-all
                ${filter === cat
                  ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
                  : "bg-zinc-900/40 border border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="https://github.com/Siranjeevi0622"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium
            border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200
            transition-all"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
          View All on GitHub
        </a>
      </div>
    </Section>
  );
}