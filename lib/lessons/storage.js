// Хранилище ответов поверх localStorage для useSyncExternalStore.
// Если запись не удалась (приватный режим, переполнение), значение остаётся в памяти до закрытия вкладки.
const listeners = new Set();
const memory = new Map();
let unavailable = false;

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readRaw(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    return window.localStorage.getItem(key);
  } catch {
    unavailable = true;
    return null;
  }
}

export function writeRaw(key, value) {
  try {
    window.localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    unavailable = true;
    memory.set(key, value);
  }
  notify();
}

export function removeRaw(key) {
  memory.delete(key);
  try {
    window.localStorage.removeItem(key);
  } catch {
    unavailable = true;
  }
  notify();
}

export function isUnavailable() {
  if (unavailable) return true;
  try {
    window.localStorage.getItem("lesson:probe");
    return false;
  } catch {
    unavailable = true;
    return true;
  }
}
