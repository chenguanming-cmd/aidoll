import { computed, CSSProperties } from 'vue';

import { IProps } from './P_19_C_3_inside_Obj';



export function useImage(props: IProps) {

    const imageStyle = computed((): CSSProperties => ({

        objectFit: props.fit || 'cover',

        borderRadius: '22px', // Match container's border radius

    }));



    return {

        imageStyle

    };

}