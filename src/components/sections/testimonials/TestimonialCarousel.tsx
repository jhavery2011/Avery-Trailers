"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

type Testimonial = {
  name: string;
  testimonial: string;
  reviewUrl: string;
};

type Props = {
  testimonials: Testimonial[];
};

export default function TestimonialCarousel({ testimonials }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    skipSnaps: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    // For selected index update
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();

    // For dragging cursor state
    const onPointerDown = () => setIsDragging(true);
    const onPointerUp = () => setIsDragging(false);

    emblaApi.on("pointerDown", onPointerDown);
    emblaApi.on("pointerUp", onPointerUp);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("pointerDown", onPointerDown);
      emblaApi.off("pointerUp", onPointerUp);
    };
  }, [emblaApi]);

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="embla overflow-hidden p-6" ref={emblaRef}>
        <div className="embla__container flex">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`embla__slide flex-shrink-0 w-[80%] p-6 m-2 ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              } group relative rounded-md bg-white/20 shadow`}
            >
              <div className="flex flex-col justify-between h-full gap-6">
                <p className="italic text-lg text-black flex-grow">
                  &quot;{testimonial.testimonial}&quot;
                </p>
                <p className="font-semibold text-right text-black">
                  {testimonial.name}
                </p>
              </div>

              <a
                href={testimonial.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${testimonial.name}'s review on Google`}
                className="absolute top-2 right-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
              >
                <ExternalLink className="w-5 h-5 text-light-blue" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Left fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-16"
        style={{
          background: "linear-gradient(to right, white, transparent)",
          // replace 'white' with your bg color if different
        }}
      />

      {/* Right fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-16"
        style={{
          background: "linear-gradient(to left, white, transparent)",
          // replace 'white' with your bg color if different
        }}
      />

      {/* Dots Navigation */}
      <div className="flex justify-center gap-3 mt-4">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
              index === selectedIndex ? "bg-sky-500" : "bg-sky-300/50"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
