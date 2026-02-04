import { computed, reactive, CSSProperties } from 'vue';
import { IProps } from './P_10_C_12_inside_Obj';

export function useTag(props: IProps) {
  const tagContent = computed(() => {
    if (props.rarity > 0 && props.rarity <= 5) {
      return `${props.rarity}★`;
    }
    return 'None';
  });

  // **FIX**: Appearance styles are moved here from the UI file.
  const tagStyle = reactive<CSSProperties>({
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    color: 'rgba(210,185,150,1)',
    fontSize: '13px',
    fontFamily: 'PingFangSC-regular',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });

  // Return both the content and the new style object
  return { tagContent, tagStyle };
}