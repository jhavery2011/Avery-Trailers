import { cn } from "@/lib/utils/utils";
import Image from "next/image";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  backgroundImageUrl?: string;
};

export default function Card({
  children,
  className,
  backgroundImageUrl,
}: CardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col bg-white rounded-md shadow-md hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 p-4 overflow-hidden",
        className
      )}
    >
      {/* Faint background image layer */}
      {backgroundImageUrl && (
        <div className="absolute inset-0 opacity-5 grayscale pointer-events-none">
          <Image
            src={backgroundImageUrl}
            alt=""
            fill
            className="object-cover"
          />
        </div>
      )}

      <div className="relative z-10 flex-grow flex flex-col">{children}</div>
    </div>
  );
}
