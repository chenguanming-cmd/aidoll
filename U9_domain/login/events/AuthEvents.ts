import { eventBus } from '../../../U11_event/EventBus';
import { GlobalEventType } from '../../../U11_event/EventTypes';

export interface LoginRequestedEvent {
    uid: number;
    token: string;
}

export interface LoginSucceededEvent {
    uid: number;
    sessionId: string;
}

export interface LoginFailedEvent {
    errorCode: number;
    reason: string;
}

/**
 * Auth Domain Events
 * Handles internal domain event publishing and subscription
 */
export class AuthEvents {
    // Publish
    static publishLoginRequested(event: LoginRequestedEvent): void {
        eventBus.publish(GlobalEventType.LOGIN_REQUESTED, event);
    }

    static publishLoginSucceeded(event: LoginSucceededEvent): void {
        eventBus.publish(GlobalEventType.LOGIN_SUCCEEDED, event);
    }

    static publishLoginFailed(event: LoginFailedEvent): void {
        eventBus.publish(GlobalEventType.LOGIN_FAILED, event);
    }

    // Subscribe
    static onLoginRequested(handler: (e: LoginRequestedEvent) => void): void {
        eventBus.subscribe(GlobalEventType.LOGIN_REQUESTED, handler);
    }

    static onLoginSucceeded(handler: (e: LoginSucceededEvent) => void): void {
        eventBus.subscribe(GlobalEventType.LOGIN_SUCCEEDED, handler);
    }

    static onLoginFailed(handler: (e: LoginFailedEvent) => void): void {
        eventBus.subscribe(GlobalEventType.LOGIN_FAILED, handler);
    }
}
