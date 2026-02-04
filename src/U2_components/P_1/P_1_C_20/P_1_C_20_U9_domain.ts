type Cb = (data?: any) => void;

const newActivityListeners: Cb[] = [];

export function onNewActivity(callback: Cb) {
  newActivityListeners.push(callback);
}

export function triggerNewActivity(data?: any) {
  newActivityListeners.forEach(cb => cb(data));
}