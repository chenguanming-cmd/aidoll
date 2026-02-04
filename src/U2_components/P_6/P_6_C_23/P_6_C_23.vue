<template>
  <div v-if="props.visible" :style="containerStyle">
    <P_6_C_24 @click="handleOpenShare" />
    <P_6_C_25 @click="handleNavigateFavorites" />
    <P_6_C_26 @click="handleOpenGifts" />
    <P_6_C_27 @click="handleOpenEmojis" />
    <!-- ✅ 点击这里关闭菜单，回到输入框 -->
    <P_6_C_47 @click="handleCloseMenu" />
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_6_C_23_inside_Obj';
import { useComponentStyles } from './P_6_C_23_inside_UI';
import { useControl } from './P_6_C_23_control';
import P_6_C_24 from '../P_6_C_24/P_6_C_24.vue';
import P_6_C_25 from '../P_6_C_25/P_6_C_25.vue';
import P_6_C_26 from '../P_6_C_26/P_6_C_26.vue';
import P_6_C_27 from '../P_6_C_27/P_6_C_27.vue';
import P_6_C_47 from '../P_6_C_47/P_6_C_47.vue';
const props = withDefaults(defineProps<IProps>(), {
  visible: true
});
const emit = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleOpenShare, handleNavigateFavorites, handleOpenGifts, handleOpenEmojis } = useControl(props, emit);
// ✅ 新增关闭菜单函数
const handleCloseMenu = () => {
  emit('closeMenu');
};
</script>
