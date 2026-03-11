import { forwardRef } from "react";

const variants = {
  primary:
    "bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]",
  outline:
    "border border-zinc-600 hover:border-cyan-500 text-zinc-200 hover:text-cyan-400 bg-transparent",
  ghost:
    "bg-transparent hover:bg-zinc-800 dark:hover:bg-zinc-800 text-zinc-300 hover:text-cyan-400",
  danger:
    "bg-red-500 hover:bg-red-400 text-white",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    className = "",
    loading = false,
    disabled = false,
    as: Tag = "button",
    ...props
  },
  ref
) {
  return (
    <Tag
      ref={ref}
      disabled={disabled || loading}
      className={`
        inline-flex items-center gap-2 rounded-lg transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500
        disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </Tag>
  );
});

export default Button;
