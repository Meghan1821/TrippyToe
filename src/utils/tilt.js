/** Spread onto a card's button: its `.tilt` child leans towards the mouse. Touch leaves it flat. */
const clear = (e) => ['--tilt-x', '--tilt-y'].forEach(name => e.currentTarget.style.removeProperty(name));

export const tilt = {
  onPointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    const { style } = e.currentTarget;
    style.setProperty('--tilt-x', `${(0.5 - y) * 14}deg`);
    style.setProperty('--tilt-y', `${(x - 0.5) * 18}deg`);
    style.setProperty('--shine-x', `${x * 100}%`);
    style.setProperty('--shine-y', `${y * 100}%`);
  },
  onPointerLeave: clear,
};
