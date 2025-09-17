import { FAQ, getFAQs } from "@/lib/contentful/getFAQs";
import FAQAccordion from "./FAQAccordion";

export default async function FAQSection() {
  const faqs: FAQ[] = await getFAQs();

  return (
    <section className="bg-white py-32">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
}
