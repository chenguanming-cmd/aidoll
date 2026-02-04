<template>
  <button
    id="P_21_E_22"
    class="fs-btn"
    :class="{ active: isFs }"
    type="button"
    :aria-pressed="String(isFs)"
    :aria-label="isFs ? exitText : enterText"
    @click="onClick"                
    @dblclick.prevent="onDblClick"
    @touchend.passive="onClick"   >
  >
    {{ isFs ? exitText : enterText }}
  </button>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useControl } from './P_21_C_22_control';
type Props = {
  /** 全屏的目标元素选择器（默认 #P_21_E_0） */
  fullscreenTarget?: string;
  /** 尝试锁定方向（尽力而为） */
  lockOrientation?: 'portrait' | 'landscape';
  /** 进入/退出按钮文案（建议写成“双击全屏/双击退出”以提示用户） */
  enterText?: string;
  exitText?: string;
};
const props = withDefaults(defineProps<Props>(), {
  fullscreenTarget: '#P_21_E_0',
  lockOrientation: 'portrait',
  enterText: '双击全屏',
  exitText: '双击退出'
});
const emit = defineEmits<{
  (e: 'entered'): void;
  (e: 'exited'): void;
  (e: 'error', err: unknown): void;
}>();
const { isFs, enter, exit } = useControl({
  fullscreenTarget: props.fullscreenTarget,
  lockOrientation: props.lockOrientation,
  onEntered: () => emit('entered'),
  onExited: () => emit('exited'),
  onError: (err) => emit('error', err),
});
/** ====== 双击/双点判定 ====== */
const lastClickTs = ref(0);
const clickTimer = ref<number | undefined>(undefined);
/** 连续点击间隔阈值（毫秒）。可按需微调：200~350ms */
const DC_THRESHOLD = 320;
function resetClickState() {
  lastClickTs.value = 0;
  if (clickTimer.value) {
    clearTimeout(clickTimer.value);
    clickTimer.value = undefined;
  }
}
async function onToggle() {
  try {
    if (isFs.value) await exit();
    else await enter();
  } catch (e) {
    emit('error', e);
  }
}
/** 桌面原生 dblclick 直接触发 */
async function onDblClick() {
  resetClickState();
  await onToggle();
}
/** 兼容：移动端/部分环境用“快速两次 click/touchend”识别双击 */
function onClick() {
  const now = performance.now();
  if (now - lastClickTs.value <= DC_THRESHOLD) {
    // 命中双击
    resetClickState();
    void onToggle();
  } else {
    // 记录第一次点击，并在超时后重置（单击不做任何动作）
    lastClickTs.value = now;
    if (clickTimer.value) clearTimeout(clickTimer.value);
    clickTimer.value = window.setTimeout(() => {
      resetClickState();
    }, DC_THRESHOLD + 40);
  }
}
const enterText = props.enterText;
const exitText = props.exitText;
</script>
<style scoped>
.fs-btn{
  position: absolute;
  left: 75px;
  top: 300px;
  width: 300px;
  height: 333px;
  line-height: 333px;
  border-radius: 50px;
  background-color: rgba(0,0,0,0);
  color: rgba(255,255,255,0);
  font-size: 18px;
  text-align: center;
  font-family: PingFangSC-Regular, "PingFang SC", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Microsoft YaHei", sans-serif;
  border: 1px solid rgba(187,187,187,0);
  cursor: pointer;
  user-select: none;
  outline: none;
  z-index: 5;
}
.fs-btn.active{
  border-color: rgba(255,255,255,0);
}
</style>
<script lang="ts">
export default { name: 'P_21_C_22' }
</script>
