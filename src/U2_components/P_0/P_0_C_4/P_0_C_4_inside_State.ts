import { reactive } from 'vue';



export interface IState {

  isCountingDown: boolean;

  currentSeconds: number;

}



export const state: IState = reactive({

  isCountingDown: false,

  currentSeconds: 0,

});