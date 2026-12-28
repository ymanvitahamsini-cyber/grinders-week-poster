const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", function () {
    const poster = document.querySelector(".poster");

    html2canvas(poster, {
        scale: 2,
        backgroundColor: "#101e30"
    }).then(function (canvas) {
        const link = document.createElement("a");
        link.download = "Grinders-Week-Poster.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
});
const newYearBtn = document.getElementById("newYearBtn");
const newYearOverlay = document.getElementById("newYearOverlay");
const closeNewYear = document.getElementById("closeNewYear");

newYearBtn.addEventListener("click", function () {
    newYearOverlay.style.display = "flex";
});

closeNewYear.addEventListener("click", function () {
    newYearOverlay.style.display = "none";
});
const fireworksCanvas = document.getElementById("fireworksCanvas");
const fireworksCtx = fireworksCanvas.getContext("2d");

let fireworks = [];
let fireworksAnimation;

function resizeFireworksCanvas() {
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
}

resizeFireworksCanvas();
window.addEventListener("resize", resizeFireworksCanvas);

function createFirework() {
    const x = Math.random() * fireworksCanvas.width;
    const y = Math.random() * fireworksCanvas.height * 0.6;
    const colors = ["#27e07a", "#ffffff", "#ffd700", "#00d9ff", "#ff4d6d"];

    for (let i = 0; i < 60; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        fireworks.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function animateFireworks() {
    fireworksCtx.clearRect(
        0, 0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );

    if (Math.random() < 0.05) {
        createFirework();
    }

    fireworks.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.03;
        particle.life--;

        fireworksCtx.globalAlpha = particle.life / 100;
        fireworksCtx.fillStyle = particle.color;
        fireworksCtx.beginPath();
        fireworksCtx.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
        fireworksCtx.fill();

        if (particle.life <= 0) {
            fireworks.splice(index, 1);
        }
    });

    confetti.forEach(piece => {
        piece.y += piece.speed;
        piece.rotation += 3;

        if (piece.y > window.innerHeight) {
            piece.y = -20;
            piece.x = Math.random() * window.innerWidth;
        }

        fireworksCtx.save();
        fireworksCtx.translate(piece.x, piece.y);
        fireworksCtx.rotate(piece.rotation * Math.PI / 180);
        fireworksCtx.fillStyle = piece.color;
        fireworksCtx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size
        );
        fireworksCtx.restore();
    });

    fireworksCtx.globalAlpha = 1;

    fireworksAnimation = requestAnimationFrame(animateFireworks);
}
    
newYearBtn.addEventListener("click", function () {
    fireworks = [];
    cancelAnimationFrame(fireworksAnimation);

    createConfetti();
    animateFireworks();
});

closeNewYear.addEventListener("click", function () {
    cancelAnimationFrame(fireworksAnimation);
    fireworks = [];
    confetti = [];
    fireworksCtx.clearRect(
        0, 0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );
});
let confetti = [];

function createConfetti() {
    confetti = [];

    const colors = ["#27e07a", "#ffd700", "#ffffff", "#00d9ff", "#ff4d6d"];

    for (let i = 0; i < 120; i++) {
        confetti.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * -window.innerHeight,
            size: Math.random() * 8 + 4,
            speed: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360
        });
    }
}

function animateConfetti() {
    confetti.forEach(piece => {
        piece.y += piece.speed;
        piece.rotation += 3;

        if (piece.y > window.innerHeight) {
            piece.y = -20;
            piece.x = Math.random() * window.innerWidth;
        }

        fireworksCtx.save();
        fireworksCtx.translate(piece.x, piece.y);
        fireworksCtx.rotate(piece.rotation * Math.PI / 180);
        fireworksCtx.fillStyle = piece.color;
        fireworksCtx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
        fireworksCtx.restore();
    });

    requestAnimationFrame(animateConfetti);
}
const particleContainer = document.getElementById("particles");

function createParticle() {
    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (Math.random() * 6 + 5) + "s";
    particle.style.animationDelay = Math.random() * 2 + "s";

    const size = Math.random() * 5 + 3;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particleContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 12000);
}

setInterval(createParticle, 300);