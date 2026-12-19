"use client";

import { useEffect } from "react";

/** Scrolls the keyword ring. The ring text is already in the server HTML. */
export function RingSpin() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(document.querySelectorAll<SVGTextPathElement>(".rev-ring-text textPath"));
    if (nodes.length === 0) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const offset = ((now - start) / 1000) * 28;
      for (const node of nodes) {
        const len = Number(node.getAttribute("textLength")) || 1;
        node.setAttribute("startOffset", String(offset % len));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}
