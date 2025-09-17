"use client";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

interface AnimatedPhoneProps {
  hovered: boolean;
  className?: string;
}

export default function AnimatedPhone({
  hovered,
  className,
}: AnimatedPhoneProps) {
  return (
    <motion.div
      animate={hovered ? { rotate: [0, -15, 15, -10, 10, 0] } : { rotate: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={className}
    >
      <Phone className="w-full h-full" />
    </motion.div>
  );
}
