import { ref, watch, onUnmounted, nextTick } from 'vue';
import { useElementStyles } from './P_3_C_37_inside_UI';
import { useStoryState } from './P_3_C_37_U4_store';
// 💡 Corrected import name below
import { useManagedAnimation } from './P_3_C_37_U7_utils';

export function useController() {
    const { elementStyles } = useElementStyles();
    const { isVisible } = useStoryState();
    // 💡 Corrected function name being called below
    const { play, cancel } = useManagedAnimation();

    const rectangleElement = ref<HTMLElement | null>(null);

    watch(isVisible, (newValue) => {
        if (newValue) {
            // Wait for the DOM to update after v-if becomes true
            nextTick(() => {
                // Use the 'play' function from the animation manager
                play(rectangleElement.value);
            });
        } else {
            // Use the 'cancel' function when hidden
            cancel();
        }
    });

    onUnmounted(() => {
        // Also cancel the animation when the component is destroyed
        cancel();
    });

    return {
        elementStyles,
        isVisible,
        rectangleElement, // Pass the ref to be bound in the template
    };
}