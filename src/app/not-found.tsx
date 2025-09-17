import BarnIcon from "@/components/ui/BarnIcon";
import LinkButton from "@/components/ui/Button/LinkButton";

export default function NotFoundPage() {
  return (
    <>
      <div className="flex flex-col flex-1 px-4 h-full text-center bg-white/20 pt-48 md:pt-74 pb-24">
        <div className="flex flex-col flex-1 md:flex-row items-center md:items-start justify-center gap-6 md:gap-12">
          {/* Barn icon */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-end w-full md:w-auto">
            <BarnIcon
              rotate={90}
              className="text-gray-200 w-28 h-28 md:w-38 md:h-38"
            />
          </div>

          {/* Vertical divider (desktop only) */}
          <div className="hidden md:block w-px bg-gray-300 h-40" />

          {/* Text + button */}
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-5xl md:text-8xl font-bold text-gray-800 mb-2">
              404
            </h1>
            <h2 className="text-xl md:text-3xl font-semibold text-gray-700 mb-6">
              Page not found.
            </h2>

            <LinkButton
              href="/"
              variant="primary"
              theme="light"
              className="w-fit"
            >
              Go Home
            </LinkButton>
          </div>
        </div>
      </div>
    </>
  );
}
