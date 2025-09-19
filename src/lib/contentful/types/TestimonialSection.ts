export interface TestimonialSectionType {
  title: string;
  subtitle: string;
  testimonialEntries: Testimonial[];
}

export interface Testimonial {
  name: string;
  quote: string;
  reviewUrl: string;
}
