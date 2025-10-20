const bell = document.getElementById("bell");

let dragging = false;
let startX = 0;
let currentRotate = 0;


function begin(x) {
    dragging = true;
    startX = x;
}


function move(x) {
    if (!dragging) return;
    const dx = x - startX;
    currentRotate = Math.max(-25, Math.min(25, dx / 3));
    bell.style.transform = `rotate(${currentRotate}deg)`;
}


function end() {
    dragging = false;

    bell.style.transition = "transform 0.4s ease-out";
    bell.style.transform = "rotate(0deg)";
    setTimeout(() => {
        bell.style.transition = "transform 0.2s ease";
    }, 400);
}


bell.ontouchstart = (e) => begin(e.touches[0].clientX);
bell.ontouchmove = (e) => {
    e.preventDefault();
    move(e.touches[0].clientX);
};
bell.ontouchend = end;


bell.onmousedown = (e) => {
    begin(e.clientX);

    const mv = (ev) => move(ev.clientX);
    const up = () => {
        end();
        document.removeEventListener("mousemove", mv);
        document.removeEventListener("mouseup", up);
    };

    document.addEventListener("mousemove", mv);
    document.addEventListener("mouseup", up);
};