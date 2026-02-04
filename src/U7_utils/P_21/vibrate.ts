/**
 * vibrate.ts
 * --- A Vue 3 composable for creating a "vibration" or "shake" effect on a DOM element.
 * Replicates the window-shaking effect by using CSS transforms.
 */
import { ref, computed, onUnmounted, type StyleValue } from 'vue';

// --- Configuration ---
const VIB_ENABLE = true;
// Pulse
const VIB_PULSE_AMPLITUDE_PX = 10;
const VIB_PULSE_DURATION_MS = 120;
// Continuous High-Frequency
const VIB_REVEAL_AMPLITUDE_PX_X = 8;
const VIB_REVEAL_AMPLITUDE_PX_Y = 35;
// Stop
const VIB_STOP_FADE_MS = 220;

export function useVibration() {
    const isRunning = ref(false);
    const animationFrameId = ref<number | null>(null);
    const pulseTimeoutId = ref<any>(null);

    const offsetX = ref(0);
    const offsetY = ref(0);
    
    const targetStyle = computed<StyleValue>(() => ({
        transform: `translate(${offsetX.value}px, ${offsetY.value}px)`,
    }));

    // --- Continuous Vibration State ---
    let phase = 0.0;
    let gain = 1.0;
    let fadeSteps = 0;
    let fadeDecrement = 0.0;

    const _loopContinuous = () => {
        if (!isRunning.value) return;

        phase += 0.35;
        offsetX.value = Math.round(gain * VIB_REVEAL_AMPLITUDE_PX_X * Math.sin(phase));
        offsetY.value = Math.round(gain * VIB_REVEAL_AMPLITUDE_PX_Y * Math.sin(phase * 1.7 + Math.PI / 3));

        if (fadeSteps > 0) {
            gain = Math.max(0.0, gain - fadeDecrement);
            fadeSteps -= 1;
            if (fadeSteps <= 0 || gain <= 0.0) {
                stop();
                return;
            }
        }
        
        animationFrameId.value = requestAnimationFrame(_loopContinuous);
    };

    // --- Public API ---
    
    const stop = () => {
        if (animationFrameId.value) cancelAnimationFrame(animationFrameId.value);
        if (pulseTimeoutId.value) clearTimeout(pulseTimeoutId.value);
        
        isRunning.value = false;
        animationFrameId.value = null;
        pulseTimeoutId.value = null;
        
        // Reset state
        offsetX.value = 0;
        offsetY.value = 0;
        phase = 0.0;
        gain = 1.0;
        fadeSteps = 0;
    };

    const startHighFrequency = () => {
        if (!VIB_ENABLE) return;
        stop();
        isRunning.value = true;
        gain = 1.0;
        _loopContinuous();
    };

    const stopSmooth = (durationMs: number = VIB_STOP_FADE_MS) => {
        if (!isRunning.value) return;
        const interval = 16; // Approx. 60fps
        fadeSteps = Math.max(1, durationMs / interval);
        fadeDecrement = 1.0 / fadeSteps;
    };

    const pulseOnceSmall = () => {
        if (!VIB_ENABLE) return;
        stop(); // A pulse is a one-off effect

        const startTime = performance.now();
        
        const pulseLoop = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            if (elapsed >= VIB_PULSE_DURATION_MS) {
                offsetX.value = 0;
                offsetY.value = 0;
                return;
            }

            const t = elapsed / VIB_PULSE_DURATION_MS;
            const falloff = 0.5 * (1 + Math.cos(Math.PI * t)); // Cosine window
            const amp = VIB_PULSE_AMPLITUDE_PX * falloff;
            const theta = (2 * Math.PI * elapsed / (VIB_PULSE_DURATION_MS / 3)) + (Math.random() - 0.5) * 1.2;

            offsetX.value = Math.round(amp * Math.cos(theta));
            offsetY.value = Math.round(amp * Math.sin(theta));
            
            animationFrameId.value = requestAnimationFrame(pulseLoop);
        }
        animationFrameId.value = requestAnimationFrame(pulseLoop);
    };

    onUnmounted(stop);

    return {
        targetStyle,
        pulseOnceSmall,
        startHighFrequency,
        stopSmooth,
        stop,
    };
}