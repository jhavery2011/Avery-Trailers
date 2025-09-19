import { getContentful } from "@/lib/contentful/getContentful";
import FAQAccordion from "./FAQAccordion";
import { FAQ } from "@/lib/contentful/types/FAQ";

export default async function FAQSection() {
  const faqs = await getContentful<FAQ>("faq");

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
