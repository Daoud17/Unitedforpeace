// HAMBURGER MENU

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {

    hamburger.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });

}

// CLOSE MENU WHEN CLICKING LINKS

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

}

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

}

// AUTO SLIDE EVERY 4 SECONDS

setInterval(nextSlide, 4000);

// DOT CLICK

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentSlide = index;

        showSlide(currentSlide);

    });

});

// CONTACT FORM

const messageForm = document.getElementById("message-form");
const successMessage = document.getElementById("success-message");

if (messageForm) {

    messageForm.addEventListener("submit", function (e) {

        e.preventDefault();

        successMessage.classList.add("show");

        messageForm.reset();

        setTimeout(() => {

            successMessage.classList.remove("show");

        }, 4000);

    });

}

// PROJECT TOGGLE

const projectButtons = document.querySelectorAll(".project-toggle");

projectButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const hiddenContent =
            button.parentElement.querySelector(".project-hidden");

        hiddenContent.classList.toggle("active");

        if (hiddenContent.classList.contains("active")) {

            button.innerHTML = "−";

        } else {

            button.innerHTML = "+";

        }

    });

});


// WORK TABS

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const target = button.getAttribute("data-tab");

        // REMOVE ACTIVE

        tabButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        tabContents.forEach((content) => {
            content.classList.remove("active");
        });

        // ADD ACTIVE

        button.classList.add("active");

        document.getElementById(target).classList.add("active");

    });

});