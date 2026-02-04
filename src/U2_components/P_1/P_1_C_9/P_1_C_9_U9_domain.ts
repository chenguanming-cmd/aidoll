type Cb = (data: any) => void;
const userUpdateListeners: Cb[] = [];

export function onUserDataUpdate(callback: Cb) {
  userUpdateListeners.push(callback);
}

export function triggerUserDataUpdate(data: any) {
  userUpdateListeners.forEach(cb => cb(data));
}