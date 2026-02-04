// U2_components/P_3/P_3_C_19/P_3_C_19_control.ts

import { computed } from 'vue';
// ✨ 1. 从新的聚合入口导入所需的 Store
import { useS2_1Store, useS3_3Store } from '@/U4_stores/S_104';
import type { IProps } from './P_3_C_19_inside_Obj';

export function useControl(props: IProps) {
  // 实例化 Store
  const storyDataStore = useS2_1Store();
  const chapterSelectStore = useS3_3Store(); // 【关键：引入章节选择控制 Store】

  const chapterName = computed(() => {
    // 假设从 S2_1 Store 的 getter 中获取当前章节名
    return storyDataStore.progressState?.chapterName || '章节名加载中'; 
  });
  
  // 【核心修改点：实现点击逻辑】
  const handleTextClick = () => {
    // 调用 Store 中的方法，将章节选择面板设置为可见
    // 该方法会间接设置 S104_UIStateStore.isChapterSelectionVisible = true
    chapterSelectStore.openChapterScroll(true);
    console.log("P_3_C_19 clicked, opening chapter selection panel.");
  };

  return { 
    chapterName, 
    handleTextClick 
  };
}