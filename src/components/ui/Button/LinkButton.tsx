"use client";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import AnimatedArrow from "./AnimatedArrow";
import { baseButtonStyles, buttonVariants } from "./buttonStyles";

type LinkButtonProps = {
  variant?: "primary" | "secondary" | "accent";
  theme?: "light" | "dark";
  children: React.ReactNode;
  className?: string;
  href: string;
  showHeroIcon?: boolean;
};

export default function LinkButton({
  variant = "primary",
  theme = "dark",
  children,
  className,
  href,
  showHeroIcon = false,
}: LinkButtonProps) {
  const [hovered, setHovered] = useState(false);

  const key = `${variant}-${theme}`;
  const style = buttonVariants[key] || buttonVariants["primary-dark"];
  return (
    <Link
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      href={href}
      passHref
      className={clsx(baseButtonStyles, style, className)}
    >
      {children}
      {showHeroIcon && (
        <AnimatedArrow
          hovered={hovered}
          className="w-14 h-14 translate-x-1 flex items-center"
        />
      )}
    </Link>
  );
}
