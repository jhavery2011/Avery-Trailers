import Hero from "@/components/sections/hero/Hero";

import CTASection from "@/components/sections/cta/CTASection";
import DealersSection from "@/components/sections/dealers/DealerSection";
import FAQSection from "@/components/sections/faq/FAQSection";
import FeaturesSection from "@/components/sections/features/FeaturesSection";
import ProcessSection from "@/components/sections/Process";
import StatsSection from "@/components/sections/stats/StatsSection";
import TestimonialSection from "@/components/sections/testimonials/TestimonialSection";
import { getHomepageHero } from "@/lib/contentful/getHomepageHero";
import { getDealers } from "@/lib/shedsuite/getDealers";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { renderRichText } from "@/lib/utils/utils";

export default async function Home() {
  const [hero, dealers] = await Promise.all([getHomepageHero(), getDealers()]);

  return (
    <>
      <Hero
        title={renderRichText(hero.title, richTextOptions)}
        subtitle={String(hero.subheading)}
        align="right"
        primaryCTA={{
          label: hero.ctaText as string,
          href: hero.ctaLink as string,
        }}
        secondaryCTA={{
          label: hero.cta2Text as string,
          href: hero.cta2Link as string,
        }}
        backgroundClassName="bg-light-gray"
        backgroundImageUrl={hero.backgroundUrl}
        theme="dark"
        variant="full"
      />
      <FeaturesSection />
      <StatsSection />
      <TestimonialSection />
      <ProcessSection videos={hero.ourProcessYoutubeVideoUrls as string[]} />
      <DealersSection dealers={dealers} />
      <FAQSection />
      <CTASection />
    </>
  );
}
