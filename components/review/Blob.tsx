const PATHS = [
  "M43 18c38-20 98-14 126 18s28 92-6 124-96 40-130 8S5 38 43 18z",
  "M150 10c40 40 44 110 0 150S40 200 10 180C70 140 110 80 150 10z",
  "M100 8c30 30 80 90 96 182H6C30 120 70 40 100 8z",
  "M60 6c30-8 40 30 70 52s70 40 56 90-80 60-120 40S-6 120 20 80 30 14 60 6z",
  "M100 4c54 0 96 42 96 96s-42 96-96 96S4 154 4 100 46 4 100 4z"
];

export function Blob({
  shape = 0,
  color,
  className = ""
}: {
  shape?: number;
  color: string;
  className?: string;
}) {
  return (
    <svg
      className={`rev-blob ${className}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d={PATHS[shape % PATHS.length]} fill={color} />
    </svg>
  );
}
