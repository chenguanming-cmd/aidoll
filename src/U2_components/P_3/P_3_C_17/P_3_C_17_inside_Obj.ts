export type Mode = 'off' | 'x1' | 'x2';

/**
 * 组件的Props接口
 */
export interface IProps {
  mode: Mode;
}

/**
 * 组件的Emits类型
 */
export type IEmits = (e: 'modeChange', mode: Mode) => void;