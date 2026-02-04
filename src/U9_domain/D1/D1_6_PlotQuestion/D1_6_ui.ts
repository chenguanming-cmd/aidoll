// U9_domain/D1/D1_6_PlotQuestion/D1_6_ui.ts
import type { ICue } from '../../D1_story_types';

export function getUIUpdate(cue: ICue) {
  // Assuming the specific plot question data is merged into the cue by the data generation script
  const questionData = {
    questionText: cue.text,
    options: cue.options || [],
  };

  return {
    plotQuestion: {
      visible: true,
      questionData: questionData,
      beatNo: cue.lineId,
    },
  };
}