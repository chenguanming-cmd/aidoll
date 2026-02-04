// U9_domain/D1_IEventHandler.ts
import type { ICue } from './D1_story_types';

export interface IEventHandler {
  process: (cue: ICue) => Promise<string | null>;
  getUIUpdate: (cue: ICue) => object;
}