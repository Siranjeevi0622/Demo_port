export default function Card({ children, className = "", hover = true, ...props }) {
  return (
    <div
      className={`
        bg-zinc-900/60 dark:bg-zinc-900/60 light:bg-white
        border border-zinc-800 dark:border-zinc-800 light:border-zinc-200
        rounded-2xl backdrop-blur-sm
        ${hover ? "hover:border-zinc-600 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-zinc-900/50" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
