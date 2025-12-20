// keyState.ts
const pressedKeys = new Set<string>();

export const isKeyPressed = (key: string) => pressedKeys.has(key.toLowerCase());

window.addEventListener('keydown', (e) => {
  pressedKeys.add(e.key.toLowerCase());
  if (['w','a','d', 's', 'arrowup', 'arrowdown'].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }
});

window.addEventListener('keyup', (e) => {
  pressedKeys.delete(e.key.toLowerCase());
});
