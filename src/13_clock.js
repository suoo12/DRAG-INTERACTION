const hand = document.getElementById('hand');
const clock = document.getElementById('clock');

let dragging = false;

function rotateTo(x, y) {
    const rect = clock.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;

    const deg = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    hand.style.transform = `rotate(${deg}deg)`;
}


hand.ontouchstart = (e) => { dragging = true; };
hand.ontouchmove = (e) => {
    if (!dragging) return;
    e.preventDefault();
    const t = e.touches[0];
    rotateTo(t.clientX, t.clientY);
};
hand.ontouchend = () => { dragging = false; };


hand.onmousedown = () => { dragging = true; };
document.onmousemove = (e) => {
    if (!dragging) return;
    rotateTo(e.clientX, e.clientY);
};
document.onmouseup = () => { dragging = false; };