const stage = document.getElementById('stage');
const bucket = document.getElementById('bucket');
document.querySelectorAll('.ball').forEach(makeDraggable);

function makeDraggable(el) {
    let dragging = false, startX = 0, startY = 0, startL = 0, startT = 0;

    function begin(x, y) {
        dragging = true;
        const r = el.getBoundingClientRect();
        const fr = stage.getBoundingClientRect();
        startL = r.left - fr.left;
        startT = r.top - fr.top;
        startX = x; startY = y;
    }
    function move(x, y) {
        if (!dragging) return;
        const fr = stage.getBoundingClientRect();
        const newL = startL + (x - startX);
        const newT = startT + (y - startY);
        el.style.left = newL + 'px';
        el.style.top = newT + 'px';


        const br = bucket.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        const hit = !(er.right < br.left || er.left > br.right || er.bottom < br.top || er.top > br.bottom);
        if (hit) {
            bucket.style.background = el.dataset.color || '#fff';


        }
    }
    function end() { dragging = false; }


    el.ontouchstart = (e) => { const t = e.touches[0]; begin(t.clientX, t.clientY); };
    el.ontouchmove = (e) => { if (!dragging) return; e.preventDefault(); const t = e.touches[0]; move(t.clientX, t.clientY); };
    el.ontouchend = end;


    el.onmousedown = (e) => {
        begin(e.clientX, e.clientY);
        const mv = (ev) => move(ev.clientX, ev.clientY);
        const up = () => { end(); document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); };
        document.addEventListener('mousemove', mv);
        document.addEventListener('mouseup', up);
    };
}