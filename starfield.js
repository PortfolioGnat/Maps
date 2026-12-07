/*
 * starfield.js
 * Larger, softer stars with gentle pulsing twinkle.
 * Stars remain stationary with no connecting lines or drifting.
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

    function createStars() {
        stars = [];

        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,

                // Preserve the current star size.
                radius: Math.random() * 1.8 + 1.0,

                color: starColors[
                    Math.floor(Math.random() * starColors.length)
                ],

                // Slightly dimmer baseline brightness.
                baseOpacity: Math.random() * 0.18 + 0.42,

                // Keep noticeable but softer twinkling.
                twinkleAmount: Math.random() * 0.30 + 0.25,

                // Preserve current faster twinkling speed.
                twinkleSpeed: Math.random() * 0.0018 + 0.0009,

                phase: Math.random() * Math.PI * 2
            });
        }
    }

    function drawStar(star, time, animate) {
        let opacity = star.baseOpacity;
        let pulse = 0.5;

        if (animate) {
            pulse = (
                Math.sin(time * star.twinkleSpeed + star.phase) + 1
            ) / 2;

            opacity += pulse * star.twinkleAmount;
        }

        opacity = Math.min(opacity, 0.90);

        // Soft glow that gently expands as the star brightens.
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

        // Central star point.
        context.beginPath();
        context.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        context.fillStyle = `rgba(${star.color}, ${opacity})`;
        context.fill();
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
