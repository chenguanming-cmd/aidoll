import { eventBus } from '../../../U11_event/EventBus';
import { GlobalEventType } from '../../../U11_event/EventTypes';

export interface AppBootstrappedEvent {
    dpi: number;
    timestamp: number;
}

export interface AppReadyEvent {
    timestamp: number;
}

/**
 * System Domain Events
 */
export class SysEvents {
    static publishAppBootstrapped(event: AppBootstrappedEvent): void {
        eventBus.publish(GlobalEventType.APP_INIT, event);
    }

    static publishAppReady(event: AppReadyEvent): void {
        eventBus.publish(GlobalEventType.APP_READY, event);
    }

    static onAppReady(handler: (e: AppReadyEvent) => void): void {
        eventBus.subscribe(GlobalEventType.APP_READY, handler);
    }
}
