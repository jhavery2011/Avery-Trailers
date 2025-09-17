"use client";

import { ArrowRightIcon, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface AnnouncementBannerProps {
  message: string;
  linkUrl?: string;
  linkText?: string;
  hideDurationMs?: number;
}

const STORAGE_KEY = "announcementBannerDismissedAt";

export default function AnnouncementBanner({
  message,
  linkUrl,
  linkText,
  hideDurationMs = 1000 * 60 * 60 * 24, // Default to 24 hours
}: AnnouncementBannerProps) {
  const [visible, setVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Helper to check if banner was dismissed recently
    const wasDismissedRecently = () => {
      if (typeof window === "undefined") return false;
      const dismissedAt = localStorage.getItem(STORAGE_KEY);
      if (!dismissedAt) return false;

      const dismissedTime = parseInt(dismissedAt, 10);
      return Date.now() - dismissedTime < hideDurationMs;
    };

    if (!wasDismissedRecently()) {
      setVisible(true);
    }
  }, [hideDurationMs]);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, Date.now().toString());
    setIsClosing(true);
  };

  const handleAnimationEnd = () => {
    if (isClosing) setVisible(false);
  };

  const isInternalLink = (url?: string): boolean => {
    return typeof url === "string" && url.startsWith("/");
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 w-full z-[9999] bg-accent-light-yellow text-black p-3 text-sm md:text-base transition-transform duration-300 ${
        isClosing ? "translate-y-full" : "translate-y-0"
      }`}
      onTransitionEnd={handleAnimationEnd}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2 text-center flex-1">
          <span>{message}</span>

          {linkUrl && linkText && isInternalLink(linkUrl) && (
            <Link
              href={linkUrl!}
              onClick={dismiss}
              className="font-semibold hover:text-yellow-800 inline-flex items-center gap-1"
            >
              <span className="underline decoration-main-blue decoration-2 underline-offset-2">
                {linkText}
              </span>
              <span aria-hidden="true">
                <ArrowRightIcon className="w-4.5 h-4.5" />
              </span>
            </Link>
          )}
        </div>

        <button
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="shrink-0 text-black hover:text-gray-700 cursor-pointer"
        >
          <X size={24} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
