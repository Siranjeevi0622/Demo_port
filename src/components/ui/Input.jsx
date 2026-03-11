import { forwardRef } from "react";

const Input = forwardRef(function Input(
  { label, error, className = "", id, ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-zinc-300"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={`
          w-full px-4 py-2.5 rounded-lg text-sm
          bg-zinc-800/60 border border-zinc-700
          text-zinc-100 placeholder-zinc-500
          focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40
          transition-colors duration-200
          ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/40" : ""}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
});

export default Input;
