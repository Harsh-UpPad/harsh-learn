const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }
});


const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.innerHTML = "☰";
    });
});

navigationItems.forEach(function (link) {
    link.addEventListener("click", function () {

        navigationItems.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all fields.";

        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";

        return;
    }

    // Display success message
    formMessage.style.color = "green";
    formMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    // Clear form fields
    contactForm.reset();

});

const revealElements = document.querySelectorAll(
    ".feature-card, .course-card, .blog-card"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});