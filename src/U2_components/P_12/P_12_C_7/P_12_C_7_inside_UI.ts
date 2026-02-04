import { reactive, CSSProperties } from 'vue';

export function useElementStyles() {
  // Main container for positioning the entire component group on the page
  const groupContainerStyle = reactive<CSSProperties>({
    position: 'absolute',
    top: '180px', // Position from P_12_E_6 requirement
    left: '0px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center', // Center the title and the grid container
    gap: '15px', // Space between title and the avatar grid
  });

  // Title style for P_12_E_6
  const titleStyle = reactive<CSSProperties>({
    width: '232px', // from P_12_E_6
    height: '23px', // from P_12_E_6
    lineHeight: '23px',
    color: 'rgba(100,100,100,1)', // from P_12_E_6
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
    width: '400px', // Added: Fixed width for 5 items per row
  });

  return { groupContainerStyle, titleStyle, itemsContainerStyle };
}