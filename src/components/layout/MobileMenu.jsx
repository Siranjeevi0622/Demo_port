import { useEffect } from "react";
import { NAV_LINKS, SITE } from "../../utils/constants";

export default function MobileMenu({ open, onClose, activeSection }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 bg-zinc-950/80 backdrop-blur-sm z-40 md:hidden
          transition-opacity duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* Drawer */}
      <div
        className={`
          fixed top-0 right-0 h-full w-72 bg-zinc-900 border-l border-zinc-800 z-50 md:hidden
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between mb-8">
            <span className="font-display text-lg font-bold text-zinc-50">
              <span className="text-cyan-500">&lt;</span>Menu<span className="text-cyan-500">/&gt;</span>
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-1 flex-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`
                  px-4 py-3 rounded-lg text-base transition-all duration-200
                  ${activeSection === link.href
                    ? "text-cyan-400 bg-cyan-500/10 border-l-2 border-cyan-500"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                  }
                `}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex items-center justify-center gap-2 px-4 py-3 rounded-lg
              bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-sm transition-colors"
          >
            Download Resume
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}
