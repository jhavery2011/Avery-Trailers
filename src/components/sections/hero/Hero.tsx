import LinkButton from "@/components/ui/Button/LinkButton";
import Container from "@/components/ui/Container";
import Image from "next/image";
import { HeroProps } from "./types";

export default function Hero({
  title,
  subtitle,
  variant = "full",
  align = "center",
  primaryCTA,
  secondaryCTA,
  backgroundClassName = "bg-light-blue",
  backgroundImageUrl,
  theme = "dark",
  textCard = true,
  blendOverlay = false,
}: HeroProps) {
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
      {backgroundImageUrl && (
        <>
          <Image
            src={backgroundImageUrl}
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
            {title}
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
            {primaryCTA && (
              <LinkButton
                href={primaryCTA.href}
                variant="accent"
                theme={theme}
                showHeroIcon
                className="flex-1"
              >
                {primaryCTA.label}
              </LinkButton>
            )}
            {secondaryCTA && (
              <LinkButton
                href={secondaryCTA.href}
                variant="secondary"
                theme={theme}
                className={`flex-1 ${
                  primaryCTA && "md:min-h-[80px] min-h-[64px]"
                }`}
              >
                {secondaryCTA.label}
              </LinkButton>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
