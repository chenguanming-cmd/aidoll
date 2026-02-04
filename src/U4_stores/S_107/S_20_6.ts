// U4_store/S_107/S_20_6.ts
import { defineStore } from 'pinia';

export type PipelineStatus = 'Idle' | 'Preparing' | 'Ready' | 'Generating' | 'Rendering' | 'Done' | 'Error';

interface StatusState {
  status: PipelineStatus;
  message: string;
  error: string | null;
}

export const useS20_6Store = defineStore('S_20_6', {
  state: (): StatusState => ({
    status: 'Idle',
    message: '等待开始任务',
    error: null,
  }),
  actions: {
    /**
     * 更新流程状态
     * @param status - 新的状态
     * @param message - 伴随状态的描述信息
     */
    updateStatus(status: PipelineStatus, message: string = '') {
      this.status = status;
      this.message = message;
      if (status !== 'Error') {
        this.error = null;
      }
    },
    /**
     * 设置错误状态
     * @param errorMessage - 详细的错误信息
     */
    setError(errorMessage: string) {
      this.status = 'Error';
      this.message = '流程发生错误';
      this.error = errorMessage;
    },
    /**
     * 重置状态到初始值
     */
    reset() {
      this.$reset();
    },
  },
  getters: {
    isIdle: (state) => state.status === 'Idle',
    isProcessing: (state) => ['Preparing', 'Generating', 'Rendering'].includes(state.status),
    isFinished: (state) => state.status === 'Done',
    hasError: (state) => state.status === 'Error',
    currentStatusMessage: (state) => `[${state.status}] ${state.message}`,
  },
});