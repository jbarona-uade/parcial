document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("themeToggle");

    if (toggle) {
        toggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-theme");
        });
    }

    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const fullNameInput = document.getElementById("fullName");
        const emailInput = document.getElementById("email");
        const commentsInput = document.getElementById("comments");

        const fullName = fullNameInput.value.trim();
        const email = emailInput.value.trim();
        const comments = commentsInput.value.trim();

        let ok = true;
        const messages = [];

        const parts = fullName.split(" ");
        if (parts.length < 2) {
            ok = false;
            messages.push("El nombre completo debe tener al menos nombre y apellido.");
        }

        if (!email.includes("@")) {
            ok = false;
            messages.push("El email debe contener '@'.");
        }

        if (comments.length === 0) {
            ok = false;
            messages.push("Los comentarios no pueden estar vacios.");
        }

        if (!ok) {
            alert(messages.join("\n"));
            return;
        }

        alert("Formulario enviado correctamente.");
        form.reset();
    });
});
