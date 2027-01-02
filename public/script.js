// ASTROCRAFT WEBSITE
// Entrance Animation + Scroll Reveal

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    // AUTOMATIC COPYRIGHT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // FIND ANIMATION ELEMENTS
    const revealElements = document.querySelectorAll(".reveal");

    // FALLBACK IF INTERSECTION OBSERVER IS UNSUPPORTED
    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("show");
        });

        return;
    }

    // SCROLL REVEAL OBSERVER
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Stop observing after animation
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px"
    });

    // OBSERVE ALL ELEMENTS
    revealElements.forEach((element, index) => {

        // Small stagger between sections
        element.style.transitionDelay = `${Math.min(index * 100, 300)}ms`;

        observer.observe(element);

    });

    console.log("Welcome to AstroCraft!");
});
