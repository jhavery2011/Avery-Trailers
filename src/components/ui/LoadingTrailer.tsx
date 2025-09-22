import { Caravan } from "lucide-react";

export default function LoadingTrailer() {
  return (
    <div className="flex flex-col-reverse gap-4 items-center justify-center h-72 relative mb-18">
      <h3 className="font-bold text-3xl text-gray-500">Loading...</h3>
      <span
        className="animate-wiggle text-main-blue"
        style={{ display: "inline-flex" }}
      >
        <Caravan size={128} />
      </span>
    </div>
  );
}
