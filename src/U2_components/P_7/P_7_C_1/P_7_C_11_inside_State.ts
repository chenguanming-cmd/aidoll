import { ref, readonly } from 'vue';



const thumbHeight = ref(0); // as a percentage

const thumbTop = ref(0); // as a percentage



export function useScrollbarState() {

    const setThumbState = ({ height, top }: { height?: number; top?: number }) => {

        if (height !== undefined) {

            thumbHeight.value = height;

        }

        if (top !== undefined) {

            thumbTop.value = top;

        }

    };



    return {

        thumbHeight: readonly(thumbHeight),

        thumbTop: readonly(thumbTop),

        setThumbState,

    };

}