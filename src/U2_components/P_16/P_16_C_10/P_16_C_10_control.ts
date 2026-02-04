import { IProps, IEmits } from './P_16_C_10_inside_Obj';
// [修正] 引用路径指向 S_101
import { useS16_1Store } from '@/U4_stores/S_101/S_16_1';

export function useControl(props: IProps, emit: IEmits) {
  const store = useS16_1Store();

  // [FID_P16_C10_003] 购买逻辑
  const handleClick = async () => {
    // 1. 触发点击事件
    emit('click', { packageId: props.packageId });

    // 2. 调用 Store 的购买 Action
    console.log('[P_16_C_10] Initiating purchase via Store...');
    await store.purchasePackage(props.packageId);
  };

  return { handleClick };
}