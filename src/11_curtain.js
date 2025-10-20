const curtain = document.getElementById('curtain');
const stage = document.getElementById('stage');

let dragging = false;
let startX = 0;
let startLeft = 0;

function rect() { return stage.getBoundingClientRect(); }


function begin(x) {
    dragging = true;
    startX = x;
    startLeft = parseFloat(curtain.style.left) || 0;
}

function move(x) {
    if (!dragging) return;
    const st = rect();
    const max = st.width;
    const dx = x - startX;
    let newLeft = Math.min(Math.max(0, startLeft + dx), max);
    curtain.style.left = newLeft + 'px';
}

function end() { dragging = false; }


curtain.onmousedown = (e) => {
    begin(e.clientX);
    const mv = (ev) => move(ev.clientX);
    const up = () => {
        end();
        document.removeEventListener('mousemove', mv);
        document.removeEventListener('mouseup', up);
    };
    document.addEventListener('mousemove', mv);
    document.addEventListener('mouseup', up);
};


curtain.ontouchstart = (e) => begin(e.touches[0].clientX);
curtain.ontouchmove = (e) => {
    if (!dragging) return;
    e.preventDefault();
    move(e.touches[0].clientX);
};
curtain.ontouchend = end;