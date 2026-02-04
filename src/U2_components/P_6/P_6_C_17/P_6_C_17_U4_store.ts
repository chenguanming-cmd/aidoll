import { ref, computed } from 'vue';

const storeState = {
  currentCharacter: ref(null),
  chatHistory: ref([]),
  isLoading: ref(false),
  replyOptions: ref([]),
};

const storeActions = {
  fetchChatData(payload: any) {
    console.log('Store Action: fetchChatData dispatched with', payload);
  },
  sendMessage(payload: any) {
    console.log('Store Action: sendMessage dispatched with', payload);
  },
  giveGift(payload: any) {
    console.log('Store Action: giveGift dispatched with', payload);
  },
  fetchReplyOptions(payload: any) {
    console.log('Store Action: fetchReplyOptions dispatched with', payload);
  },
};

export function useStore() {
  return {
    currentCharacter: computed(() => storeState.currentCharacter.value),
    chatHistory: computed(() => storeState.chatHistory.value),
    isLoading: computed(() => storeState.isLoading.value),
    replyOptions: computed(() => storeState.replyOptions.value),
    ...storeActions,
  };
}