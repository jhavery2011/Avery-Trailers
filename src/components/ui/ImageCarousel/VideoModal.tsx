import { cn, toEmbedUrl } from "@/lib/utils/utils";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { FC, useEffect, useState } from "react";

interface VideoModalProps {
  urls: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

const VideoModal: FC<VideoModalProps> = ({
  urls,
  initialIndex = 0,
  isOpen,
  onClose,
}) => {
  const [current, setCurrent] = useState(initialIndex);

  // Lock scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflowY = "scroll";

      return () => {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.overflowY = "";

        const html = document.documentElement;
        const prevScrollBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        window.scrollTo({ top: scrollY, left: 0, behavior: "auto" });
        html.style.scrollBehavior = prevScrollBehavior;
      };
    }
  }, [isOpen]);

  // Close on Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  useEffect(() => {
    setCurrent(initialIndex); // reset when modal opens
  }, [initialIndex, isOpen]);

  if (!isOpen) return null;

  const nextVideo = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevents overlay click
    setCurrent((prev) => (prev + 1) % urls.length);
  };

  const prevVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((prev) => (prev - 1 + urls.length) % urls.length);
  };

  const embedUrl = toEmbedUrl(urls[current]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/98 z-50"
      onClick={onClose}
    >
      <button
        className="absolute top-2 right-2 text-accent-light-yellow hover:text-accent-heavy-yellow p-2 z-50 cursor-pointer"
        onClick={onClose}
      >
        <X className="w-8 h-8" />
      </button>
      <div className="bg-white rounded-lg overflow-hidden max-w-3xl w-full relative">
        {/* Video iframe */}
        <div className="relative pt-[56.25%]">
          {" "}
          {/* 16:9 aspect ratio */}
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={embedUrl}
            title={`Video ${current + 1}`}
            allowFullScreen
          ></iframe>
        </div>

        {/* Dots for multiple videos */}
        {urls.length > 1 && (
          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 bg-white/75 p-1.5 sm:p-2 rounded-full">
            {urls.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(idx);
                }}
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

        {/* Prev/Next buttons for multiple videos */}
        {urls.length > 1 && (
          <>
            <button
              onClick={prevVideo}
              className="absolute left-2 top-1/2 -translate-y-1/2 
                       bg-white/80 rounded-full 
                       p-1.5 sm:p-2.5 
                       hover:bg-white shadow-md cursor-pointer group 
                       transition-transform active:scale-90"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 -translate-x-0.25 text-main-blue/60 hover:text-main-blue" />
            </button>
            <button
              onClick={nextVideo}
              className="absolute right-2 top-1/2 -translate-y-1/2 
                       bg-white/80 rounded-full 
                       p-1.5 sm:p-2.5 
                       hover:bg-white shadow-md cursor-pointer group 
                       transition-transform active:scale-90"
            >
              <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 translate-x-0.25 text-main-blue/60 hover:text-main-blue" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default VideoModal;
