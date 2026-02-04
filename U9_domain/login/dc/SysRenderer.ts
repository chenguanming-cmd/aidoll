import { SysEvents } from '../events/SysEvents';

/**
 * System UI Callbacks
 */
export interface SysUICallbacks {
    onSplashReady?: () => void;
    onRemoveLoading?: () => void;
    onPlayBackgroundVideo?: () => void;
}

/**
 * System Renderer (JS Render DC)
 * Handles system-level UI transitions
 */
export class SysRenderer {
    private static callbacks: SysUICallbacks = {};
    private static isListening: boolean = false;

    /**
     * Initialize System Renderer
     */
    static init(callbacks: SysUICallbacks): void {
        SysRenderer.callbacks = callbacks;

        if (!SysRenderer.isListening) {
            // Listen for App Ready event
            SysEvents.onAppReady(() => {
                SysRenderer.handleAppReady();
            });

            SysRenderer.isListening = true;
            console.log('[SysRenderer] Subscribed to system events');
        }
    }

    /**
     * Handle App Ready (None -> S_Init transition complete)
     */
    private static handleAppReady(): void {
        console.log('[SysRenderer] Rendering Splash Screen...');

        if (SysRenderer.callbacks.onRemoveLoading) {
            SysRenderer.callbacks.onRemoveLoading();
        }

        if (SysRenderer.callbacks.onPlayBackgroundVideo) {
            SysRenderer.callbacks.onPlayBackgroundVideo();
        }

        if (SysRenderer.callbacks.onSplashReady) {
            SysRenderer.callbacks.onSplashReady();
        }
    }
}
