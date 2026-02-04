/**
 * motion.ts
 * --- Shape movement logic (bounce, drift) for spotlights, crosshatches, and stripes.
 * - Input: Shape data arrays, container dimensions.
 * - Output: Mutated shape data arrays with updated positions.
 */

// --- Type Definitions for Shapes ---

export interface Spot {
  cx: number;
  cy: number;
  r: number;
  dx: number;
  dy: number;
  feather_px: number;
}

export interface Cross {
  cx: number;
  cy: number;
  width: number;
  dx: number;
  dy: number;
  feather_px: number;
  angles: [number, number];
}

export interface Stripe {
  center: number;
  thickness: number;
  ori: 'vertical' | 'horizontal';
  dx: number;
  dy: number;
  feather_px: number;
}

// --- Configuration (can be externalized to a config.ts file) ---
const SHAPE_MARGIN = 14; // Default margin

// --- Utility Functions ---

/**
 * Generates a random velocity vector.
 * @param speedRange A tuple [min, max] for the speed.
 * @returns A velocity object { dx, dy }.
 */
export function randVelocity(speedRange: [number, number]): { dx: number; dy: number } {
  const speed = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
  const angle = Math.random() * 2 * Math.PI;
  return {
    dx: speed * Math.cos(angle),
    dy: speed * Math.sin(angle),
  };
}

// --- Movement Logic ---

/**
 * Moves spotlights within boundaries with a bounce effect.
 * @param spots Array of Spot objects.
 * @param w Width of the container.
 * @param h Height of the container.
 * @param margin_base Base margin for collision detection.
 */
export function moveSpots(spots: Spot[], w: number, h: number, margin_base: number = SHAPE_MARGIN): void {
  for (const s of spots) {
    s.cx += s.dx ?? 0.0;
    s.cy += s.dy ?? 0.0;
    const margin = s.r + margin_base;

    if (s.cx < margin) {
      s.cx = margin;
      s.dx = Math.abs(s.dx);
    } else if (s.cx > w - margin) {
      s.cx = w - margin;
      s.dx = -Math.abs(s.dx);
    }

    if (s.cy < margin) {
      s.cy = margin;
      s.dy = Math.abs(s.dy);
    } else if (s.cy > h - margin) {
      s.cy = h - margin;
      s.dy = -Math.abs(s.dy);
    }
  }
}

/**
 * Moves crosshatch centers with a smooth drift and bounce.
 * @param crosses Array of Cross objects.
 * @param activeIndices Indices of the crosses to move.
 * @param w Width of the container.
 * @param h Height of the container.
 */
export function moveCrosses(crosses: Cross[], activeIndices: number[], w: number, h: number): void {
  for (const i of activeIndices) {
    if (i < 0 || i >= crosses.length) continue;
    const c = crosses[i];
    c.cx += c.dx ?? 0.0;
    c.cy += c.dy ?? 0.0;

    if (c.cx < 0) {
      c.cx = 0;
      c.dx = Math.abs(c.dx);
    } else if (c.cx > w) {
      c.cx = w;
      c.dx = -Math.abs(c.dx);
    }

    if (c.cy < 0) {
      c.cy = 0;
      c.dy = Math.abs(c.dy);
    } else if (c.cy > h) {
      c.cy = h;
      c.dy = -Math.abs(c.dy);
    }
  }
}

/**
 * Moves stripes along their primary axis with a bounce effect.
 * @param stripes Array of Stripe objects.
 * @param activeIndices Indices of the stripes to move.
 * @param w Width of the container.
 * @param h Height of the container.
 */
export function moveStripes(stripes: Stripe[], activeIndices: number[], w: number, h: number): void {
  for (const i of activeIndices) {
    if (i < 0 || i >= stripes.length) continue;
    const s = stripes[i];
    const halfThickness = s.thickness / 2;

    if (s.ori === 'vertical') {
      s.center += s.dx ?? 0.0;
      if (s.center < halfThickness) {
        s.center = halfThickness;
        s.dx = Math.abs(s.dx);
      } else if (s.center > w - halfThickness) {
        s.center = w - halfThickness;
        s.dx = -Math.abs(s.dx);
      }
    } else { // horizontal
      s.center += s.dy ?? 0.0;
      if (s.center < halfThickness) {
        s.center = halfThickness;
        s.dy = Math.abs(s.dy);
      } else if (s.center > h - halfThickness) {
        s.center = h - halfThickness;
        s.dy = -Math.abs(s.dy);
      }
    }
  }
}