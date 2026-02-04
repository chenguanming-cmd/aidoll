import { reactive } from 'vue';

export function useElementStyles() {
    const elementStyles = reactive({
        P_3_E_33: {
            position: 'absolute' as const,
            left: '0px',
            top: '0px',
            width: '440px',
            height: '956px',
            background: 'radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0) 50%, rgba(104, 41, 88, 0.5) 100%)',
            zIndex: 3,
            pointerEvents: 'none' as const,
        },
    });

    return { elementStyles };
}