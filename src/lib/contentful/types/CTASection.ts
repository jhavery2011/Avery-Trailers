export interface CtaSection {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  ctaButtons: CtaButton[];
}

export interface CtaButton {
  id: string;
  ctaText: string;
  ctaHref: string;
}
