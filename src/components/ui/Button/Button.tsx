"use client";
import clsx from "clsx";
import { ElementType, useState } from "react";

import {
  baseButtonStyles,
  buttonVariants,
  disabledButtonStyles,
} from "./buttonStyles";
import AnimatedArrow from "./AnimatedArrow";
import AnimatedPhone from "./AnimatedPhone";

// Base props shared across all variants
type ButtonOwnProps = {
  variant?: "primary" | "secondary" | "accent";
  theme?: "dark" | "light";
  children: React.ReactNode;
  className?: string;
  showHeroIcon?: boolean;
  showPhoneIcon?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

// Polymorphic type helper
type PolymorphicButtonProps<T extends ElementType> = ButtonOwnProps &
  Omit<React.ComponentPropsWithoutRef<T>, keyof ButtonOwnProps> & {
    as?: T;
  };

export const Button = <T extends ElementType = "button">({
  as,
  variant = "primary",
  theme = "dark",
  children,
  className,
  showHeroIcon = false,
  showPhoneIcon = false,
  onClick,
  disabled = false,
  type = "button",
  ...props
}: PolymorphicButtonProps<T>) => {
  const [hovered, setHovered] = useState(false);

  const key = `${variant}-${theme}`;
  const style = buttonVariants[key] || buttonVariants["primary-dark"];

  const Component = as || "button";
  const isButton = Component === "button";

  return (
    <div
      className={`flex-1 flex ${clsx(
        disabled && "cursor-not-allowed inline-block"
      )}`}
    >
      <Component
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        {...(isButton ? { type, disabled, onClick } : { onClick })}
        className={clsx(
          baseButtonStyles,
          style,
          disabled && disabledButtonStyles,
          className
        )}
        {...props} // <-- allows href, target, rel, etc. when as="a"
      >
        {children}
        {showHeroIcon ? (
          <AnimatedArrow
            hovered={hovered}
            className="w-14 h-14 translate-x-1"
          />
        ) : (
          showPhoneIcon && (
            <AnimatedPhone
              hovered={hovered}
              className="w-7 h-7 md:w-8 md:h-8 translate-x-1 mx-3"
            />
          )
        )}
      </Component>
    </div>
  );
};
