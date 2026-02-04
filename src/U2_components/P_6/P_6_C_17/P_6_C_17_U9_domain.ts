import { PostUserMessage, GetReplyOptions } from './P_6_C_17_U3_api';
import { useStore } from './P_6_C_17_U4_store';

export function useChatService() {
  const store = useStore();

  const fetchRandomUserAction = async (): Promise<string> => {
    const response = await GetReplyOptions();
    if (response.success && response.data.action) {
      store.fetchReplyOptions({});
      return response.data.action;
    }
    return 'Default Option';
  };

  const sendUserMessage = async (message: string) => {
    await PostUserMessage({ text: message });
    store.sendMessage({ text: message });
  };

  return {
    fetchRandomUserAction,
    sendUserMessage,
  };
}