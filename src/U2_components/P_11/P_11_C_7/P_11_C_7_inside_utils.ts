import { reactive, CSSProperties } from 'vue';



const keyframes = `

  @keyframes sticker-animation {

    0% { opacity: 0; transform: scale(0.5); }

    20% { opacity: 1; transform: scale(1.1); }

    40% { opacity: 1; transform: scale(1); }

    80% { opacity: 1; transform: scale(1); }

    100% { opacity: 0; transform: scale(1.2); }

  }

`;



if (typeof document !== 'undefined') {

  const styleSheet = document.createElement("style");

  styleSheet.innerText = keyframes;

  document.head.appendChild(styleSheet);

}



export function useAnimation() {

  const animationStyle = reactive<CSSProperties>({

    animation: 'sticker-animation 2s ease-in-out forwards',

    maxWidth: '80%',

    maxHeight: '80%',

    objectFit: 'contain',

  });



  return {

    animationStyle,

  };

}