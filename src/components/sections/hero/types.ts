export type HeroProps = {
  title: string | React.ReactNode;
  subtitle?: string | React.ReactNode;
  variant?: "full" | "third" | "title";
  theme?: "light" | "dark";
  align?: "center" | "left" | "right";
  primaryCTA?: {
    label: string;
    href: string;
  };
  secondaryCTA?: {
    label: string;
    href: string;
  };
  backgroundClassName?: string;
  backgroundImageUrl?: string;
  textCard?: boolean;
  blendOverlay?: boolean;
};
