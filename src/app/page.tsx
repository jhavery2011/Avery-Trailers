import HeroSection from "@/components/sections/hero/Hero";

import CTASection from "@/components/sections/cta/CTASection";
import DealersSection from "@/components/sections/dealers/DealerSection";
import FAQSection from "@/components/sections/faq/FAQSection";
import FeaturesSection from "@/components/sections/features/FeaturesSection";
import StatsSection from "@/components/sections/stats/StatsSection";
import TestimonialSection from "@/components/sections/testimonials/TestimonialSection";
import { getContentful } from "@/lib/contentful/getContentful";
import { Dealer } from "@/lib/contentful/types/Dealer";

export default async function Home() {
  const dealers = await getContentful<Dealer>("dealer");

  return (
    <>
      <HeroSection
        id="4X7OPjtscRoVk69N9GlMvI"
        align="right"
        backgroundClassName="bg-light-gray"
        theme="dark"
        variant="full"
      />
      <FeaturesSection />
      <StatsSection />
      <TestimonialSection />
      {/* <ProcessSection videos={hero.ourProcessYoutubeVideoUrls as string[]} /> */}
      <DealersSection dealers={dealers} />
      <FAQSection />
      <CTASection id="FeRHHCOGT7v3sxUdVaF2R" />
    </>
  );
}
