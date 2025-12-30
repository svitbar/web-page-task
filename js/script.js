const day = document.getElementById('day');
const month = document.getElementById('month');
const year = document.getElementById('year');
const country = document.getElementById('country');
const form = document.querySelector(".registration-form");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm");

const currentYear = new Date().getFullYear();
const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August', 
    'September', 'October', 'November', 'December'
];
const countries = [
    'Ukraine', 'UK', 'France', 'Italy', 'Poland',
    'Romania', 'Switzerland', 'Spain', 'Canada',
];

for (let i = 1; i <= 31; i++) {
    let option = document.createElement('option');
    option.value = i;
    option.innerHTML = i;
    day.appendChild(option);
}

for (let i = 1; i <= 12; i++) {
    let option = document.createElement('option');
    option.value = i;
    option.innerHTML = months[i - 1];
    month.appendChild(option);
}

for (let i = currentYear; i >= 1920; i--) {
    let opt = document.createElement('option');
    opt.value = i;
    opt.innerHTML = i;
    year.appendChild(opt);
}

for (let i = 1; i <= countries.length; i++) {
    let option = document.createElement('option');
    option.value = i;
    option.innerHTML = countries[i - 1];
    country.appendChild(option);
}

form.addEventListener("submit", e => {
    e.preventDefault();
    clearErrors();

    let valid = true;

    if (firstName.value.trim() === "") {
        showError(firstName, "firstNameError", "First name is required");
        valid = false;
    }

    if (lastName.value.trim() === "") {
        showError(lastName, "lastNameError", "Last name is required");
        valid = false;
    }

    if (username.value.trim() === "") {
        showError(username, "usernameError", "Username is required");
        valid = false;
    }

    if (!email.value.includes("@")) {
        showError(email, "emailError", "Enter a valid email");
        valid = false;
    }

    if (password.value.length < 8) {
        showError(password, "passwordError", "Password must be at least 8 characters");
        valid = false;
    }

    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "confirmError", "Passwords do not match");
        valid = false;
    }

    if (currentYear - 16 < year.value) {
        showError(year, "birthdayError", "To sign up you must be at least 16 years old");
        valid = false;
    }

    if (valid) {
        alert("Registration successful!");
        form.reset();
    }
});

function showError(input, errorId, message) {
    const error = document.getElementById(errorId);
    input.classList.add("input-error");
    error.textContent = message;
    error.style.display = "block";
}

function clearErrors() {
    document.querySelectorAll(".input-error")
        .forEach(input => input.classList.remove("input-error"));

    document.querySelectorAll(".error-message")
        .forEach(error => {
            error.textContent = "";
            error.style.display = "none";
        });
}

