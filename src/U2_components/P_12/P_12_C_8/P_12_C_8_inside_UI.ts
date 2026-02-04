import { reactive, CSSProperties } from 'vue';

export function useElementStyles() {
  // Main container for positioning the entire component group on the page
  const groupContainerStyle = reactive<CSSProperties>({
    position: 'absolute',
    top: '420px', // Position from P_12_E_7 requirement
    left: '0px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center', // Center the title and the grid container
    gap: '15px', // Space between title and the avatar grid
  });

  // Title style, adjusted for positioning within the new container
  const titleStyle = reactive<CSSProperties>({
    width: '89px', // from P_12_E_7
    height: '23px', // from P_12_E_7
    lineHeight: '23px',
    color: 'rgba(255,255,255,1)', // from P_12_E_7
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    zIndex: 1,
  });

  // Container style for avatar items grid
  const itemsContainerStyle = reactive<CSSProperties>({
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px', // Horizontal and vertical spacing
    justifyContent: 'center', 
    width: '430px', // Added: Fixed width for 5 items per row
  });

  return { groupContainerStyle, titleStyle, itemsContainerStyle };
}