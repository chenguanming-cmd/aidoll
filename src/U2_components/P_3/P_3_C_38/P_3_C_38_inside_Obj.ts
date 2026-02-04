import { CSSProperties } from 'vue';

export interface IOption {
  id: string;
  text: string;
}

export interface IQuestionData {
  questionText: string;
  options: IOption[];
}

export interface IProps {
  questionData: IQuestionData;
  visible?: boolean;
}

export interface ICardProps {
  header?: string;
  footer?: string;
  bodyStyle?: CSSProperties;
  shadow?: 'always' | 'hover' | 'never';
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
}