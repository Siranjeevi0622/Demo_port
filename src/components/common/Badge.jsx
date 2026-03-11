const colorMap = {
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  zinc: "bg-zinc-700/50 text-zinc-300 border-zinc-600",
};

export default function Badge({ children, color = "zinc", className = "" }) {
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium
        border ${colorMap[color] || colorMap.zinc} ${className}
      `}
    >
      {children}
    </span>
  );
}
