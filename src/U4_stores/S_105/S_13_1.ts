import { reactive, toRefs } from 'vue';
// 修正：向上两级 ../../ 回到根目录/src目录
import { A_Message } from '../../U3_api/P_13/A_Message';
// 修正：向上两级 ../../ 回到根目录/src目录
import { IMessageData } from '../../U2_components/P_13/P_13_C_2/P_13_C_2_inside_Obj';

// 定义 Store 内部状态接口
interface IState {
  messages: IMessageData[];
  isLoading: boolean;
  error: string | null;
}

// 初始化响应式状态
const state = reactive<IState>({
  messages: [],
  isLoading: true,
  error: null,
});

export function useMessageStore() {
  
  /**
   * Action: 加载消息列表
   */
  const loadMessages = async () => {
    state.isLoading = true;
    state.error = null;
    
    try {
      const data = await A_Message.getMessages();
      state.messages = data;
    } catch (e: any) {
      state.error = e.message || 'An unknown error occurred.';
    } finally {
      state.isLoading = false;
    }
  };

  /**
   * Action: 打开/读取消息
   */
  const openMessage = async (messageId: string) => {
    // 1. 本地状态更新 (Optimistic UI)
    const target = state.messages.find(m => m.id === messageId);
    if (target && !target.isRead) {
      target.isRead = true;
    }

    // 2. 调用 API 持久化状态
    try {
      await A_Message.markAsRead(messageId);
    } catch (e) {
      console.error('Failed to mark as read', e);
    }
  };

  return {
    ...toRefs(state),
    loadMessages,
    openMessage,
  };
}
