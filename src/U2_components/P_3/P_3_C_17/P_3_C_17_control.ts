import { IProps, IEmits } from './P_3_C_17_inside_Obj';

// 定义状态切换的顺序
const nextState = {
  off: 'x1',
  x1: 'x2',
  x2: 'x1',
} as const;

/**
 * 组件的控制逻辑
 * @param props - 组件的props
 * @param emit - 组件的emit函数
 * @returns cycleMode - 一个用于切换状态的函数
 */
export function useControl(props: IProps, emit: IEmits) {
  const cycleMode = () => {
    // 根据当前模式，emit下一个状态
    const newMode = nextState[props.mode];
    emit('modeChange', newMode);
  };

  return {
    cycleMode,
  };
}