interface PlayerChoicePayload {
  choiceId: string | number;
}

export async function SubmitPlayerChoice(payload: PlayerChoicePayload) {
  console.log(`[SERVICE] Submitting player choice: ${payload.choiceId}`);
  try {
    const response = await new Promise(resolve => setTimeout(() => {
      resolve({ status: 'success', submitted: payload.choiceId });
    }, 500));
    console.log('[SERVICE] Player choice submission successful.', response);
    return response;
  } catch (error) {
    console.error('[SERVICE] Error submitting player choice:', error);
    throw error;
  }
}