// Testimonial Slider

const testimonials = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

function showTestimonial(index) {

    testimonials.forEach((testimonial) => {
        testimonial.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active-dot");
    });

    testimonials[index].classList.add("active");
    dots[index].classList.add("active-dot");

    currentIndex = index;
}

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showTestimonial(index);
    });
});

// Automatically change testimonial
setInterval(() => {

    let nextIndex = (currentIndex + 1) % testimonials.length;

    showTestimonial(nextIndex);

}, 4000);


// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Close menu after clicking a link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});
// Scroll Animation

const animatedElements = document.querySelectorAll(
    ".section-heading, .destination-card, .adventure-card, .package-card, .feature-card, .gallery-item, .testimonial-card"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });
    },
    {
        threshold: 0.15
    }
);

animatedElements.forEach((element) => {
    observer.observe(element);
});
// Statistics Counter

const counters = document.querySelectorAll(".counter");

const startCounter = (counter) => {

    const target = Number(counter.dataset.target);
    let current = 0;

    const increment = target / 100;

    const updateCounter = () => {

        current += increment;

        if (current < target) {
            counter.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target.toLocaleString();
        }
    };

    updateCounter();
};

const statsObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                counters.forEach((counter) => {
                    startCounter(counter);
                });

                observer.disconnect();
            }

        });

    },
    {
        threshold: 0.5
    }
);

const statsSection = document.querySelector(".stats");

if (statsSection) {
    statsObserver.observe(statsSection);
}
// Fixed Navbar Scroll Effect

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});