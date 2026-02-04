// U9_domain/D1/D1_4_BranchingNode/D1_4_ui.ts
import type { ICue } from '../../D1_story_types';

export function getUIUpdate(cue: ICue) {
  return {
    branchChoice: {
      visible: true,
      question: cue.text,
      options: cue.options || []
    }
  };
}