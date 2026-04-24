const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const suggestionsList = document.getElementById("suggestions");

passwordInput.addEventListener("input", checkPassword);
toggleBtn.addEventListener("click", togglePassword);

function togglePassword() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show";
    }
}

function checkPassword() {
    const password = passwordInput.value;
    let score = 0;
    let suggestions = [];

    if (password.length >= 8) {
        score++;
    } else {
        suggestions.push("Use at least 8 characters.");
    }

    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one uppercase letter.");
    }

    if (/[a-z]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one lowercase letter.");
    }

    if (/[0-9]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one number.");
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one special character.");
    }

    updateUI(score, suggestions, password);
}

function updateUI(score, suggestions, password) {
    suggestionsList.innerHTML = "";

    if (password.length === 0) {
        strengthFill.style.width = "0%";
        strengthText.textContent = "Strength: -";
        return;
    }

    let width = score * 20;
    strengthFill.style.width = width + "%";

    if (score <= 2) {
        strengthFill.style.background = "#ff4d4d";
        strengthText.textContent = "Strength: Weak";
    } else if (score <= 4) {
        strengthFill.style.background = "#ffb84d";
        strengthText.textContent = "Strength: Medium";
    } else {
        strengthFill.style.background = "#4dff88";
        strengthText.textContent = "Strength: Strong";
    }

    suggestions.forEach(function(suggestion) {
        const li = document.createElement("li");
        li.textContent = suggestion;
        suggestionsList.appendChild(li);
    });
}