// ASTROCRAFT55555
// Sequential Opening + Scroll Reveal

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    // Automatic copyright year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Detect reduced motion preference
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Opening animation sequence
    const introItems = document.querySelectorAll(".intro-item");
    const introIcons = document.querySelectorAll(".intro-icon");

    if (!reduceMotion) {

        introItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 180}ms`;
        });

        introIcons.forEach((icon, index) => {
            icon.style.animationDelay =
                `${850 + index * 180}ms`;
        });

    }

    // Scroll reveal
    const revealItems = document.querySelectorAll(".reveal");

    if (reduceMotion ||
        !("IntersectionObserver" in window)) {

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

    console.log("Welc
                ome to AstroCraft!");
});
