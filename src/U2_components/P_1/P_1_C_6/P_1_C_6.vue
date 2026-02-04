<template>
  <div v-show="props.visible" :style="ui.style.value" class="p-1-c-6-container">
    <el-badge is-dot class="chat-hint-badge" />
  </div>
</template>
<script setup lang="ts">
import { ElBadge } from 'element-plus';
import { useControl } from './P_1_C_6_control';
import { useUI } from './P_1_C_6_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_6_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const ui = useUI();
const {} = useControl(props, emit);
</script>
<style scoped>
.p-1-c-6-container {
  /* This container is for positioning only */
  pointer-events: none; /* Ensure it doesn't block clicks on elements underneath */
}
.chat-hint-badge {
  /* The badge component itself takes up the full space of the container */
  width: 100%;
  height: 100%;
}
.chat-hint-badge :deep(.el-badge__content) {
  /* Apply the specific styles from the UI yaml to the badge's content element */
  width: 10px;
  height: 10px;
  background-color: rgba(251, 95, 202, 1);
  box-shadow: 0px 0px 10px 0px rgba(251, 95, 202, 1);
  border: 2px solid rgba(255, 255, 255, 1);
  /* Override default positioning to be centered */
  top: 0;
  right: 0;
  transform: none;
}
</style>