type Cb = () => void;
const listeners: Cb[] = [];

export function onUserDataUpdate(callback: Cb) {
  console.log('Un componente se ha suscrito a onUserDataUpdate.');
  listeners.push(callback);
}

export function triggerUserDataUpdate() {
  listeners.forEach(cb => cb());
}