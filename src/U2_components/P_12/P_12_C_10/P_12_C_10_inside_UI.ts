import { computed, reactive, CSSProperties } from 'vue';
import { IProps } from './P_12_C_10_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'relative',
    width: '70px', // 假设尺寸
    height: '70px',
  });

  // 新增：使用 computed 来动态应用样式
  const rewardAvatarStyle = computed<CSSProperties>(() => ({
    display: 'block',
    width: '100%',
    height: '100%',
    borderRadius: '50px',
    border: '2px solid rgba(187,187,187,1)',
    zIndex: 1,
    cursor: 'pointer',
    // 如果锁定，应用置灰滤镜
    filter: props.itemData?.isLocked ? 'grayscale(100%)' : 'none',
  }));

  const lockIconStyle = reactive<CSSProperties>({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '28px',
    color: 'white',
    textShadow: '0px 0px 6px black',
    zIndex: 2,
  });

  return { componentStyle, rewardAvatarStyle, lockIconStyle };
}