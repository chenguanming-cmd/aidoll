// P_11_C_12_U4_store.ts
import { reactive } from 'vue';
import { IShareData } from './P_11_C_12_inside_Obj';

// 定义状态接口
interface IState {
  isSharePopupVisible: boolean;
  shareData: IShareData;
}

// 初始化状态
const state = reactive<IState>({
  isSharePopupVisible: false,
  shareData: {
    imageUrl: '',
    qrCodeUrl: '',
    shareUrl: '',
    rewardText: '',
  },
});

// 导出 hook 供组件和页面使用
export function useShareStore() {
  return {
    state,
  };
}