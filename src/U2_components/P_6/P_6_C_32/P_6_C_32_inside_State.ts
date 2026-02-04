import { reactive } from 'vue';



export interface IState {

  selectedGiftId: string | null;

}



export function useState(): IState {

  return reactive({

    selectedGiftId: null,

  });

}