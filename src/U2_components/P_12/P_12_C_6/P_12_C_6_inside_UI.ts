import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  // Renamed from groupContainerStyle to cardStyle to match the template
  const cardStyle = reactive<CSSProperties>({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center', 
    gap: '15px', 
  });

  // This was already correct
  const titleStyle = reactive<CSSProperties>({
    width: '100%', 
    height: '23px',
    lineHeight: '23px',
    color: 'rgba(100,100,100,1)', 
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
  });

  // Added: A new container style needed by the template
  const contentContainerStyle = reactive<CSSProperties>({
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  });

  // Renamed from itemsContainerStyle to gridStyle to match the template
  const gridStyle = reactive<CSSProperties>({
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px', 
    justifyContent: 'center',
    width: '430px', 
  });

  // Added: A new fallback style for the v-else block
  const fallbackStyle = reactive<CSSProperties>({
    width: '430px',
    height: '70px', // Match the height of one row of avatars
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '8px',
    color: 'rgba(255, 255, 255, 0.5)',
  });

  // Ensure the return statement includes all the new and renamed properties
  return { cardStyle, titleStyle, contentContainerStyle, gridStyle, fallbackStyle };
}