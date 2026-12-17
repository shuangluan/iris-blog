/**
 * One string, passed in. The cover keyword and the closing retrospective
 * are the only call sites — edit those two constants.
 */
export function YearSlot({ text }: { text: string }) {
  return <p className="yir-slot">{text}</p>;
}
