import { computed, CSSProperties } from 'vue';
import { IProps } from './P_19_C_1_inside_Obj';

/**
 * A composable function to manage styles for the component's internal elements.
 */
export function useComponentStyles(props: IProps) {
  // Style for the card background element
  const cardBackgroundStyle = computed((): CSSProperties => ({
    position: 'absolute',
    top: '-400px', // Positioned to be behind the main image
    left: '50%',
    transform: 'translateX(-50%)',
    width: '380px', // Slightly wider than the main image
    height: '630px',
    zIndex: 1, // Lower z-index to stay in the background
  }));

  const logoStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '-130px',
    top: '135px', // Adjusted position
    width: '88px',
    height: '38px',
    zIndex: 51,
  }));

  const mainImageStyle = computed((): CSSProperties => ({
    position: 'absolute',
    top: '100px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '300px',
    height: '450px',
    objectFit: 'cover',
    borderRadius: '10px',
    zIndex: 2, // Ensure it's above the background
  }));

  const qrCodeStyle = computed((): CSSProperties => ({
    position: 'absolute',
    top: '594px',
    left: '240px',
    width: '68px',
    height: '68px',
    zIndex: 2,
  }));

  return { 
    logoStyle, 
    mainImageStyle, 
    qrCodeStyle, 
    cardBackgroundStyle 
  };
}

/**
 * A composable function to manage the main container style, potentially from a library component's logic.
 */
export function useLibraryComponent(props: IProps) {
  const containerStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
        position: 'relative',
        width: '100%',
        height: '100%',
    };
    if (props.direction === 'vertical') {
      style.display = 'flex';
      style.flexDirection = 'column';
    } else if (props.direction === 'horizontal') {
      style.display = 'flex';
      style.flexDirection = 'row';
    }
    return style;
  });

  return { containerStyle };
}