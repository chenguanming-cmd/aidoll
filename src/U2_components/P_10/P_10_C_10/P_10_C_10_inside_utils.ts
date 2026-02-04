import { computed, defineAsyncComponent } from 'vue';

import { IProps } from './P_10_C_10_inside_Obj';



export function useCardContent(props: IProps) {

    const P_10_C_11 = defineAsyncComponent(() => import('../P_10_C_11/P_10_C_11.vue'));

    const P_10_C_12 = defineAsyncComponent(() => import('../P_10_C_12/P_10_C_12.vue'));

    const P_10_C_13 = defineAsyncComponent(() => import('../P_10_C_13/P_10_C_13.vue'));

    const P_10_C_14 = defineAsyncComponent(() => import('../P_10_C_14/P_10_C_14.vue'));

    const P_10_C_15 = defineAsyncComponent(() => import('../P_10_C_15/P_10_C_15.vue'));

    const P_10_C_16 = defineAsyncComponent(() => import('../P_10_C_16/P_10_C_16.vue'));



    const contentComponents = computed(() => {

        switch (props.contextType) {

            case 'Card':

                return { image: P_10_C_11, label: P_10_C_12 };

            case 'Script':

                return { image: P_10_C_13, label: P_10_C_14 };

            case 'Video':

                return { image: P_10_C_15, label: P_10_C_16 };

            default:

                return { image: null, label: null };

        }

    });



    return { contentComponents };

}