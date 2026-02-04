import { computed, reactive, type CSSProperties } from 'vue';
import { IProps } from './P_6_C_51_inside_Obj';

export function useComponentStyles(props: IProps) {
  // The container acts as the viewport for the crop.
  // It is absolutely positioned and hides any overflow.
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    inset: '0px',
    width: '100%',
    height: '100%',
    zIndex: 15,
    overflow: 'hidden', // This is crucial for the cropping effect.
  });

  // The image style is computed to achieve the cropping effect.
  const imageStyle = computed<CSSProperties>(() => {
    // The cropping values are now defined internally within the component.
    const crop = { x: 0, y: 15, width: 100, height: 70 };

    // Prevent division by zero if width or height is invalid.
    if (crop.width <= 0 || crop.height <= 0) {
      return { display: 'none' };
    }

    const { x, y, width, height } = crop;
    
    // Calculate the scale needed to make the cropped area fill the container.
    const scaleX = 100 / width;
    const scaleY = 100 / height;

    // Scale the image up and position it so the desired
    // segment is visible within the container's bounds.
    return {
      position: 'absolute',
      width: `${scaleX * 100}%`,
      height: `${scaleY * 100}%`,
      left: `${-x * scaleX}%`,
      top: `${-y * scaleY}%`,
      maxWidth: 'none', // Prevents CSS constraints from interfering with scaling.
    };
  });

  return {
    containerStyle,
    imageStyle,
  };
}