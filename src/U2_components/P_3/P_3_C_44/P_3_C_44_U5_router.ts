import { reactive } from 'vue';

// 模拟 U4_store 层，用于连接全局状态 (S_20_StoryStore 等)
// 实际项目中，这里应该 import useStore from '...'

// 模拟的全局状态
const globalState = reactive({
  currentNode: '',     // e.g., 'S9'
  currentSubState: '', // e.g., 'R5400'
  currentRound: 0,     // e.g., 1, 2, 3
});

// 模拟 Store 方法，供 Control 调用
export const P_3_C_44_U4_store = {
  state: globalState,
  
  // 提供给外部修改状态的方法（模拟剧情推进）
  // 实际中不需要这个，这只是为了演示组件能响应
  debugSetState(node: string, sub: string, round: number) {
    globalState.currentNode = node;
    globalState.currentSubState = sub;
    globalState.currentRound = round;
  }
};