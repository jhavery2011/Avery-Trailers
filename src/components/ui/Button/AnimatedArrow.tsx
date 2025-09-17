"use client";
import { motion } from "framer-motion";

type Props = {
  hovered: boolean;
  className?: string;
};

export default function AnimatedArrow({ hovered, className }: Props) {
  const state = hovered ? "hovered" : "initial";

  const parentVariants = {
    hovered: {
      rotate: -90,
      translateY: -2,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
    initial: {
      rotate: 0,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0,
      },
    },
  };

  // Roof
  const polylineVariants = {
    initial: {
      points: "24,16 28,20 32,24 28,28 24,32",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 35,
      },
    },
    hovered: {
      points: "24,10 32,16 36,24 32,32 24,38",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15,
      },
    },
  };

  const wallVariants = {
    initial: {
      x1: 14,
      y1: 24,
      x2: 32,
      y2: 24,
      transition: {
        type: "spring",
        stiffness: 600,
        damping: 35,
      },
    },
    hovered: {
      x1: 14,
      y1: 13,
      x2: 28,
      y2: 13,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const wallRightVariants = {
    initial: {
      x1: 14,
      y1: 24,
      x2: 32,
      y2: 24,
      transition: {
        type: "spring",
        stiffness: 600,
        damping: 35,
      },
    },
    hovered: {
      x1: 14,
      y1: 35,
      x2: 28,
      y2: 35,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const floorVariants = {
    initial: {
      x1: 12,
      y1: 13,
      x2: 12,
      y2: 35,
      opacity: 0,
      transition: {
        type: "tween",
        duration: 0.05,
      },
    },
    hovered: {
      x1: 15,
      y1: 13,
      x2: 15,
      y2: 35,
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.5,
        delay: 0.15,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  const doorXVariants = {
    initial: {
      d: `
      M15,19.5 L15,28.5 L15,28.5 L15,19.5 Z
      M15,28.5 L15,19.5
      M15,19.5 L15,28.5
    `,
      opacity: 0.0,
    },
    hovered: {
      d: `
      M27,19.5 L27,28.5 L15,28.5 L15,19.5 Z
      M27,28.5 L15,19.5
      M27,19.5 L15,28.5
    `,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: [0.25, 1, 0.5, 1],
        delay: 0.25,
      },
    },
  };

  return (
    <div className={className}>
      <motion.svg
        viewBox="0 0 48 48"
        variants={parentVariants}
        initial="initial"
        animate={state}
      >
        <motion.polyline
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          variants={polylineVariants}
          initial="initial"
          animate={state}
        />

        <motion.line
          stroke="currentColor"
          strokeWidth="2"
          variants={wallVariants}
          initial="initial"
          animate={state}
        />

        <motion.line
          stroke="currentColor"
          strokeWidth="2"
          variants={wallRightVariants}
          initial="initial"
          animate={state}
        />

        <motion.line
          stroke="currentColor"
          strokeWidth="2"
          variants={floorVariants}
          initial="initial"
          animate={state}
        />

        <motion.path
          stroke="currentColor"
          strokeWidth="1.7"
          fill="none"
          variants={doorXVariants}
          initial="initial"
          animate={state}
        />
      </motion.svg>
    </div>
  );
}
