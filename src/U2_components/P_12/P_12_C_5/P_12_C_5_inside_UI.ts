import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    width: '430px', // Adjusted width to better fit the 5-avatar grid
    height: '480px',
    top: '380px', // Adjusted for better placement
    left: '50%', // Center the container
    transform: 'translateX(-50%)', // Center the container
    overflowY: 'auto', 
    padding: '20px',
    boxSizing: 'border-box',

    // Added: Flexbox properties to stack the groups
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '30px', // Adds space between the P_12_C_6, C_7, and C_8 groups
  });

  return { containerStyle };
}