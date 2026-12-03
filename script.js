
/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    // Show or hide the navigation menu
    navLinks.classList.toggle("active");

    // Update accessibility information
    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change the menu icon
    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close the mobile menu after clicking a navigation link

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =========================================
   2. SCROLL REVEAL ANIMATIONS
========================================= */

// Select elements that should animate when entering the screen

const revealElements = document.querySelectorAll(
    ".section-heading, .about-text, .detail-card, " +
    ".skill-card, .project-card, .timeline-item, " +
    ".achievement-card, .publication-card, .contact-content"
);

// Add the reveal class to each selected element

revealElements.forEach(element => {

    element.classList.add("reveal");

});


// Check whether the browser supports Intersection Observer

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                // Display the element with animation
                entry.target.classList.add("visible");

                // Stop observing after it becomes visible
                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.15

    });


    // Observe every selected element

    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    // Fallback for older browsers

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* =========================================
   3. ACTIVE NAVIGATION HIGHLIGHT
========================================= */

// Get all sections that have an ID

const pageSections = document.querySelectorAll("main section[id]");


// Highlight the corresponding navigation link

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentSection = entry.target.id;

            navigationItems.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentSection}`) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {

    rootMargin: "-30% 0px -60% 0px"

});


// Observe all page sections

pageSections.forEach(section => {

    sectionObserver.observe(section);

});


/* =========================================
   4. AUTOMATIC COPYRIGHT YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* =========================================
   5. NAVBAR SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 25px rgba(0, 0, 0, 0.25)";

    } else {

        header.style.boxShadow = "none";

    }

});


/* =========================================
   6. CLOSE MOBILE MENU ON RESIZE
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


console.log("Shayden's Portfolio Loaded Successfully!");
