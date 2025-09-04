// src/lib/utils.js
// Grab-bag of small pure helpers
// Why: isolate generic logic (shuffle/id/decoding) for testability and reuse.
export function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function decodeUrl3986(str) {
  try {
    return decodeURIComponent(str);
  } catch (e) {
    return str;
  }
}

export function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 9);
}
