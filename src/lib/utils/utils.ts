import {
  documentToReactComponents,
  Options,
} from "@contentful/rich-text-react-renderer";
import { Document } from "@contentful/rich-text-types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a US/Canada phone number into (XXX) XXX-XXXX
 * Handles:
 *  - 10-digit numbers
 *  - 11-digit numbers with leading "1" (country code)
 *  - Ignores non-digit characters
 */

export function formatPhoneNumber(
  input: string | number,
  purpose: "display" | "link" = "display"
): string {
  const digits = String(input).replace(/\D/g, "");

  // Strip leading '1' if present and number is 11 digits
  const cleaned =
    digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;

  if (purpose === "link") {
    // Return plain degits for tel: link
    return `+1${cleaned}`;
  }

  if (cleaned.length !== 10) {
    return input.toString(); // Invalid number length, return as-is
  }

  const areaCode = cleaned.slice(0, 3);
  const centralOffice = cleaned.slice(3, 6);
  const lineNumber = cleaned.slice(6);

  return `(${areaCode}) ${centralOffice}-${lineNumber}`;
}

// Dev only logger
export function devLog(...args: unknown[]) {
  if (process.env.NODE_ENV === "development") {
    console.log(...args);
  }
}

// Checker for contentful types
export function assertHasSysId(
  obj: unknown
): asserts obj is { sys: { id: string } } {
  if (
    !obj ||
    typeof obj !== "object" ||
    !("sys" in obj) ||
    typeof (obj as any).sys.id !== "string"
  ) {
    throw new Error("Expected object with sys.id");
  }
}

// Render Rich Text (and check the input is correct)
export function renderRichText(content: unknown, richTextOptions?: Options) {
  if (content && typeof content === "object" && "nodeType" in content) {
    return documentToReactComponents(content as Document, richTextOptions);
  }
  return null;
}

// Image url normalizer
export function normalizeImageUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  return url.startsWith("//") ? `https:${url}` : url;
}

// Scroll to an id, accounting for the header menu
export function scrollToId(
  id: string,
  offset: number = 80,
  smooth: boolean = true
) {
  const el = document.getElementById(id);
  if (!el) return;

  const y = el.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top: y,
    behavior: smooth ? "smooth" : "auto",
  });
}

// Get discounted price
export function getDiscountedPrice(
  price: number,
  discount: number | undefined
) {
  if (!discount) return null;
  return Math.ceil(price * (1 - discount / 100));
}

// Get real price before discount
export function getRealPrice(price: number, discount: number | undefined) {
  if (!discount) return null;
  return Math.ceil(price * (1 + discount / 100));
}

// Sleep for a given ms
export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Create an embeddable URL from a regular video or a short
export const toEmbedUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2];
        return `https://www.youtube.com/embed/${id}`;
      }
      const v = parsed.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
    }
    // fallback: return the URL as-is
    return url;
  } catch {
    return url; // invalid URL fallback
  }
};

// Turn a page's title to it's slug
export function titleToSlug(title: string) {
  return title
    .toLowerCase() // lowercase
    .trim() // remove leading/trailing spaces
    .replace(/[^a-z0-9 ]/g, "") // remove non-alphanumeric characters except space
    .replace(/\s+/g, "-"); // replace spaces with hyphens
}

export interface SizePriceParsed {
  length: number;
  width: number;
  option?: string;
  price: number;
}

/**
 * Parses a sizePrice string of format: LLxWW<OPTION> - $PRICE
 * Example: "12x8XL - $25000" -> { length: 12, width: 8, option: "XL", price: 25000 }
 */
export function parseSizePrice(sizePrice?: string): SizePriceParsed | null {
  if (!sizePrice) return null;

  // Regex breakdown:
  // (\d{1,2})    => length (1-2 digits)
  // x            => literal 'x'
  // (\d{1,2})    => width (1-2 digits)
  // ([A-Z]{1,3})?=> optional 1-3 uppercase letters for option
  // \s*-\s*      => dash separator with optional spaces
  // \$?(\d{1,10})=> $PRICE, 1-10 digits, optional $
  const regex = /^(\d{1,2})x(\d{1,2})([A-Z]{1,3})?\s*-\s*\$?(\d{1,10})$/;

  const match = sizePrice.match(regex);
  if (!match) return null;

  const [, lengthStr, widthStr, option, priceStr] = match;
  return {
    length: parseInt(lengthStr, 10),
    width: parseInt(widthStr, 10),
    option: option || undefined,
    price: parseInt(priceStr, 10),
  };
}
