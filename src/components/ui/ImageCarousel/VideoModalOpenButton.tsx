import { FC } from "react";

interface VideoModalOpenButtonPropts {
  onClick: () => void;
  label?: string;
  urls: string[];
}

const VideoModalOpenButton: FC<VideoModalOpenButtonPropts> = ({
  onClick,
  urls,
}) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 bg-red-500 text-white px-2 py-1 rounded-xl hover:bg-red-400 text-sm sm:text-md cursor-pointer font-heading font-bold"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-youtube-icon lucide-youtube sm:h-8 sm:w-8 h-5 w-5"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
      {`Video${urls?.length > 1 ? "s" : ""}`}
    </button>
  );
};

export default VideoModalOpenButton;
