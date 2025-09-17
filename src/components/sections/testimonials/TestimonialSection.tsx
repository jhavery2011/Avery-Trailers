import { Quote } from "lucide-react";

import { getTestimonials } from "@/lib/contentful/getTestimonials";
import TestimonialCarousel from "./TestimonialCarousel";

export default async function TestimonialSection() {
  const data = await getTestimonials();
  if (!data) return null;

  const { title, subtitle, testimonials } = data;

  return (
    <section className="max-w-5xl w-full mx-auto px-6 py-16 mb-48">
      <div className="mb-10 relative max-w-3xl mx-auto text-center">
        <Quote className="w-24 h-24 text-light-blue/35 absolute -right-8 top-10 -translate-x-1/2 -translate-y-1/2" />
        <h2 className="text-4xl font-bold text-gray-900 relative">{title}</h2>
        <p className="mt-2 text-gray-600 max-w-xl mx-auto">{subtitle}</p>
      </div>

      <TestimonialCarousel testimonials={testimonials} />
    </section>
  );
}
