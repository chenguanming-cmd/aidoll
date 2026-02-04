// U9_domain/D2/D2_4_ApplyVFXLayer/D2_4_core.ts

import { BaseFrameStream, FinalFrameStream, VFXConfig } from '../../D2_common_types';;

/**
 * This function conceptually applies the top-level VFX.
 * In a real implementation, it wouldn't modify the base stream but rather
 * create a new configuration or rendering pass that includes the VFX.
 * The Gaussian blur on P03 is defined in the timeline, so this function
 * would be responsible for adding global effects like film grain.
 */
export function applyVFXLayer(baseStream: BaseFrameStream): FinalFrameStream {
    console.log("Applying VFX layer...");

    const vfxToApply: VFXConfig[] = [];

    // Find all VFX specified in the timeline and add them to the list
    baseStream.timeline.forEach(event => {
        if (event.type === 'Enter' && event.vfx) {
            vfxToApply.push(event.vfx);
        }
    });
    
    // Example of adding a global effect
    // vfxToApply.push({ type: 'FilmGrain', intensity: 0.1 });

    const finalStream: FinalFrameStream = {
        ...baseStream,
        streamId: `final-stream-${Date.now()}`,
        vfxApplied: vfxToApply,
    };
    
    console.log(`VFX layer applied. Total VFX in stream: ${finalStream.vfxApplied.length}`);

    return finalStream;
}