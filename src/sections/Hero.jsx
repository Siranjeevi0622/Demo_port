import { SITE } from "../utils/constants";
import Button from "../components/common/Button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(34,211,238,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
          border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium mb-8
          animate-[fadeInDown_0.6s_ease_both]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl
          text-zinc-50 leading-[1.05] tracking-tight mb-6
          animate-[fadeInUp_0.7s_0.1s_ease_both] [animation-fill-mode:both]">
          Hi, I'm{" "}
          <span className="relative">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
              SIRANJEEVI
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 200 8"
              preserveAspectRatio="none"
            >
              <path
                d="M0 6 Q50 2 100 6 Q150 10 200 6"
                stroke="#22d3ee"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </span>
        </h1>

        {/* Role */}
        <div className="flex items-center justify-center gap-3 mb-6
          animate-[fadeInUp_0.7s_0.2s_ease_both] [animation-fill-mode:both]">
          <div className="h-px w-8 bg-cyan-500/60" />
          <p className="text-cyan-400 font-semibold text-lg sm:text-xl tracking-wide">
            Full Stack Developer · MERN Stack
          </p>
          <div className="h-px w-8 bg-cyan-500/60" />
        </div>

        {/* Tagline */}
        <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10
          animate-[fadeInUp_0.7s_0.3s_ease_both] [animation-fill-mode:both]">
          I build{" "}
          <span className="text-zinc-200 font-medium">scalable, maintainable web applications</span>{" "}
          — from pixel-perfect UIs to robust APIs and databases.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16
          animate-[fadeInUp_0.7s_0.4s_ease_both] [animation-fill-mode:both]">
          <Button
            as="a"
            href="#projects"
            size="lg"
            className="font-semibold"
          >
            View Projects
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
          <Button
            as="a"
            href="#contact"
            variant="outline"
            size="lg"
          >
            Get in Touch
          </Button>
        </div>

        {/* Tech stack quick view */}
        <div className="animate-[fadeInUp_0.7s_0.5s_ease_both] [animation-fill-mode:both]">
          <p className="text-zinc-600 text-xs uppercase tracking-[0.15em] mb-4">Core Stack</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-medium rounded-lg
                  bg-zinc-900 border border-zinc-800 text-zinc-400
                  hover:border-cyan-500/40 hover:text-zinc-300 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
        animate-[fadeIn_1s_1.5s_ease_both] [animation-fill-mode:both]">
        <span className="text-zinc-600 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-zinc-600 to-transparent animate-[scrollPulse_2s_ease-in-out_infinite]" />
      </div>
    </section>
  );
}
