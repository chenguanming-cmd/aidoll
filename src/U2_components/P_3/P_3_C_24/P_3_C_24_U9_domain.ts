import { SubmitPlayerChoice } from './P_3_C_24_U10_service';

export function useInteraction() {
  const submitChoice = (optionId: string | number) => {
    return SubmitPlayerChoice({ choiceId: optionId });
  };

  return {
    submitChoice,
  };
}