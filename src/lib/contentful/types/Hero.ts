import { ReactNode } from "react";
import { CtaButton } from "./CTASection";
import { Document } from "@contentful/rich-text-types";

export interface Hero {
  title: string | ReactNode | Document;
  subtitle: string;
  background: string;
  ctaButtons: CtaButton[];
}
