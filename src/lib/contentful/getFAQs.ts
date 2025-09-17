import { unstable_cache } from "next/cache";
import client from "./client";

export interface FAQ {
  question: string;
  answer: string;
}

export async function _fetchFAQs(): Promise<FAQ[]> {
  const res = await client.getEntries({ content_type: "faq" });

  const faqs = res.items.map((item) => ({
    question: item.fields.question as string,
    answer: item.fields.answer as string,
  }));

  return faqs;
}

export const getFAQs = unstable_cache(_fetchFAQs, ["faqs"], { tags: ["faqs"] });
