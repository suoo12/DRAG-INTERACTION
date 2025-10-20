const apples = document.querySelectorAll('.apple');

function makeDraggable(el) {
    let dragging = false;
    let startX = 0, startY = 0;
    let startLeft = 0, startTop = 0;


    el.addEventListener('pointerdown', (e) => {
        dragging = true;
        el.setPointerCapture(e.pointerId);

        startX = e.clientX;
        startY = e.clientY;


        const r = el.getBoundingClientRect();
        startLeft = r.left;
        startTop = r.top;

        el.style.opacity = 0.9;
    });


    el.addEventListener('pointermove', (e) => {
        if (!dragging) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;


        let newLeft = startLeft + dx;
        let newTop = startTop + dy;


        const r = el.getBoundingClientRect();
        const maxLeft = window.innerWidth - r.width;
        const maxTop = window.innerHeight - r.height;
        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(0, Math.min(newTop, maxTop));

        el.style.left = newLeft + 'px';
        el.style.top = newTop + 'px';
    });


    el.addEventListener('pointerup', () => {
        dragging = false;
        el.style.opacity = 1;
    });
    el.addEventListener('pointercancel', () => {
        dragging = false;
        el.style.opacity = 1;
    });
}


apples.forEach(makeDraggable);






