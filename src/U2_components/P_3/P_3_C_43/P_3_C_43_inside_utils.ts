// 文件：P_3_C_43_inside_utils.ts

import { computed, CSSProperties } from 'vue';
import { IProps, ToastDropItem } from './P_3_C_43_inside_Obj';
import { state } from './P_3_C_43_inside_State';
import { getToastTextFromConfig } from './P_3_C_43_U9_domain';

// --- 文本样式 ---
export function useTextUtils(props: IProps) {
  const textStyle = computed((): CSSProperties => {
    return {
      color: '#FFFFFF',
      fontSize: '12px', // 字体大小
      fontFamily: 'PingFangSC-Regular, sans-serif', // 确保字体清晰
      fontWeight: 'bold',
      whiteSpace: 'nowrap',
      letterSpacing: '1px',
    };
  });

  return { textStyle };
}

// --- 核心业务逻辑 (导出供全局调用) ---

/**
 * 触发掉落提示
 * @param id 对应 options_config 中的 key (如 'fragment_memory')
 * @param count 数量
 */
export function addDropItem(id: string, count: number = 1) {
  const text = getToastTextFromConfig(id);

  // 合并逻辑：如果队列最后一个也是同一种物品，直接增加数量
  const lastItem = state.queue[state.queue.length - 1];
  if (lastItem && lastItem.id === id) {
    lastItem.count += count;
    console.log(`[P_3_C_43] 合并掉落: ${text} x${lastItem.count}`);
  } else {
    state.queue.push({ id, text, count });
    console.log(`[P_3_C_43] 新增掉落: ${text} x${count}`);
  }

  // 尝试启动处理（如果已经在处理，processQueue 内会保护）
  // 这样在 addDropItem 被外部频繁调用时也能自动推进队列
  void processQueue();
}

/**
 * 队列处理循环（稳健实现）
 */
export async function processQueue(): Promise<void> {
  // 防止并发进入（双重调用安全）
  if (state.isProcessing) return;

  state.isProcessing = true;
  try {
    while (state.queue.length > 0) {
      const nextItem: ToastDropItem | undefined = state.queue.shift();
      if (!nextItem) continue;

      state.currentToast = nextItem;
      state.isVisible = true; // 触发 Transition Enter

      // 停留显示 2 秒
      await wait(2000);

      // 隐藏
      state.isVisible = false; // 触发 Transition Leave

      // 等待动画完成 (500ms 对应 CSS)
      await wait(500);

      state.currentToast = null;
      // 循环继续，处理下一个队列项（如果有）
    }
  } catch (err) {
    console.error('[P_3_C_43] processQueue 异常:', err);
  } finally {
    // 一定要在结束时恢复标志，允许后续再次启动处理
    state.isProcessing = false;
  }
}

function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
