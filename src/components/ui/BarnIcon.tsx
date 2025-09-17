type Props = {
  size?: number; // width & height in pixels
  className?: string; // optional Tailwind or custom classes
  rotate?: number; // rotation in degrees (default: 90)
  color?: string; // optional color override
};

export default function BarnIcon({
  size = 200,
  className = "",
  rotate = 90,
  color = "currentColor",
}: Props) {
  return (
    <svg
      viewBox="12 8 26 32"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* Roof */}
      <polyline
        points="24,10 32,16 36,24 32,32 24,38"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />

      {/* Left Wall */}
      <line x1="14" y1="13" x2="28" y2="13" stroke={color} strokeWidth="2" />

      {/* Right Wall */}
      <line x1="14" y1="35" x2="28" y2="35" stroke={color} strokeWidth="2" />

      {/* Floor */}
      <line x1="15" y1="13" x2="15" y2="35" stroke={color} strokeWidth="2" />

      {/* Door */}
      <path
        d={`
          M27,19.5 L27,28.5 L15,28.5 L15,19.5 Z
          M27,28.5 L15,19.5
          M27,19.5 L15,28.5
        `}
        stroke={color}
        strokeWidth="1.7"
        fill="none"
      />
    </svg>
  );
}
