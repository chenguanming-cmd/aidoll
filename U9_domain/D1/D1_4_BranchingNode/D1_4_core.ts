// U9_domain/D1/D1_4_BranchingNode/D1_4_core.ts
import type { ICue } from '../../D1_story_types';

export async function process(cue: ICue): Promise<string | null> {
  // Branching node always pauses the story progression to wait for user input.
  return null;
}