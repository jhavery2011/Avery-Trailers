import { Quote } from "lucide-react";

import TestimonialCarousel from "./TestimonialCarousel";
import { getSingleContentful } from "@/lib/contentful/getContentful";
import { TestimonialSectionType } from "@/lib/contentful/types/TestimonialSection";

export default async function TestimonialSection() {
  const data = await getSingleContentful<TestimonialSectionType>(
    "testimonialSection"
  );
  if (!data) return null;

  const { title, subtitle, testimonialEntries } = data;

  return (
    <section className="max-w-5xl w-full mx-auto px-6 py-16 mb-48">
      <div className="mb-10 relative max-w-3xl mx-auto text-center">
        <Quote className="w-24 h-24 text-accent-heavy-yellow/35 absolute -right-8 top-10 -translate-x-1/2 -translate-y-1/2" />
        <h2 className="text-4xl font-bold text-gray-900 relative">{title}</h2>
        <p className="mt-2 text-gray-600 max-w-xl mx-auto">{subtitle}</p>
      </div>

      <TestimonialCarousel testimonials={testimonialEntries} />
    </section>
  );
}
