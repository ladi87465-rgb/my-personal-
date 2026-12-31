// ===============================
// 1. WELCOME SURPRISE
// ===============================

function showSurprise() {
    alert("Happy New Year Meri Jaan ❤️👻🤣");
}


// ===============================
// 2. GOLDEN HEARTS EFFECT
// ===============================

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "♡";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px";
    heart.style.color = "#e8c66a";
    heart.style.fontSize = "25px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.animation = "fall 5s linear";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 700);


// ===============================
// 3. CONSOLE MESSAGE
// ===============================

console.log("A Special Surprise For You ❤️");


// ===============================
// 4. PICTURE CAROUSEL
// ===============================

const pictures = [
    "images/mine1.jpeg",
    "images/mine3.jpeg",
    "images/mine4.jpeg",
    "images/5mine.jpeg"
];

let currentSlide = 0;

function showSlide() {
    const slide = document.getElementById("slide");

    if (slide) {
        slide.src = pictures[currentSlide];
    }
}

function changeSlide(direction) {

    currentSlide += direction;

    if (currentSlide >= pictures.length) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = pictures.length - 1;
    }

    showSlide();
}


// First picture load
document.addEventListener("DOMContentLoaded", function() {
    showSlide();
});


// Automatic picture changing
setInterval(function() {

    if (document.getElementById("slide")) {
        changeSlide(1);
    }

}, 4000);


// ===============================
// 5. FALLING GOLDEN STARS
// ===============================

function createStar() {

    const star = document.createElement("div");

    star.className = "star";
    star.innerHTML = "✦";

    star.style.left = Math.random() * 100 + "vw";
    star.style.fontSize = (10 + Math.random() * 15) + "px";
    star.style.animationDuration = (3 + Math.random() * 4) + "s";

    document.body.appendChild(star);

    setTimeout(function() {
        star.remove();
    }, 7000);
}

setInterval(createStar, 400);