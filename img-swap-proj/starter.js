// Noah Hansel
// 4/29/2026
// JS Image Swap Project

const modelImages = ["lamb.jpg", "trespass.jpg"];

const imgElement = document.getElementById("model-frame");

const preload = new Image();
preload.src = modelImages[1]; //Points to the second image in modelImages array

imgElement.addEventListener('mouseenter', () => {
    imgElement.src = modelImages[1];
});

imgElement.addEventListener('mouseleave', () => {
    imgElement.src = modelImages[0];
});





















