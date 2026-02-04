import { ref } from 'vue';



const hasCopied = ref(false);



export function useCopyState() {

    const setHasCopied = (value: boolean) => {

        hasCopied.value = value;

    };

    

    return {

        hasCopied,

        setHasCopied,

    };

}