import { ReactNode } from "react";

interface UnderlineHoverProps {
  children: ReactNode;
  className?: string;
}

export default function UnderlineHover({
  children,
  className = "",
}: UnderlineHoverProps) {
  return (
    <span
      className={`relative inline-flex items-center gap-1
    after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0
    after:bg-accent-light-yellow after:transition-all after:duration-300
    hover:after:w-full
    ${className}`}
    >
      {children}
    </span>
  );
}
