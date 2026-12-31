// Saved games live in this browser.
const KEY = 'kale-my-first-games';
export function savedGames() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch { return []; }
}
// Returns false when there is no room, or saving is switched off.
export function putGames(list) {
  try {
    localStorage.setItem(KEY,JSON.stringify(list));
    return true;
  } catch { return false; }
}
