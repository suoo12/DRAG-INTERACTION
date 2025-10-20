const balloon = document.querySelector('.balloon');

let dragging = false;
let startY = 0;
let startTop = 0;


balloon.addEventListener('pointerdown', (e) => {
    dragging = true;
    balloon.setPointerCapture(e.pointerId);
    startY = e.clientY;
    startTop = parseInt(balloon.style.top);
});


balloon.addEventListener('pointermove', (e) => {
    if (!dragging) return;


    const dy = e.clientY - startY;
    let newTop = startTop + dy;


    const balloonHeight = balloon.getBoundingClientRect().height;
    const maxTop = window.innerHeight - balloonHeight;
    newTop = Math.max(0, Math.min(newTop, maxTop));

    balloon.style.top = newTop + 'px';


    const opacity = 1 - (newTop / maxTop);
    balloon.style.opacity = opacity;
});


balloon.addEventListener('pointerup', () => {
    dragging = false;
});
balloon.addEventListener('pointercancel', () => {
    dragging = false;
});