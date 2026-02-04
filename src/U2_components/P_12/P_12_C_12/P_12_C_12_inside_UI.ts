import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    bottom: '0',
    left: '0',
    right: '0',
    height: '24px',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderBottomLeftRadius: '50px',
    borderBottomRightRadius: '50px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '4px',
    zIndex: 2,
  });

  const iconStyle = reactive<CSSProperties>({
    width: '16px',
    height: '16px',
  });

  const priceTextStyle = reactive<CSSProperties>({
    // P_12_C_13 已有内部样式, 这里可留空或覆盖
  });

  return { componentStyle, priceTextStyle, iconStyle };
}