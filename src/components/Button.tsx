import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "border-cyan-300/70 bg-cyan-300/10 text-cyan-50 hover:bg-cyan-300/20"
      : "border-slate-400/30 bg-slate-900/40 text-slate-200 hover:border-cyan-300/60";

  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center gap-2 border px-4 py-2 text-xs font-semibold tracking-widest transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
