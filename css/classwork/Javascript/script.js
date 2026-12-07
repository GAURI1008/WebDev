
let size = 100;
let angle = 0;
let currentShape = "square";

function showShape(type) {
    currentShape = type;
    let shape = document.getElementById("shape");

    shape.style.clipPath = "none";
    shape.style.borderRadius = "0";
    shape.style.width = size + "px";
    shape.style.height = size + "px";

    if (type === "circle") {
        shape.style.borderRadius = "50%";
    }

    if (type === "triangle") {
        shape.style.clipPath = "polygon(50% 0, 0 100%, 100% 100%)";
    }
}

function changeColor(color) {
    document.getElementById("shape").style.background = color;
}

function resizeShape(value) {
    size = Math.max(30, Math.min(200, size + value));

    let shape = document.getElementById("shape");
    shape.style.width = size + "px";
    shape.style.height = size + "px";
}

function rotateShape() {
    angle += 45;
    document.getElementById("shape").style.transform =
        `rotate(${angle}deg)`;
}

function resetShape() {
    size = 100;
    angle = 0;

    let shape = document.getElementById("shape");
    shape.style.width = "100px";
    shape.style.height = "100px";
    shape.style.background = "tomato";
    shape.style.transform = "rotate(0deg)";
    showShape("square");
}
