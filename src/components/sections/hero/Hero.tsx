import LinkButton from "@/components/ui/Button/LinkButton";
import Container from "@/components/ui/Container";
import { getSingleContentful } from "@/lib/contentful/getContentful";
import { CtaButton } from "@/lib/contentful/types/CTASection";
import { Hero } from "@/lib/contentful/types/Hero";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { renderRichText } from "@/lib/utils/utils";
import { Document } from "@contentful/rich-text-types";
import Image from "next/image";
import React, { ReactNode } from "react";

interface HeroProps {
  id?: string;
  title?: string | ReactNode | Document;
  subtitle?: string;
  background?: string;
  variant?: "full" | "third" | "title";
  align?: "center" | "left" | "right";
  theme?: "dark" | "light";
  backgroundClassName?: string;
  textCard?: boolean;
  blendOverlay?: boolean;
}

export default async function HeroSection({
  id,
  title: propTitle,
  subtitle: propSubtitle,
  background: propBackground,
  variant = "full",
  align = "center",
  backgroundClassName = "bg-light-blue",
  theme = "dark",
  textCard = true,
  blendOverlay = false,
}: HeroProps) {
  let hero: Hero | null = null;
  let primaryCTA: CtaButton | undefined;
  let secondaryCTA: CtaButton | undefined;

  if (id) {
    hero = await getSingleContentful<Hero>("hero", id);
    if (hero?.ctaButtons?.length) {
      [primaryCTA, secondaryCTA] = hero.ctaButtons;
    }
  }

  const title = hero?.title ?? propTitle;
  const subtitle = hero?.subtitle ?? propSubtitle;
  const background = hero?.background ?? propBackground;

  const renderTitle = (title: string | ReactNode | Document) => {
    if (typeof title === "string") return title; // plain string
    if (React.isValidElement(title)) return title; // JSX element
    return renderRichText(title, richTextOptions); // Contentful rich text
  };

  const heightClasses = {
    full: "min-h-[90vh] md:min-h-[100vh]",
    third: "min-h-[65vh]",
    title: "min-h-[360px] md:min-h-[45vh]",
  };

  const alignClasses = {
    center: "text-center items-center",
    left: "text-left items-start",
    right: "text-right items-end",
  };

  return (
    <section
      className={`relative ${backgroundClassName} ${heightClasses[variant]} flex mb-24`}
    >
      {background && (
        <>
          <Image
            src={background}
            alt="Hero background"
            fill
            priority={true}
            quality={90}
            className={`object-cover object-center z-0 pointer-events-none ${
              blendOverlay && "filter grayscale"
            }`}
          />
          {blendOverlay && (
            <div className="absolute inset-0 bg-main-blue-gray/85 z-10" />
          )}
        </>
      )}

      <Container
        className={`relative z-20 flex flex-col ${
          variant == "full" ? "justify-end py-32" : "justify-end py-16"
        } ${alignClasses[align]} `}
      >
        <div
          className={`${
            textCard
              ? "bg-gradient-to-br from-[rgba(44,44,46,0.75)] to-[rgba(28,28,30,0.90)] rounded-md p-8 shadow-[inset_0_3px_0_#ffffff22,_0_8px_20px_rgba(0,0,0,0.3)]  backdrop-blur-sm text-white flex flex-col items-end"
              : ""
          }`}
        >
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-normal ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
          >
            {title && renderTitle(title)}
          </h1>
          {subtitle && (
            <p
              className={`mt-6 text-lg sm:text-xl ${
                theme === "dark" ? "text-light-gray" : "text-dark-gray"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
        {(primaryCTA || secondaryCTA) && (
          <div
            className={`mt-8 flex flex-wrap gap-8 ${
              align === "center"
                ? "justify-center"
                : align === "right"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            {primaryCTA?.ctaHref && (
              <LinkButton
                href={primaryCTA.ctaHref}
                variant="accent"
                theme={theme}
                showHeroIcon
                className="flex-1"
              >
                {primaryCTA.ctaText}
              </LinkButton>
            )}
            {secondaryCTA?.ctaHref && (
              <LinkButton
                href={secondaryCTA.ctaHref}
                variant="secondary"
                theme={theme}
                className={`flex-1 ${
                  primaryCTA && "md:min-h-[80px] min-h-[64px]"
                }`}
              >
                {secondaryCTA.ctaText}
              </LinkButton>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
