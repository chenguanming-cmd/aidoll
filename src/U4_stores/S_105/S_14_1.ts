import { reactive, toRefs } from 'vue';
import { appNavigate } from '../../U5_router/U5_router'; 
// 修正：向上两级 ../../ 回到 src 目录
import { A_MessageDetails } from '../../U3_api/P_14/A_MessageDetails';
// 修正：向上两级 ../../ 回到 src 目录
import { IMessageDetails } from '../../U2_components/P_14/P_14_C_1/P_14_C_1_inside_Obj';

// 定义 Store 状态接口
interface IState {
  // FID_P14_001
  messageDetails: IMessageDetails | null;
  // FID_P14_002
  isLoading: boolean;
  // FID_P14_003
  error: string | null;
}

const state = reactive<IState>({
  messageDetails: null,
  isLoading: false,
  error: null,
});

export function useMessageDetailsStore() {

  /**
   * Action: 加载消息详情 (Behavior B-277)
   */
  const loadMessageDetails = async (id: string) => {
    state.isLoading = true;
    state.error = null;
    state.messageDetails = null;

    try {
      const data = await A_MessageDetails.getMessageDetails(id);
      state.messageDetails = data;
    } catch (e: any) {
      state.error = e.message || 'Failed to load message details.';
    } finally {
      state.isLoading = false;
    }
  };

  /**
   * Action: 跳转到关联页面 (Event 81 / Behavior B-283)
   */
  const gotoLinkedPage = (link: string) => {
    if (link) {
      console.log(`[Store S_14_1] Navigating to: ${link}`);
      appNavigate(link);
    } else {
      console.warn('[Store S_14_1] No navigation link provided.');
    }
  };

  return {
    ...toRefs(state),
    loadMessageDetails,
    gotoLinkedPage,
  };
}