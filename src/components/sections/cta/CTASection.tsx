import { getSingleContentful } from "@/lib/contentful/getContentful";
import { CtaSection } from "@/lib/contentful/types/CTASection";
import CTAAnimatedContent from "./CTAAnimatedContent";

export default async function CTASection({ id }: { id: string }) {
  const cta = await getSingleContentful<CtaSection>("ctaSection", id);

  if (!cta) return null;

  const { title, subtitle, backgroundImage, ctaButtons } = cta;

  return (
    <CTAAnimatedContent
      title={title}
      subtitle={subtitle}
      primaryCtaText={ctaButtons[0].ctaText}
      primaryCtaLink={ctaButtons[0].ctaHref}
      secondaryCtaText={ctaButtons[1].ctaText}
      secondaryCtaLink={ctaButtons[1].ctaHref}
      backgroundImageUrl={backgroundImage}
    />
  );
}
