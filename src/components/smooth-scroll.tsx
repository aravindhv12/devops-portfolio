"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";

/**
 * SmoothScroll component using Lenis for high-performance inertial scrolling.
 * This provides that 'premium' feel characteristic of modern award-winning sites.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.5,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
