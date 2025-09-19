export const baseButtonStyles =
  "group relative text-md md:text-lg lg:text-xl font-heading font-bold gap-2 px-4 py-2 md:px-6 md:py-3 px-4 py-1 rounded-md transition-all duration-200 flex items-center justify-between select-none cursor-pointer hover:ring-3 hover:scale-[1.02] active:scale-[0.98] ring-2 whitespace-nowrap";

export const interactiveButtonStyles =
  "cursor-pointer hover:scale-[1.02] hover:ring-2 active:scale-[0.98]";

export const buttonVariants: Record<string, string> = {
  "primary-dark":
    "bg-light-blue text-dark-blue ring-main-blue hover:bg-light-blue hover:ring-light-blue shadow-xl hover:shadow-2xl",
  "primary-light":
    "bg-main-blue text-accent-light-yellow hover:text-accent-heavy-yellow ring-dark-blue hover:bg-main-blue/90 hover:ring-dark-blue/90 shadow-xl ",

  "secondary-dark":
    "ring-light-gray/20 text-white hover:ring-white/80 bg-dark-gray/80",

  "secondary-light":
    "ring-black/20 text-black hover:ring-black/80 hover:text-dark-gray",

  "accent-dark":
    "bg-yellow-700/60 backdrop-blur-lg text-accent-heavy-yellow  ring-accent-heavy-yellow shadow-xl hover:shadow-2xl hover:text-accent-light-yellow hover:bg-yellow-600/80  hover:ring-offset-transparent hover:ring-accent-light-yellow",
  "accent-light":
    "bg-yellow-700/60 backdrop-blur-lg text-accent-heavy-yellow  ring-accent-heavy-yellow shadow-xl hover:shadow-2xl hover:text-accent-light-yellow hover:bg-yellow-600/80  hover:ring-offset-transparent hover:ring-accent-light-yellow",
};

export const disabledButtonStyles =
  "disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none disabled:hover:scale-100 disabled:hover:shadow-none disabled:active:scale-100 disabled:active:shadow-none disabled:focus:ring-0 ";
