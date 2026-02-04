import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const usernameStyle = reactive<CSSProperties>({
    position: 'absolute',
    top: '220px', 
    left: '0px',
    width: '114px', 
    textAlign: 'center',
    color: 'white',
    fontSize: '13px',
    zIndex: 4,
    pointerEvents: 'none', 
  });

  // ✅ Styles for the new VIP icon
  const vipIconStyle = reactive<CSSProperties>({
    position: 'absolute',
    // Positioned to overlap the bottom-right of the avatar
    top: '187px',
    left: '60px',
    width: '35px',
    height: '35px',
    // Higher z-index than the avatar (which is 4) to appear on top
    zIndex: 5,
  });

  return {
    usernameStyle,
    vipIconStyle, // ✅ Export the new style
  };
}