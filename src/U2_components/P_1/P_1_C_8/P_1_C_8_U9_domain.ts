type Cb = (data: any) => void;
const userUpdateListeners: Cb[] = [];

export function onUserUpdate(callback: Cb) {
  userUpdateListeners.push(callback);
}

export function triggerUserUpdate(data: any) {
  userUpdateListeners.forEach(cb => cb(data));
}