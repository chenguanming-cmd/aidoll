import { ref } from 'vue';

export function useControl() {
  // Placeholder text for the branch question (Element P_3_E_25)
  const questionText = ref('你接下来打算怎么做？');

  return {
    questionText,
  };
}