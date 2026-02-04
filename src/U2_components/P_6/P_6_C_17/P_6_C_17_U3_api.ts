export const GetChatPageData = async (payload: any) => {
  console.log('API Call: GetChatPageData', payload);
  return { success: true, data: {} };
};

export const PostUserMessage = async (payload: { text: string }) => {
  console.log('API Call: PostUserMessage', payload);
  return { success: true, data: {} };
};

export const GiveCharacterGift = async (payload: any) => {
  console.log('API Call: GiveCharacterGift', payload);
  return { success: true, data: {} };
};

export const GetReplyOptions = async () => {
  console.log('API Call: GetReplyOptions');
  const actions = ['Let\'s go!', 'Tell me more.', 'What happens next?', 'I have a question.'];
  const randomAction = actions[Math.floor(Math.random() * actions.length)];
  return { success: true, data: { action: randomAction } };
};