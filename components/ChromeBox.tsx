"use client";

import { usePathname } from "next/navigation";

/**
 * On /2026 the header and footer use the same max width as the spreads.
 * usePathname, not the layout, because the root layout does not re-render
 * on client navigations.
 */
export function ChromeBox({
  className,
  wideClass,
  children
}: {
  className: string;
  wideClass: string;
  children: React.ReactNode;
}) {
  const path = usePathname() || "/";
  const wide = path === "/2026";
  return <div className={wide ? `${className} ${wideClass}` : className}>{children}</div>;
}
