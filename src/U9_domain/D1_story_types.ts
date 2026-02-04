// U9_domain/D1_story_types.ts

export type EventType = 
  | 'DA_S_1_PlayDialogue'
  | 'DA_S_2_PlayerChoice'
  | 'DA_S_3_ChapterTitle'
  | 'DA_S_4_BranchingNode'
  | 'DA_S_5_ActTransition'
  | 'DA_S_6_PlotQuestion';

export interface ICue {
  lineId: string;
  EventType: EventType;
  text: string;
  next: string | null;
  characterId?: string;
  shotImage?: string;
  shotSound?: string;
  emotionImage?: string | null;
  emotionSound?: string | null;
  options?: IOption[];
  questionComponent?: string;
}

export interface IOption {
  lineId: string;
  text: string;
  jumpsTo: string;
  componentId?: string;
}

export interface ICharacter {
  name: string;
  type: string;
  components: Record<string, string | null>;
}

export interface IChapter {
  id: string;
  title: string;
  componentId: string;
  backgroundMusic: string;
}

export interface IPlotQuestion {
  beatNo: string;
  actName: string;
  questionText: string;
  options: { id: 'A' | 'B'; text: string }[];
}