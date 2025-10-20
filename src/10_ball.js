const ball = document.getElementById('ball');
const ground = document.getElementById('ground');

let groundTop = 0;
let dragging = false;
let startY = 0;
let startTop = 0;


function computeGroundTop() {
    const gr = ground.getBoundingClientRect();
    const size = ball.offsetHeight;
    groundTop = Math.max(0, gr.top - size);
    ball.style.top = groundTop + 'px';
}
window.addEventListener('resize', computeGroundTop);
window.addEventListener('load', computeGroundTop);


function drop() {
    let y = parseFloat(ball.style.top) || 0;
    const end = groundTop;
    const speed = 5;

    function step() {
        y += speed;
        if (y >= end) {
            y = end;
            ball.style.top = y + 'px';
            return;
        }
        ball.style.top = y + 'px';
        requestAnimationFrame(step);
    }
    step();
}


function begin(y) {
    dragging = true;
    startY = y;
    startTop = parseFloat(ball.style.top) || groundTop;
}

function move(y) {
    if (!dragging) return;
    let newTop = startTop + (y - startY);
    newTop = Math.max(0, Math.min(groundTop, newTop));
    ball.style.top = newTop + 'px';
}

function end() {
    if (!dragging) return;
    dragging = false;
    const currentTop = parseFloat(ball.style.top) || 0;
    if (currentTop < groundTop) drop();
}


ball.ontouchstart = (e) => begin(e.touches[0].clientY);
ball.ontouchmove = (e) => {
    if (!dragging) return;
    e.preventDefault();
    move(e.touches[0].clientY);
};
ball.ontouchend = end;


ball.onmousedown = (e) => {
    begin(e.clientY);
    const mv = (ev) => move(ev.clientY);
    const up = () => {
        end();
        document.removeEventListener('mousemove', mv);
        document.removeEventListener('mouseup', up);
    };
    document.addEventListener('mousemove', mv);
    document.addEventListener('mouseup', up);
};
