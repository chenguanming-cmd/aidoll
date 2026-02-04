<template>
  <div :style="componentStyle" :class="cardClasses">
    <div v-if="$slots.header || header" :class="headerClass">
      <slot name="header">{{ header }}</slot>
    </div>
    <div :style="bodyStyle" :class="bodyClass">
      <slot>
        <div v-if="activeCharacterSet">
          <template v-if="currentIndex === 0">
            <P_4_C_3 :src="activeCharacterSet.villainImgUrl" :visible="true" />
            <P_4_C_4 :src="activeCharacterSet.heroineImgUrl" :visible="true" />
          </template>
          <template v-if="currentIndex === 1">
            <P_4_C_5 :src="activeCharacterSet.villainImgUrl" :visible="true" />
            <P_4_C_6 :src="activeCharacterSet.heroineImgUrl" :visible="true" />
          </template>
          <template v-if="currentIndex === 2">
            <P_4_C_7 :src="activeCharacterSet.villainImgUrl" :visible="true" />
            <P_4_C_8 :src="activeCharacterSet.heroineImgUrl" :visible="true" />
          </template>
          <template v-if="currentIndex === 3">
            <P_4_C_9 :src="activeCharacterSet.villainImgUrl" :visible="true" />
            <P_4_C_10 :src="activeCharacterSet.heroineImgUrl" :visible="true" />
          </template>
        </div>
      </slot>
    </div>
    <div v-if="$slots.footer || footer" :class="footerClass">
      <slot name="footer">{{ footer }}</slot>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { CSSProperties } from 'vue';
import { IProps } from './P_4_C_2_inside_Obj';
import { useControl } from './P_4_C_2_control';
import { useCard } from './P_4_C_2_inside_utils';
import { useComponentStyles } from './P_4_C_2_inside_UI';
import P_4_C_3 from '../P_4_C_3/P_4_C_3.vue';
import P_4_C_4 from '../P_4_C_4/P_4_C_4.vue';
import P_4_C_5 from '../P_4_C_5/P_4_C_5.vue';
import P_4_C_6 from '../P_4_C_6/P_4_C_6.vue';
import P_4_C_7 from '../P_4_C_7/P_4_C_7.vue';
import P_4_C_8 from '../P_4_C_8/P_4_C_8.vue';
import P_4_C_9 from '../P_4_C_9/P_4_C_9.vue';
import P_4_C_10 from '../P_4_C_10/P_4_C_10.vue';
const props = defineProps<IProps & {
  header?: string;
  footer?: string;
  bodyStyle?: CSSProperties;
  shadow?: 'always' | 'hover' | 'never';
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
}>();
const { activeCharacterSet } = useControl(props);
const { cardClasses } = useCard(props);
const { componentStyle } = useComponentStyles(props);
const { header, footer, bodyStyle, headerClass, bodyClass, footerClass } = props;
</script>