const mask = document.getElementById('mask');

let dragging = false;


function moveLight(x, y) {

    mask.style.background = `
    radial-gradient(circle at ${x}px ${y}px,
    transparent 70px, rgba(0,0,0,0.96) 90px)
  `;
}


window.addEventListener('pointerdown', (e) => {
    dragging = true;
    moveLight(e.clientX, e.clientY);
}, { passive: false });

window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    moveLight(e.clientX, e.clientY);
}, { passive: false });


window.addEventListener('pointerup', () => {
    dragging = false;
});
window.addEventListener('pointercancel', () => {
    dragging = false;
});
