type Cb = (data?: any) => void;

const newMessageListeners: Cb[] = [];
const newAvatarListeners: Cb[] = [];

export function onNewMessage(callback: Cb) {
  newMessageListeners.push(callback);
}

export function triggerNewMessage(data?: any) {
  newMessageListeners.forEach(cb => cb(data));
}

export function onNewAvatarUnlock(callback: Cb) {
  newAvatarListeners.push(callback);
}

export function triggerNewAvatarUnlock(data?: any) {
  newAvatarListeners.forEach(cb => cb(data));
}