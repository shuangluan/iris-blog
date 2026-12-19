import type { CSSProperties } from "react";

export function Sticker({
  id,
  style,
  rot,
  delay
}: {
  id: "hand" | "plane" | "laptop" | "lens" | "rocket" | "sprout";
  style: CSSProperties;
  rot: number;
  delay: number;
}) {
  return (
    <div
      className="rev-sticker"
      style={{ ...style, ["--d" as string]: `${delay}ms`, ["--r" as string]: `${rot}deg` }}
      aria-hidden="true"
    >
      <div className="rev-sticker-pop">
        <img src={`/review/${id}.webp`} alt="" draggable={false} />
      </div>
    </div>
  );
}
