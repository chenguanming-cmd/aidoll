export const propsDefinition = {
  showHint: {
    type: Boolean,
    default: false,
  }
};

export const emitsDefinition = ['click'];

// TypeScript interfaces for type safety
export interface IProps {
  showHint: boolean;
}

export type IEmits = (e: 'click') => void;