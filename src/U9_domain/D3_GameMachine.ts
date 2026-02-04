/**
 * U9_domain/D3_GameMachine.ts
 * The core state machine and event dispatcher for the ClickReveal game.
 * Manages state and routes events to the correct handlers.
 * 【MODIFIED】Added the reset() method.
 */
import type { GameState } from './D3_game_types';
import type { IEventHandler } from './D3_IEventHandler';

export class GameMachine {
  private initialState: GameState; // Store the initial state
  private state: GameState;
  private handlers: Map<string, IEventHandler> = new Map();

  constructor(initialState: GameState) {
    // Deep copy to prevent mutation of the original initialState object
    this.initialState = JSON.parse(JSON.stringify(initialState));
    this.state = JSON.parse(JSON.stringify(initialState));
  }

  /**
   * Registers an event handler for a specific event type.
   */
  public register<P, R>(eventType: string, handler: IEventHandler<P, R>): void {
    this.handlers.set(eventType, handler as IEventHandler);
  }

  /**
   * Gets the current, read-only state of the game.
   */
  public getState(): Readonly<GameState> {
    return this.state;
  }

  /**
   * Dispatches an event to its registered handler, updating the game state.
   */
  public dispatch<T_Payload>(eventType: string, payload?: T_Payload): void {
    const handler = this.handlers.get(eventType);
    if (!handler) {
      console.warn(`[GameMachine] No handler for event: ${eventType}`);
      return;
    }

    try {
      const newState = handler.handle(this.state, payload);
      if (typeof newState === 'object' && newState !== null && 'phase' in newState) {
        this.state = newState as GameState;
      }
      console.log(`[GameMachine] Event '${eventType}' dispatched. New phase: ${this.state.phase}`);
    } catch (error) {
      console.error(`[GameMachine] Error handling ${eventType}:`, error);
    }
  }

  /**
   * 【NEW】Resets the state machine to its initial state.
   */
  public reset(): void {
    this.state = JSON.parse(JSON.stringify(this.initialState));
    console.log("[GameMachine] State has been reset to initial state.");
  }
}