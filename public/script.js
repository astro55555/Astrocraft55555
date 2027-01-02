// ASTROCRAFT55555
// Opening Animation + Scroll Reveal

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    // COPYRIGHT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // OPENING ANIMATION
    const introItems = document.querySelectorAll(".intro-item");
    const introIcons = document.querySelectorAll(".intro-icon");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduceMotion) {

        // Profile, name and descriptions
        introItems.forEach((item, index) => {

            item.style.animationDelay =
                `${index * 180}ms`;

        });

        // Social icons appear after profile text
        introIcons.forEach((icon, index) => {

            icon.style.animationDelay =
                `${850 + index * 180}ms`;

        });

    }


    // SCROLL REVEAL
    const revealItems = document.querySelectorAll(".reveal");

    if (
        reduceMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealItems.forEach(item => {
            item.classList.add("show");
        });

    } else {

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -25px 0px"
            }

        );

        revealItems.forEach(item => {
            observer.observe(item);
        });

    }

    console.
        log("Welcome to AstroCraft!");

});
