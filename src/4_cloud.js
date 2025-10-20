const frame = document.getElementById('frame');
const clouds = frame.querySelectorAll('.cloud');
const result = document.getElementById('result');
let leftCount = clouds.length;


clouds.forEach((el) => makeDraggable(el));

function makeDraggable(el) {
    let dragging = false;
    let startX = 0, startY = 0;
    let startL = 0, startT = 0;


    function begin(x, y) {
        dragging = true;


        const fr = frame.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        startL = r.left - fr.left;
        startT = r.top - fr.top;
        startX = x;
        startY = y;

        el.style.opacity = .9;
        el.style.transform = 'scale(1.05)';
    }


    function move(x, y) {
        if (!dragging) return;

        const dx = x - startX;
        const dy = y - startY;


        const newL = startL + dx;
        const newT = startT + dy;
        el.style.left = newL + 'px';
        el.style.top = newT + 'px';


        const fr = frame.getBoundingClientRect();
        const r = el.getBoundingClientRect();


        const M = 20;
        const out =
            r.right < fr.left - M ||
            r.left > fr.right + M ||
            r.bottom < fr.top - M ||
            r.top > fr.bottom + M;

        if (out && el.parentNode) {
            el.remove();
            leftCount--;
            if (leftCount <= 0) {
                result.classList.add('show');
            }
            dragging = false;
        }
    }

    function end() {
        dragging = false;
        el.style.opacity = 1;
        el.style.transform = 'scale(1)';
    }

    el.ontouchstart = (e) => {
        const t = e.touches[0];
        begin(t.clientX, t.clientY);
    };
    el.ontouchmove = (e) => {
        if (!dragging) return;
        e.preventDefault();
        const t = e.touches[0];
        move(t.clientX, t.clientY);
    };
    el.ontouchend = end;

    el.onmousedown = (e) => {
        begin(e.clientX, e.clientY);

        const moveH = (e2) => move(e2.clientX, e2.clientY);
        const upH = () => {
            end();
            document.removeEventListener('mousemove', moveH);
            document.removeEventListener('mouseup', upH);
        };

        document.addEventListener('mousemove', moveH);
        document.addEventListener('mouseup', upH);
    };
}