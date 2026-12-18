/**
 * One string, passed in. The cover keyword and the closing retrospective
 * are the only call sites — edit those two constants.
 */
export function YearSlot({ text, className = "yir-slot" }: { text: string; className?: string }) {
  return <p className={className}>{text}</p>;
}
