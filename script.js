
const canvas = document.getElementById("krishnaCanvas");
const ctx = canvas.getContext("2d");

const startBtn = document.getElementById("startBtn");

const W = 600;
const H = 600;

canvas.width = W;
canvas.height = H;

let progress = 0;
let animationStarted = false;

// Drawing paths
const paths = [

    // Face outline
    [
        [300, 145],
        [250, 155],
        [215, 190],
        [195, 245],
        [205, 310],
        [235, 360],
        [275, 390],
        [320, 390],
        [365, 360],
        [395, 310],
        [405, 245],
        [385, 190],
        [350, 155],
        [300, 145]
    ],

    // Left eyebrow
    [
        [235, 235],
        [250, 220],
        [275, 225]
    ],

    // Right eyebrow
    [
        [325, 225],
        [350, 220],
        [365, 235]
    ],

    // Left eye
    [
        [230, 255],
        [250, 245],
        [275, 255],
        [250, 265],
        [230, 255]
    ],

    // Right eye
    [
        [325, 255],
        [350, 245],
        [370, 255],
        [350, 265],
        [325, 255]
    ],

    // Nose
    [
        [300, 265],
        [290, 305],
        [305, 315]
    ],

    // Lips
    [
        [270, 335],
        [300, 345],
        [330, 335]
    ],

    // Hair left
    [
        [220, 190],
        [195, 165],
        [215, 125],
        [260, 115]
    ],

    // Hair right
    [
        [380, 190],
        [405, 165],
        [385, 125],
        [340, 115]
    ]
];

function drawPath(points, amount) {

    const total = points.length - 1;

    const completed = Math.floor(total * amount);

    ctx.beginPath();

    ctx.moveTo(points[0][0], points[0][1]);

    for (let i = 1; i <= completed; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
    }

    if (completed < total) {

        const fraction = total * amount - completed;

        const x =
            points[completed][0] +
            (points[completed + 1][0] -
            points[completed][0]) * fraction;

        const y =
            points[completed][1] +
            (points[completed + 1][1] -
            points[completed][1]) * fraction;

        ctx.lineTo(x, y);
    }

    ctx.strokeStyle = "#ffd77a";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.shadowColor = "#ffb52e";
    ctx.shadowBlur = 18;

    ctx.stroke();

    ctx.shadowBlur = 0;
}

function animate() {

    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = "#071326";
    ctx.fillRect(0, 0, W, H);

    // Draw each path gradually
    const visiblePaths = Math.floor(progress);

    for (let i = 0; i < visiblePaths; i++) {
        drawPath(paths[i], 1);
    }

    if (visiblePaths < paths.length) {
        drawPath(
            paths[visiblePaths],
            progress - visiblePaths
        );
    }

    if (progress < paths.length) {
        progress += 0.012;
        requestAnimationFrame(animate);
    }
}

startBtn.addEventListener("click", () => {

    if (animationStarted) {
        progress = 0;
    }

    animationStarted = true;
    progress = 0;

    animate();

});
             
