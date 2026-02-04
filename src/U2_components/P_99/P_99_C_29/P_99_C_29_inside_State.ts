import { reactive, toRefs } from 'vue';



interface IState {

  visible: boolean;

}



const state = reactive<IState>({

  visible: true,

});



export function useState() {

  return {

    ...toRefs(state),

  };

}