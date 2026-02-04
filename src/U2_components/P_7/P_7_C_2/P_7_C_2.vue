<template>
  <ul :style="componentStyle" class="custom-menu">
    <li
      v-for="item in props.items"
      :key="item.id"
      :style="getMenuItemStyle(item.id)"
      class="menu-item"
      @click="handleItemClick(item)"
    >
      {{ item.name }}
    </li>
  </ul>
</template>
<script lang="ts" setup>
import { IProps, IEmits, IMenuItem } from './P_7_C_2_inside_Obj';
import { useControl } from './P_7_C_2_control';
import { useComponentStyles } from './P_7_C_2_inside_UI';
import { useMenuItemStyle } from './P_7_C_2_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleItemClick } = useControl(emit);
const { componentStyle } = useComponentStyles();
const { getMenuItemStyle } = useMenuItemStyle(props);
</script>
// [!code focus:11]
<style scoped>
.custom-menu {
  /* 适用于 Firefox */
  scrollbar-width: none;
  /* 适用于 Internet Explorer 和 Edge */
  -ms-overflow-style: none;
}
/* 适用于 Chrome, Safari 和 Opera */
.custom-menu::-webkit-scrollbar {
  display: none;
}
</style>