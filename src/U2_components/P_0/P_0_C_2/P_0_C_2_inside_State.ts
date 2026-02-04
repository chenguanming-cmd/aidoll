import { reactive } from 'vue';



export interface IState {

  isLocallyValid: boolean;

  countdown: number; // 倒计时秒数

}



export const state: IState = reactive({

  isLocallyValid: true,

  countdown: 0,

});