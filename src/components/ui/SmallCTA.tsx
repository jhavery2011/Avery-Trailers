import { ReactNode } from "react";
import { CallNowButton } from "./Button/CallNowButton";
import { ScrollToFormButton } from "./Button/ScrollToFormButton";
import Container from "./Container";

interface SmallCTAProps {
  defaultPhone?: string;
  title?: string;
  subtitle?: string;
  primaryCTA?: ReactNode;
  secondaryCTA?: ReactNode;
}

export default function SmallCTA({
  defaultPhone,
  title = "Ready to get started?",
  subtitle = "We are here to answer any questions.",
  primaryCTA,
  secondaryCTA,
}: SmallCTAProps) {
  return (
    <Container>
      <section className="bg-main-blue/10 p-6 rounded-md shadow-md flex flex-wrap items-center justify-between mb-24 gap-6">
        <div>
          <h3 className="text-xl font-semibold text-black mb-1 text-left">
            {title}
          </h3>
          <p className="text-dark-gray text-left">{subtitle}</p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 w-full md:w-auto">
          {/* Primary CTA */}
          {primaryCTA || (
            <CallNowButton
              phone={defaultPhone}
              className="md:min-h-[80px] min-h-[64px] w-full justify-center"
            />
          )}

          {/* Secondary CTA defaults to ScrollToFormButton */}
          {secondaryCTA ?? <ScrollToFormButton />}
        </div>
      </section>
    </Container>
  );
}
