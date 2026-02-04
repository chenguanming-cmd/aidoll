<template>
  <component :is="tag" :style="[componentStyle, textStyle]" :class="textClasses">
    {{ props.title || 'None' }}
  </component>
</template>
<script lang="ts" setup>
import { IProps } from './P_99_C_18_inside_Obj';
import { useControl } from './P_99_C_18_control';
import { useComponentStyles } from './P_99_C_18_inside_UI';
import { useText } from './P_99_C_18_inside_utils';
const props = defineProps<IProps>();
useControl(props);
const { componentStyle } = useComponentStyles(props);
const { tag, textStyle, textClasses } = useText(props);
</script>
<style scoped>
.text-type--primary {
  color: #409eff;
}
.text-type--success {
  color: #67c23a;
}
.text-type--warning {
  color: #e6a23c;
}
.text-type--danger {
  color: #f56c6c;
}
.text-type--info {
  color: #909399;
}
.text-size--large {
  font-size: 16px;
}
.text-size--default {
  font-size: 14px;
}
.text-size--small {
  font-size: 12px;
}
.is-truncated {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>