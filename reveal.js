// ========================================
// SCROLL-REVEAL ANIMATION
// Maps Portfolio
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const main = document.querySelector("main");

    if (!main) return;

    // Find all content cards
    function getSections() {
        return main.querySelectorAll("section");
    }

    // Display everything immediately if reduced motion is preferred
    if (prefersReducedMotion) {
        getSections().forEach(section => {
            section.classList.add("is-visible");
        });
        return;
    }

    // Enable the reveal animation styling
    document.documentElement.classList.add("reveal-ready");

    // Watch sections as they enter the screen
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    // Stop watching after the card appears
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    // Observe all existing cards
    function observeSections() {
        getSections().forEach(section => {

            if (!section.classList.contains("is-visible")) {
                revealObserver.observe(section);
            }

        });
    }

    observeSections();

    // Also detect cards added dynamically
    const contentObserver = new MutationObserver(() => {
        observeSections();
    });

    contentObserver.observe(main, {
        childList: true,
        subtree: true
    });

});
