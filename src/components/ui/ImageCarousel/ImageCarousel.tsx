"use client";

import { cn, toEmbedUrl } from "@/lib/utils/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import VideoModal from "./VideoModal";
import VideoModalOpenButton from "./VideoModalOpenButton";

type CarouselProps = {
  images?: string[];
  videos?: string[] | [];
  alt?: string;
};

export default function ImageCarousel({
  images = [],
  videos = [],
  alt = "Carousel image",
}: CarouselProps) {
  // Modes
  const imageMode = Array.isArray(images) && images.length > 0;
  const videoMode = !imageMode && Array.isArray(videos) && videos.length > 0;

  type Slide =
    | { type: "image"; src: string }
    | { type: "video"; src: string; embed: string | null };

  const slides: Slide[] = imageMode
    ? images.map((src) => ({ type: "image", src }))
    : videoMode
    ? videos.map((src) => ({ type: "video", src, embed: toEmbedUrl(src) }))
    : [];

  const length = slides.length;
  const [current, setCurrent] = useState(0);

  // Video modal state (only when images exist + videos exist)
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  if (length === 0) return null;
  const hasMultiple = length > 1;

  const next = () => setCurrent((prev) => (prev + 1) % length);
  const prev = () => setCurrent((prev) => (prev - 1 + length) % length);

  return (
    <div className="relative w-full overflow-hidden rounded-md">
      {/* Slide wrapper */}
      <div
        className={cn(
          "relative flex transition-transform duration-500 ease-in-out",
          videoMode ? "aspect-[16/9]" : "aspect-[4/3]"
        )}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div key={idx} className="relative min-w-full">
            {slide.type === "image" ? (
              <div className="relative w-full h-full">
                <Image
                  src={slide.src}
                  alt={alt}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="relative w-full h-full bg-black flex items-center justify-center">
                {slide.embed && current === idx && (
                  <iframe
                    src={slide.embed}
                    title={`video-${idx}`}
                    className="absolute top-0 left-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Carousel Arrows */}
      {hasMultiple && (
        <>
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 
                       bg-white/80 rounded-full 
                       p-1.5 sm:p-2.5 
                       hover:bg-white shadow-md cursor-pointer group 
                       transition-transform active:scale-90"
          >
            <ChevronLeft className="text-main-blue/60 -translate-x-0.25 group-hover:text-main-blue w-4 h-4 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 
                       bg-white/80 rounded-full 
                       p-1.5 sm:p-2.5 
                       hover:bg-white shadow-md cursor-pointer group 
                       transition-transform active:scale-90"
          >
            <ChevronRight className="text-main-blue/60 translate-x-0.25 group-hover:text-main-blue w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        </>
      )}

      {/* Dots */}
      {hasMultiple && (
        <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 bg-white/75 p-1.5 sm:p-2 rounded-full">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setCurrent(idx)}
              className={cn(
                "rounded-full transition-colors",
                "h-1.5 w-1.5 sm:h-2 sm:w-2",
                current === idx
                  ? "bg-main-blue/80"
                  : "bg-main-blue/40 cursor-pointer hover:bg-main-blue"
              )}
            />
          ))}
        </div>
      )}

      {/* Video modal button */}
      {imageMode && videos.length > 0 && (
        <div className="absolute bottom-4 right-4 flex gap-2">
          <VideoModalOpenButton
            onClick={() => setIsVideoOpen(true)}
            urls={videos}
          />
        </div>
      )}

      {/* Video Modal */}
      {imageMode && videos.length > 0 && (
        <VideoModal
          urls={videos}
          initialIndex={0}
          isOpen={isVideoOpen}
          onClose={() => setIsVideoOpen(false)}
        />
      )}
    </div>
  );
}
