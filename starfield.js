/*
 * starfield.js
 * Four-point stars with soft glowing centers.
 * Stars fade out and reappear in randomized locations.
 */

(() => {
    const canvas = document.getElementById("particle-canvas");

    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars = [];
    let animationFrame = null;
    let pixelRatio = 1;

    const starCount = 115;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const starColors = [
        "255, 255, 255",
        "255, 244, 220",
        "255, 225, 175"
    ];

    function resizeCanvas() {
        pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    function randomPosition() {
        return {
            x: Math.random() * width,
            y: Math.random() * height
        };
    }

    function createStars() {
        stars = [];

        for (let i = 0; i < starCount; i++) {
            const position = randomPosition();

            stars.push({
                x: position.x,
                y: position.y,

                radius: Math.random() * 1.8 + 1.0,

                color: starColors[
                    Math.floor(Math.random() * starColors.length)
                ],

                baseOpacity: Math.random() * 0.18 + 0.42,

                twinkleAmount: Math.random() * 0.30 + 0.25,

                twinkleSpeed: Math.random() * 0.0018 + 0.0009,

                phase: Math.random() * Math.PI * 2,

                rotation: Math.random() * Math.PI,

                wasHidden: false
            });
        }
    }

    // Draw a delicate four-point star.
    function drawStarShape(star, size, rotation, opacity) {
        const innerRadius = size * 0.20;

        context.save();

        context.translate(star.x, star.y);
        context.rotate(rotation);

        context.beginPath();

        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI / 4) * i - Math.PI / 2;

            const radius = i % 2 === 0
                ? size
                : innerRadius;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            if (i === 0) {
                context.moveTo(x, y);
            } else {
                context.lineTo(x, y);
            }
        }

        context.closePath();

        context.fillStyle = `rgba(${star.color}, ${opacity})`;
        context.fill();

        context.restore();
    }

    function drawStar(star, time, animate) {
        let pulse = 0.5;

        if (animate) {
            pulse = (
                Math.sin(time * star.twinkleSpeed + star.phase) + 1
            ) / 2;
        }

        // Relocate the star when it reaches its fading-out point.
        if (animate && pulse < 0.015 && !star.wasHidden) {
            const position = randomPosition();

            star.x = position.x;
            star.y = position.y;
            star.rotation = Math.random() * Math.PI;

            star.wasHidden = true;
        }

        if (pulse > 0.12) {
            star.wasHidden = false;
        }

        // Fade smoothly between dim and bright.
        const fade = Math.pow(pulse, 1.15);

        const opacity = animate
            ? Math.min(
                (star.baseOpacity + fade * star.twinkleAmount) * fade,
                0.90
            )
            : star.baseOpacity;

        // Glow expands slightly during brighter moments.
        const glowSize = star.radius * (3.5 + pulse * 2);

        context.beginPath();

        context.arc(
            star.x,
            star.y,
            glowSize,
            0,
            Math.PI * 2
        );

        context.fillStyle = `rgba(${star.color}, ${opacity * 0.13})`;
        context.fill();

        // Four-point star with a bright central glow.
        drawStarShape(
            star,
            star.radius * 2.2,
            star.rotation,
            opacity
        );
    }

    function drawStars(time = 0, animate = true) {
        context.clearRect(0, 0, width, height);

        for (const star of stars) {
            drawStar(star, time, animate);
        }
    }

    function animate(time) {
        drawStars(time, true);

        animationFrame = window.requestAnimationFrame(animate);
    }

    function initializeStarfield() {
        if (animationFrame !== null) {
            window.cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        resizeCanvas();
        createStars();

        if (prefersReducedMotion.matches) {
            drawStars(0, false);
            return;
        }

        animationFrame = window.requestAnimationFrame(animate);
    }

    window.addEventListener("resize", initializeStarfield);

    if (typeof prefersReducedMotion.addEventListener === "function") {
        prefersReducedMotion.addEventListener(
            "change",
            initializeStarfield
        );
    }

    initializeStarfield();
})();
