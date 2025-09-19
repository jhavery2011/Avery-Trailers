"use client";

import { ArrowRight, Caravan } from "lucide-react";
import clsx from "clsx";

type AnimatedArrowProps = {
  hovered: boolean;
  className?: string;
};

export default function AnimatedArrow({
  hovered,
  className,
}: AnimatedArrowProps) {
  return (
    <span
      className={clsx(
        "relative inline-flex items-center overflow-hidden",
        className
      )}
    >
      {/* Arrow */}
      <span
        className={clsx(
          "transition-transform duration-300 flex-shrink-0",
          hovered ? "translate-x-[200%]" : "translate-x-2/5"
        )}
      >
        <ArrowRight size={36} />
      </span>

      {/* Caravan icon */}
      <span
        className={clsx(
          "absolute left-0 top-1/2 -translate-y-1/2 transition-transform duration-300 flex items-center",
          hovered ? "translate-x-1/2 animate-wiggle" : "-translate-x-full"
        )}
      >
        <Caravan size={36} />
      </span>
    </span>
  );
}
