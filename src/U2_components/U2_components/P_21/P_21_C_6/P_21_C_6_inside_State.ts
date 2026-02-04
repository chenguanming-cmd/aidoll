// // P_21_C_6_inside_State.ts
// import { ref, reactive } from 'vue';
// import type { Note } from './P_21_C_6_inside_Obj';

// export function useGameState() {
//   const isGameRunning = ref(false);
//   const gameStartTime = ref(0);
//   const notes = reactive<Note[]>([]);
//   const elapsedTime = ref(0);
//   const showStartScreen = ref(true);
//   const startScreenText = ref('Click to Start');

//   return {
//     isGameRunning,
//     gameStartTime,
//     notes,
//     elapsedTime,
//     showStartScreen,
//     startScreenText,
//   };
// }