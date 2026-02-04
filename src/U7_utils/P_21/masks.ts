/**
 * masks.ts
 * --- Mask rendering: spotlight / crosshatch / stripes.
 * This module uses the HTML5 Canvas API to replicate the effects from the Python PIL code.
 * - Input: Canvas rendering context (ctx), base image, and effect parameters.
 * - Output: A rendered canvas with the mask effect applied.
 */

import type { Spot, Cross, Stripe } from './motion';

// --- Configuration (can be externalized) ---
const SHADE_RGB = '0, 0, 0'; // Darkening color
const SPOT_ALPHA = 196 / 255;
const CROSS_ALPHA = 180 / 255;
const STRIPE_ALPHA = 180 / 255;
const SPOT_EDGE_HALO_RGB = '255, 255, 255';
const SPOT_EDGE_HALO_ALPHA = 96 / 255;

// --- Helper Functions ---

/**
 * Generates polygon points for a rotated rectangle used in the crosshatch effect.
 */
function createCrossPoly(cx: number, cy: number, strokeW: number, w: number, h: number, angleDeg: number): [number, number][] {
    const diag = Math.hypot(w, h) + 10;
    const halfDiag = diag / 2;
    const halfStroke = strokeW / 2;
    const angleRad = (angleDeg * Math.PI) / 180;

    const basePoints: [number, number][] = [
        [-halfDiag, -halfStroke],
        [halfDiag, -halfStroke],
        [halfDiag, halfStroke],
        [-halfDiag, halfStroke],
    ];

    return basePoints.map(([x, y]) => {
        const xr = x * Math.cos(angleRad) - y * Math.sin(angleRad);
        const yr = x * Math.sin(angleRad) + y * Math.cos(angleRad);
        return [xr + cx, yr + cy];
    });
}


// --- Mask Application Functions ---

/**
 * Applies a spotlight mask to a canvas.
 * @param ctx The 2D rendering context of the canvas.
 * @param baseImg An HTMLImageElement or another canvas to use as the base.
 * @param spots Array of Spot objects.
 * @param maskedBlurRadius Optional blur radius for the base image behind the mask.
 */
export function applySpotlightMask(
    ctx: CanvasRenderingContext2D,
    baseImg: HTMLImageElement | HTMLCanvasElement,
    spots: Spot[],
    maskedBlurRadius = 0
): void {
    const { width: w, height: h } = ctx.canvas;
    ctx.clearRect(0, 0, w, h);

    // 1. Draw base image (with optional blur)
    ctx.save();
    if (maskedBlurRadius > 0) {
        ctx.filter = `blur(${maskedBlurRadius}px)`;
    }
    ctx.drawImage(baseImg, 0, 0, w, h);
    ctx.filter = 'none';
    ctx.restore();

    // 2. Draw the dark overlay
    ctx.fillStyle = `rgba(${SHADE_RGB}, ${SPOT_ALPHA})`;
    ctx.fillRect(0, 0, w, h);

    // 3. Punch "holes" in the overlay for each spot
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    for (const s of spots) {
        const grad = ctx.createRadialGradient(s.cx, s.cy, s.r - s.feather_px, s.cx, s.cy, s.r);
        grad.addColorStop(0, 'rgba(0,0,0,1)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.cx, s.cy, s.r, 0, 2 * Math.PI);
        ctx.fill();
    }
    ctx.restore();
    
    // 4. (Optional) Draw halos
    // This part is complex with canvas and better handled with CSS filters or multiple layers if needed.
    // For simplicity, this direct translation focuses on the primary mask effect.
}

/**
 * Applies a crosshatch mask to a canvas.
 */
export function applyCrosshatchMask(
    ctx: CanvasRenderingContext2D,
    baseImg: HTMLImageElement | HTMLCanvasElement,
    crosses: Cross[],
    activeIndices: number[],
    maskedBlurRadius = 0
): void {
    const { width: w, height: h } = ctx.canvas;
    ctx.clearRect(0, 0, w, h);

    // 1. Draw base image
    ctx.save();
    if (maskedBlurRadius > 0) {
      ctx.filter = `blur(${maskedBlurRadius}px)`;
    }
    ctx.drawImage(baseImg, 0, 0, w, h);
    ctx.filter = 'none';
    ctx.restore();

    // 2. Draw dark overlay
    ctx.fillStyle = `rgba(${SHADE_RGB}, ${CROSS_ALPHA})`;
    ctx.fillRect(0, 0, w, h);
    
    // 3. Punch "holes"
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'black'; // Color doesn't matter for destination-out

    for (const i of activeIndices) {
        if (i < 0 || i >= crosses.length) continue;
        const c = crosses[i];
        
        const polys = c.angles.map(angle => createCrossPoly(c.cx, c.cy, c.width, w, h, angle));
        
        // Apply feathering via canvas filter
        if (c.feather_px > 0) {
            ctx.filter = `blur(${c.feather_px}px)`;
        }

        for (const poly of polys) {
            ctx.beginPath();
            ctx.moveTo(poly[0][0], poly[0][1]);
            for (let j = 1; j < poly.length; j++) {
                ctx.lineTo(poly[j][0], poly[j][1]);
            }
            ctx.closePath();
            ctx.fill();
        }
        ctx.filter = 'none'; // Reset filter for next item
    }
    ctx.restore();
}

