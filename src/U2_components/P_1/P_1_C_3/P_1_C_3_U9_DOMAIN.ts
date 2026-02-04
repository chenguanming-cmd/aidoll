type Cb = (data?: any) => void;

const notificationListeners: Cb[] = [];

export function onNotification(callback: Cb) {
  notificationListeners.push(callback);
}

export function triggerNotification(data?: any) {
  notificationListeners.forEach(cb => cb(data));
}