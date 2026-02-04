<template>
  <component :is="tag" :style="[componentStyle, scrollbarStyle]" @scroll="onScroll">
    <div v-if="props.isLoading" class="loading-text">
      Loading...
    </div>
    <div v-else class="record-list-content">
      <div v-for="record in props.records" :key="record.orderId" class="record-item">
        <P_15_C_2 :orderId="record.orderId" />
        <P_15_C_3 :amount="Number(record.quantity)" />
        <P_15_C_4 :unit="record.assetUnit" />
        <P_15_C_5 :date="record.date" />
        <P_15_C_6 :orderId="record.orderId" @click="handleRequestHelp({ orderId: record.orderId })" />
      </div>
    </div>
  </component>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_15_C_1_inside_Obj';
import { useControl } from './P_15_C_1_control';
import { useComponentStyles } from './P_15_C_1_inside_UI';
import { useScrollbar } from './P_15_C_1_inside_utils';
import P_15_C_2 from '../P_15_C_2/P_15_C_2.vue';
import P_15_C_3 from '../P_15_C_3/P_15_C_3.vue';
import P_15_C_4 from '../P_15_C_4/P_15_C_4.vue';
import P_15_C_5 from '../P_15_C_5/P_15_C_5.vue';
import P_15_C_6 from '../P_15_C_6/P_15_C_6.vue';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleRequestHelp } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { tag, scrollbarStyle, onScroll } = useScrollbar(props, emit);
</script>
<style scoped>
.record-item {
  position: relative;
  height: 30px;
  padding: 10px;
  margin-bottom: 10px;
}
.loading-text {
  color: #fff;
  text-align: center;
  margin-top: 20px;
}
</style>