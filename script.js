
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuBtn.textContent = nav.classList.contains("active")
        ? "✕"
        : "☰";
});

// CLOSE MENU AFTER CLICK

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// CAR DETAILS BUTTONS

const detailsButtons = document.querySelectorAll(".details-btn");

detailsButtons.forEach(button => {
    button.addEventListener("click", () => {
        const carName = button.dataset.car;

        alert(
            `Ты выбрал: ${carName}\n\nСпасибо за интерес к автомобилю!`
        );
    });
});

// CONTACT FORM

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Заполни все поля!";
        return;
    }

    formStatus.textContent =
        `Спасибо, ${name}! Твоё сообщение принято в демо-режиме.`;

    contactForm.reset();
});
