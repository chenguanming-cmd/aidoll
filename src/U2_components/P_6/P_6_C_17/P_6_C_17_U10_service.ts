import { useChatService } from './P_6_C_17_U9_domain';

export function useService() {
    const chatService = useChatService();

    return {
        ...chatService,
    };
}