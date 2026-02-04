import { reactive, toRefs } from 'vue';



interface IState {

  // This container component is mainly for layout and doesn't have complex internal state.

  // Visibility or other container-specific states could be added here.

  isVisible: boolean;

}



const state = reactive<IState>({

  isVisible: true,

});



export function useState() {

  return {

    ...toRefs(state),

  };

}