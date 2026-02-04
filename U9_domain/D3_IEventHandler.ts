// U9_domain/D3_IEventHandler.ts
import type { GameState } from './D3_game_types';

/**
 * Defines the common interface that all D3 Domain event handlers (core.ts files) must implement.
 */
export interface IEventHandler<T_Payload = any, T_Result = GameState> {
  /**
   * Handles a domain event.
   * @param currentState The current state of the game.
   * @param payload The payload data associated with the event.
   * @returns The new state of the game after handling the event.
   */
  handle(currentState: GameState, payload?: T_Payload): T_Result;
}