import { reactive } from 'vue';



export interface IState {

  hasError: boolean;

}



export const state: IState = reactive({

  hasError: false,

});