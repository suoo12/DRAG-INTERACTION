const canvas = document.getElementById('canvas');
let drawing = false;


function addDot(x, y) {
    const d = document.createElement('div');
    d.className = 'dot';
    d.style.left = (x - 4) + 'px';
    d.style.top = (y - 4) + 'px';
    canvas.appendChild(d);
}

canvas.ontouchstart = (e) => {
    drawing = true;
    const t = e.touches[0];
    addDot(t.clientX, t.clientY);
};

canvas.ontouchmove = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const t = e.touches[0];
    addDot(t.clientX, t.clientY);
};

canvas.ontouchend = () => {
    drawing = false;
};


canvas.onmousedown = (e) => {
    drawing = true;
    addDot(e.clientX, e.clientY);

    const moveH = (e2) => {
        if (!drawing) return;
        addDot(e2.clientX, e2.clientY);
    };
    const upH = () => {
        drawing = false;
        document.removeEventListener('mousemove', moveH);
        document.removeEventListener('mouseup', upH);
    };

    document.addEventListener('mousemove', moveH);
    document.addEventListener('mouseup', upH);
};
