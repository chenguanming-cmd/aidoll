import { computed } from 'vue';

const store = {
  state: {
    chat: {
      currentCharacter: {
        affinity: 75,
      },
      chatHistory: [],
      isLoading: false,
      replyOptions: [],
    }
  },
  actions: {
    fetchChatData: () => {},
    sendMessage: (message: string) => { console.log(message) },
    giveGift: (giftId: string) => { console.log(giftId) },
    fetchReplyOptions: () => {},
  }
};

export function useStore() {
  const currentCharacter = computed(() => store.state.chat.currentCharacter);
  const affinity = computed(() => currentCharacter.value?.affinity || 0);
  const chatHistory = computed(() => store.state.chat.chatHistory);
  const isLoading = computed(() => store.state.chat.isLoading);
  const replyOptions = computed(() => store.state.chat.replyOptions);
  
  const { fetchChatData, sendMessage, giveGift, fetchReplyOptions } = store.actions;

  return {
    currentCharacter,
    affinity,
    chatHistory,
    isLoading,
    replyOptions,
    fetchChatData,
    sendMessage,
    giveGift,
    fetchReplyOptions,
  };
}