import type { SVGProps } from "react";

import { cn } from "@/lib/cn";

import { LOGO_GH_PATH, LOGO_M_PATH, LOGO_VIEWBOX } from "./logo-paths";

type LogoProps = SVGProps<SVGSVGElement> & {
  /** Accessible name. Leave empty when a visible name sits next to the logo. */
  title?: string;
};

/**
 * The MGh monogram. Colours come from the theme tokens, so it switches with
 * light and dark mode: the M uses `primary`, the G and H use `foreground`.
 * Size it with a height class, e.g. `h-8 w-auto`.
 */
export function Logo({ title, className, ...props }: LogoProps) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn("h-8 w-auto", className)}
      {...props}
    >
      <path d={LOGO_GH_PATH} className="fill-foreground" />
      <path d={LOGO_M_PATH} className="fill-primary" />
    </svg>
  );
}
