"use client";

import { useEffect, useRef } from "react";

const X1 = 0.2;
const Y1 = 0.7;
const X2 = 0.2;
const Y2 = 1;

/** cubic-bezier(0.2, 0.7, 0.2, 1). */
function ease(t: number) {
  let u = t;
  for (let i = 0; i < 6; i++) {
    const x = 3 * (1 - u) * (1 - u) * u * X1 + 3 * (1 - u) * u * u * X2 + u * u * u;
    const dx =
      3 * (1 - u) * (1 - u) * X1 + 6 * (1 - u) * u * (X2 - X1) + 3 * u * u * (1 - X2);
    if (Math.abs(dx) < 1e-6) break;
    u = Math.min(1, Math.max(0, u - (x - t) / dx));
  }
  return 3 * (1 - u) * (1 - u) * u * Y1 + 3 * (1 - u) * u * u * Y2 + u * u * u;
}

/**
 * Final `value` is the text in the server HTML. The count-up runs only after
 * the element scrolls into view, and never when the reader prefers less motion.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = String(value);
      return;
    }

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const duration = 600;
        let start: number | null = null;
        const tick = (now: number) => {
          if (start == null) start = now;
          const progress = Math.min(1, (now - start) / duration);
          el.textContent = String(Math.round(value * ease(progress)));
          if (progress < 1) raf = requestAnimationFrame(tick);
          else el.textContent = String(value);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
