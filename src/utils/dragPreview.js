export function createDragPreview(element, { clientX, clientY }) {
  const { left, top, width } = element.getBoundingClientRect();
  const offset = { x: clientX - left, y: clientY - top };
  const preview = element.cloneNode(true);

  Object.assign(preview.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: `${width}px`,
    margin: "0",
    opacity: "0.8",
    pointerEvents: "none",
    zIndex: "1000",
    boxShadow: "var(--shadow-md)",
  });

  const move = (x, y) => {
    preview.style.transform = `translate(${x - offset.x}px, ${y - offset.y}px)`;
  };

  move(clientX, clientY);
  document.body.appendChild(preview);

  return { move, remove: () => preview.remove() };
}
