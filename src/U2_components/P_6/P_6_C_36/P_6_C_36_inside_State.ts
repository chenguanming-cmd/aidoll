import { reactive } from 'vue';



export interface IState {}



export function useState(): IState {

  return reactive({});

}