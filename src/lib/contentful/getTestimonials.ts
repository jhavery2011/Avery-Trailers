import client from "./client";
import "server-only";
import { unstable_cache } from "next/cache";
import type { Entry, EntrySkeletonType } from "contentful";

interface TestimonialEntrySkeleton extends EntrySkeletonType {
  fields: {
    name: string;
    testimonial: string;
    reviewUrl: string;
  };
}

interface TestimonialLink {
  sys: { id: string; linkType: "Entry"; type: "Link" };
}

interface TestimonialSectionSkeleton extends EntrySkeletonType {
  fields: {
    title: string;
    subtitle: string;
    testimonialEntries: TestimonialLink[];
  };
}

export interface Testimonial {
  name: string;
  testimonial: string;
  reviewUrl: string;
}

export interface TestimonialSectionData {
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

async function _fetchTestimonials(): Promise<TestimonialSectionData | null> {
  const res = await client.getEntries<TestimonialSectionSkeleton>({
    content_type: "homepageTestimonialSection",
    include: 2,
    limit: 1,
  });

  const section = res.items[0];
  if (!section) {
    console.error("No testimonial section data found");
    return null;
  }

  const { title, subtitle, testimonialEntries } =
    section.fields as TestimonialSectionSkeleton["fields"];

  if (!testimonialEntries) {
    console.error("No testimonialEntries found in section.fields");
    return null;
  }

  // Prepare lookup map from includes.Entry
  const allIncludedEntries = res.includes
    ?.Entry as Entry<TestimonialEntrySkeleton>[];

  const testimonialMap = new Map<string, Entry<TestimonialEntrySkeleton>>();
  allIncludedEntries?.forEach((entry) => {
    testimonialMap.set(entry.sys.id, entry);
  });

  const testimonials: Testimonial[] = testimonialEntries
    .map((link: TestimonialLink) => testimonialMap.get(link.sys.id))
    .filter((t): t is Entry<TestimonialEntrySkeleton> => !!t)
    .map((entry) => ({
      name: entry.fields.name as unknown as string,
      testimonial: entry.fields.testimonial as unknown as string, //fkin contentful type gymnastics 🤷
      reviewUrl: entry.fields.reviewUrl as unknown as string,
    }));

  return { title, subtitle, testimonials };
}

export const getTestimonials = unstable_cache(
  _fetchTestimonials,
  ["testimonials"],
  { tags: ["testimonials"] }
);
