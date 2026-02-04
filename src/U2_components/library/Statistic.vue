<template>
  <div class="statistic">
    <div class="statistic-title" v-if="title">{{ title }}</div>
    <div class="statistic-content">
      <span class="statistic-prefix" v-if="prefix">{{ prefix }}</span>
      <span class="statistic-value" :style="valueStyle">{{ formattedValue }}</span>
      <span class="statistic-suffix" v-if="suffix">{{ suffix }}</span>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { computed, CSSProperties } from 'vue';
const props = defineProps<{
  value: number | string;
  title?: string;
  prefix?: string;
  suffix?: string;
  precision?: number;
  valueStyle?: CSSProperties;
  formatter?: (value: number | string) => string;
}>();
const formattedValue = computed(() => {
  if (props.formatter) {
    return props.formatter(props.value);
  }
  let num = Number(props.value);
  if (isNaN(num)) {
    return props.value;
  }
  if (props.precision !== undefined) {
    return num.toFixed(props.precision);
  }
  return num;
});
</script>
<style scoped>
.statistic-content {
  display: flex;
  align-items: center;
}
.statistic-prefix, .statistic-value, .statistic-suffix {
  margin-right: 4px; /* Adjust spacing */
}
</style>