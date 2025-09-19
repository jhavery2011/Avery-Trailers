"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

import Container from "@/components/ui/Container";

type FeatureBlockProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
};

export default function FeatureBlock({
  eyebrow,
  title,
  subtitle,
  bullets,
  image,
  imageAlt,
  reverse = false,
}: FeatureBlockProps) {
  // Dynamic motion direction based on reverse
  const imageVariants = {
    hidden: { opacity: 0, x: reverse ? 100 : -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: reverse ? -40 : 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { delay: 0.1, duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section className="py-16">
      <Container>
        <div
          className={`flex flex-col md:flex-row items-center gap-12 ${
            reverse ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* Text Content */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6 w-full md:w-1/2"
          >
            {eyebrow && (
              <span className="text-sm mb-10 font-extrabold uppercase text-accent-heavy-yellow">
                {eyebrow}
              </span>
            )}
            <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
            {subtitle && <p className="text-lg text-dark-gray">{subtitle}</p>}

            <ul className="space-y-3">
              {bullets.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-dark-gray">
                  <CheckCircle className="w-5 h-5 text-accent-heavy-yellow mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative w-full h-64 md:h-96 flex-shrink-0 md:w-1/2"
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="rounded-md shadow-lg bg-cover"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
