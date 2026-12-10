import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLElement>;

function Card({ children, className = "", ...props }: CardProps) {
  return (
    <article
      className={`border border-cyan-100/10 bg-slate-900/50 shadow-xl shadow-black/10 backdrop-blur-md ${className}`}
      {...props}
    >
      {children}
    </article>
  );
}

export default Card;
