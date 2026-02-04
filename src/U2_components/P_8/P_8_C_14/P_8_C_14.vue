<template>
  <div :style="containerStyle">
    <img :src="unlockedTitleIconPath" :style="titleIconStyle" alt="未解锁标题图标" />
    <div :style="characterListStyle">
      <div
        v-for="character in props.lockedCharacters"
        :key="character.id"
        class="character-avatar"
        @click="handleSelect(character)"
      >
        <img :src="character.avatar" :alt="character.name" style="width: 100%; height: 100%; border-radius: 50%;" />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps, Character } from './P_8_C_14_inside_Obj';
import { useControl } from './P_8_C_14_control';
import { useComponentStyles } from './P_8_C_14_inside_UI';
import { useLibraryComponent } from './P_8_C_14_inside_utils';
import { unlockedTitleIconPath } from './P_8_C_14_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits(['select']);
const { handleSelect } = useControl(props, emit);
const { containerStyle, titleIconStyle } = useComponentStyles(props);
const { characterListStyle } = useLibraryComponent(props);
</script>
<style scoped>
.character-avatar {
  width: 60px;
  height: 60px;
  cursor: pointer;
  border-radius: 50%;
  overflow: hidden;
  filter: grayscale(100%); /* 未解锁角色通常是灰色的 */
}
.character-avatar:hover {
  filter: grayscale(80%);
}
</style>