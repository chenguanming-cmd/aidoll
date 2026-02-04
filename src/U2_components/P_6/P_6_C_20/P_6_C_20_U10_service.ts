export function serviceChatInteraction(payload: any) {
  // Interface for the ChatInteraction backend service
  // console.log('Interacting with chat service:', payload);
  return Promise.resolve({ success: true, data: 'Message sent' });
}