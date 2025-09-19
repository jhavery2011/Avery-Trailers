"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/lib/hooks/useCountUp";

type StatBlockProps = {
  value: string;
  label: string;
  icon?: React.ReactNode;
  index: number;
};

export default function StatBlock({
  value,
  label,
  icon,
  index,
}: StatBlockProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const numericValue = parseInt(value.replace(/\D/g, ""));
  const suffix = value.match(/\D+$/)?.[0] || "";
  const display = useCountUp(isInView ? numericValue : 0);

  return (
    <motion.div
      ref={ref}
      className="px-6 py-10 flex flex-col items-center justify-center text-center"
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2 }}
    >
      <div className="mb-6 text-main-blue">{icon}</div>
      <span className="text-4xl font-bold text-accent-heavy-yellow">
        {display}
        {suffix}
      </span>
      <span className="mt-2 text-dark-gray text-xl">{label}</span>
    </motion.div>
  );
}
