export default function DiagonalDivider() {
  return (
    <div className="relative h-20 sm:h-28 bg-navy-dark -mb-1">
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="0,80 1440,0 1440,80"
          fill="#1B2B5B"
        />
        <line
          x1="0"
          y1="80"
          x2="1440"
          y2="0"
          stroke="#F5A623"
          strokeWidth="2"
          strokeOpacity="0.5"
        />
      </svg>
    </div>
  );
}
