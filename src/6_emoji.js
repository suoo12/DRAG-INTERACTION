const face = document.getElementById('face');
let touching = false;


const emotions = ['😄', '😀', '😅', '😟', '☹️', '😫', '😠', '😡'];
let index = 0;


function changeFace() {
    index = (index + 1) % emotions.length;
    face.textContent = emotions[index];
    face.style.transform = 'scale(1.2)';
    setTimeout(() => (face.style.transform = 'scale(1)'), 150);
}

face.ontouchstart = () => {
    touching = true;
    changeFace();
};
face.ontouchmove = (e) => {
    if (!touching) return;
    e.preventDefault();
    changeFace();
};
face.ontouchend = () => {
    touching = false;
};


face.onmousedown = () => {
    touching = true;
    changeFace();
};

document.onmousemove = () => {
    if (!touching) return;
    changeFace();
};

document.onmouseup = () => {
    touching = false;
};



