import { reactive, toRefs } from 'vue';

interface IState {
  textContent: string;
}

const state = reactive<IState>({
  textContent: 'Story',
});

export function useState() {
  return {
    ...toRefs(state),
  };
}