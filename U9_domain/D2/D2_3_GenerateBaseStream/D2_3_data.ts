// U9_domain/D2/D2_3_GenerateBaseStream/D2_3_data.ts

import { ImageResource } from "../../D2_common_types";

/**
 * Represents the state of a single layer at a specific point in time (a single frame).
 */
export interface LayerState {
    image: ImageResource;
    opacity: number; // 0-1
    transform: { // CSS-like transform properties
        translateX: number; // in pixels
        translateY: number; // in pixels
        scale: number;
        rotate: number; // in degrees
    };
    // Other properties like masks, filters (excluding top-level VFX) could go here.
}

/**
 * Represents the complete data for a single rendered frame before top-level VFX.
 */
export interface FrameData {
    timestamp: number;
    layers: {
        P01?: LayerState;
        P02?: LayerState;
        P03?: LayerState;
    };
}