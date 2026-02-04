<template>
  <button
    id="P_21_E_22"
    class="fs-btn"
    :class="{ active: isFs }"
    type="button"
    :aria-pressed="String(isFs)"
    :aria-label="isFs ? exitText : enterText"
    @click="onToggle"
  >
    {{ isFs ? exitText : enterText }}
  </button>
</template>
<script setup lang="ts">
import { useControl } from './P_21_C_22_control';
type Props = {
  /** 全屏的目标元素选择器（默认 #P_21_E_0） */
  fullscreenTarget?: string;
  /** 尝试锁定方向（尽力而为） */
  lockOrientation?: 'portrait' | 'landscape';
  /** 进入/退出按钮文案 */
  enterText?: string;
  exitText?: string;
};
const props = withDefaults(defineProps<Props>(), {
  fullscreenTarget: '#P_21_E_0',
  lockOrientation: 'portrait',
  enterText: 'FULL',
  exitText: 'Exited'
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
async function onToggle() {
  try {
    if (isFs.value) await exit();
    else await enter();
  } catch (e) {
    emit('error', e);
  }
}
const enterText = props.enterText;
const exitText = props.exitText;
</script>
<style scoped>
/* ✅ 按你提供的样式做成“普通按钮” */
.fs-btn{
  position: absolute;
  left: 175px;
  top: 900px;
  width: 96px;
  height: 33px;
  line-height: 33px;
  border-radius: 50px;
  background-color: rgba(0,0,0,0);
  color: rgba(255,255,255,1); /* 如需可读性更好，可改为 #333 */
  font-size: 18px;
  text-align: center;
  font-family: PingFangSC-Regular, "PingFang SC", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Microsoft YaHei", sans-serif;
  border: 1px solid rgba(187,187,187,1);
  cursor: pointer;
  user-select: none;
  outline: none;  z-index: 999;
}
/* 可选：全屏激活态给一点边框高亮（不需要可删） */
.fs-btn.active{
  border-color: #999;
}
</style>
<script lang="ts">
export default { name: 'P_21_C_22' }
</script>
