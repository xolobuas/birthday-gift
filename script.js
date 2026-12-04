
const slides = document.querySelectorAll(".slide");
const counter = document.getElementById("counter");

let currentSlide = 0;
let autoPlay;

// Move to the next slide
function nextSlide() {
    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide();
    launchConfetti();
}

// Display current slide
function showSlide() {
    slides[currentSlide].classList.add("active");

    counter.textContent =
        `${currentSlide + 1} / ${slides.length}`;
}

// Restart the celebration
function restart() {
    slides[currentSlide].classList.remove("active");

    currentSlide = 0;

    showSlide();
    launchConfetti();
}

// Automatically change slides every 7 seconds
function startAutoPlay() {
    clearInterval(autoPlay);

    autoPlay = setInterval(() => {
        nextSlide();
    }, 7000);
}

startAutoPlay();

// Confetti animation
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let pieces = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti() {
    for (let i = 0; i < 120; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: -20,
            size: Math.random() * 8 + 4,
            speed: Math.random() * 4 + 2,
            angle: Math.random() * 360,
            color: [
                "#ff4f9a",
                "#ffd700",
                "#ffffff",
                "#ff85b9",
                "#b76cff"
            ][Math.floor(Math.random() * 5)]
        });
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((piece, index) => {
        piece.y += piece.speed;
        piece.x += Math.sin(piece.angle) * 2;
        piece.angle += 0.03;

        ctx.fillStyle = piece.color;
        ctx.fillRect(
            piece.x,
            piece.y,
            piece.size,
            piece.size
        );

        if (piece.y > canvas.height) {
            pieces.splice(index, 1);
        }
    });

    requestAnimationFrame(animateConfetti);
}

animateConfetti();

// Initial birthday celebration
launchConfetti();
