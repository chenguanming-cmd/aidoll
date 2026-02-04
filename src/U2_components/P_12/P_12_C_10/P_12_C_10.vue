<template>
  <div v-if="props.itemData" :style="componentStyle" @click="handleClick">
    <img
      :src="imageSrc"
      :alt="`Avatar ${props.itemData.id}`"
      :style="rewardAvatarStyle"
    />
    <div v-if="props.itemData.isLocked" :style="lockIconStyle">
    </div>
  </div>
  <div v-else :style="componentStyle">
      <img :src="placeholderImage" :style="rewardAvatarStyle" />
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_12_C_10_inside_Obj';
import { useControl } from './P_12_C_10_control';
import { useComponentStyles } from './P_12_C_10_inside_UI';
import { useAvatarData } from './P_12_C_10_inside_utils';
import { rewardAvatarPlaceholder } from './P_12_C_10_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits(['select', 'showInfo']);
const { handleClick } = useControl(props, emit);
const { componentStyle, rewardAvatarStyle, lockIconStyle } = useComponentStyles(props);
const { imageSrc, placeholderImage } = useAvatarData(props);
</script>