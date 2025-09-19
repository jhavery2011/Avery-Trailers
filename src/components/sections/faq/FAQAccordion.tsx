"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ } from "@/lib/contentful/types/FAQ";

type Props = {
  faqs: FAQ[];
};

export default function FAQAccordion({ faqs }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-6">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-gray-100 shadow-sm border border-light-gray"
        >
          <button
            onClick={() => toggle(index)}
            className="w-full text-left px-6 py-5 flex justify-between items-center font-medium text-lg md:text-xl
               rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-main-blue
               transition cursor-pointer hover:bg-light-blue/20 text-black"
          >
            {faq.question}
            <span
              className={`transform transition-transform duration-300 ${
                openIndex === index ? "rotate-45" : "rotate-0"
              } text-main-blue text-2xl`}
            >
              <Plus className="w-6 h-6" />
            </span>
          </button>

          <motion.div
            initial={false}
            animate={{
              height: openIndex === index ? "auto" : 0,
              opacity: openIndex === index ? 1 : 0,
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
            style={{ pointerEvents: openIndex === index ? "auto" : "none" }}
          >
            <div className="px-6 pb-5 text-dark-gray text-base md:text-lg">
              {faq.answer}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
