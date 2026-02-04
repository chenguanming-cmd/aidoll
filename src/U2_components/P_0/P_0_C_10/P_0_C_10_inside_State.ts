import { reactive } from 'vue';



export interface IState {

  isLoading: boolean;

}



export const state: IState = reactive({

  isLoading: false,

});