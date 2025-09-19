"use client";

import { motion } from "framer-motion";
import LinkButton from "@/components/ui/Button/LinkButton";

type Props = {
  title: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  backgroundImageUrl?: string;
};

export default function CTAAnimatedContent({
  title,
  subtitle,
  primaryCtaText,
  primaryCtaLink,
  secondaryCtaText,
  secondaryCtaLink,
  backgroundImageUrl,
}: Props) {
  return (
    <section className="relative bg-gray-800 text-white overflow-hidden py-50">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url("${backgroundImageUrl}")` }}
      />
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-main-blue/15 to-white/15 z-0" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">{title}</h2>
        <p className="text-lg md:text-xl mb-8">{subtitle}</p>
        <div className="flex flex-wrap justify-center gap-6 mt-8 max-w-md mx-auto">
          <LinkButton
            href={primaryCtaLink}
            variant="accent"
            theme="dark"
            showHeroIcon
            className="flex-1 sm:flex-none whitespace-nowrap"
          >
            {primaryCtaText}
          </LinkButton>

          <LinkButton
            href={secondaryCtaLink}
            variant="secondary"
            theme="dark"
            className="flex-1 sm:flex-none whitespace-nowrap md:min-h-[80px] min-h-[64px]"
          >
            {secondaryCtaText}
          </LinkButton>
        </div>
      </motion.div>
    </section>
  );
}
