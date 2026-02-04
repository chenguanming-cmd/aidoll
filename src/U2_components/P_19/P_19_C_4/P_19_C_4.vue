<template>
  <span :style="[componentStyle, dynamicTextStyle]" class="text-component">
    Share to get 50 Aidoll diamonds
  </span>
</template>
<script lang="ts" setup>
import { useComponentStyles } from './P_19_C_4_inside_UI';
import { useText } from './P_19_C_4_inside_utils';
// 不再需要 props
const { componentStyle } = useComponentStyles({});
const { dynamicTextStyle } = useText({});
</script>
