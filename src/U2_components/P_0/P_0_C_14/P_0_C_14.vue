<template>
  <a
    :style="linkStyle"
    :class="linkClasses"
    :href="props.href || '#'"
    :disabled="props.disabled"
    @click="handleClick"
  >
    <span v-if="props.icon" class="icon-prefix">
      <component :is="props.icon" />
    </span>
    {{ props.text }}
  </a>
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_0_C_14_inside_Obj';
import { useControl } from './P_0_C_14_control';
import { useLinkStyles, useLinkClasses } from './P_0_C_14_inside_utils';

const props = withDefaults(defineProps<IProps>(), {
  text: "By logging in, you agree to Aidoll's privacy policy.",
  underline: 'hover',
  disabled: false,
});

const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
const { linkStyle } = useLinkStyles(props);
const { linkClasses } = useLinkClasses(props);
</script>
