export default function Loader({ size = "md", className = "" }) {
  const sizes = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };
  return (
    <div
      className={`
        ${sizes[size]} rounded-full
        border-2 border-zinc-700 border-t-cyan-500
        animate-spin ${className}
      `}
    />
  );
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-zinc-950 flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4">
        <Loader size="lg" />
        <p className="text-zinc-500 text-sm">Loading...</p>
      </div>
    </div>
  );
}
