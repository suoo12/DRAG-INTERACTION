const text = document.getElementById('text');
const slider = document.getElementById('slider');

slider.addEventListener('input', () => {
    const val = slider.value;
    const brightness = val / 100;

    const colorVal = Math.floor(100 + brightness * 155);
    text.style.color = `rgb(${colorVal}, ${colorVal}, ${colorVal})`;


    const glow = brightness * 40;
    text.style.textShadow = `0 0 ${glow}px rgba(255,255,180,${brightness})`;


    document.body.style.backgroundColor = `rgb(${20 + val / 5}, ${20 + val / 8}, ${20 + val / 10})`;
});