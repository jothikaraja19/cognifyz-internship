
// Get form elements
const form = document.getElementById("registrationForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const passwordStrength = document.getElementById("passwordStrength");
const passwordMatch = document.getElementById("passwordMatch");
const message = document.getElementById("message");

// Client-side routing
function navigateTo(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
        window.location.hash = pageId;
    }
}

// Display page based on URL hash
function loadPage() {
    const pageId = window.location.hash.replace("#", "") || "home";
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        selectedPage.classList.add("active");
    } else {
        navigateTo("home");
    }
}

window.addEventListener("hashchange", loadPage);
loadPage();

// Password strength checker
password.addEventListener("input", function () {
    const value = password.value;
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    if (value.length === 0) {
        passwordStrength.textContent = "";
    } else if (score <= 2) {
        passwordStrength.textContent = "Weak Password";
        passwordStrength.style.color = "red";
    } else if (score <= 4) {
        passwordStrength.textContent = "Medium Password";
        passwordStrength.style.color = "orange";
    } else {
        passwordStrength.textContent = "Strong Password";
        passwordStrength.style.color = "green";
    }

    checkPasswordMatch();
});

// Confirm password checker
function checkPasswordMatch() {
    if (confirmPassword.value === "") {
        passwordMatch.textContent = "";
    } else if (password.value === confirmPassword.value) {
        passwordMatch.textContent = "Passwords match!";
        passwordMatch.style.color = "green";
    } else {
        passwordMatch.textContent = "Passwords do not match!";
        passwordMatch.style.color = "red";
    }
}

confirmPassword.addEventListener("input", checkPasswordMatch);

// Form submission and advanced validation
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = password.value;
    const confirmPass = confirmPassword.value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (name.length < 3) {
        message.textContent = "Name must contain at least 3 characters.";
        message.style.color = "red";
        return;
    }

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
        return;
    }

    if (!strongPassword.test(pass)) {
        message.textContent =
            "Password needs 8 characters, uppercase, lowercase, number and special character.";
        message.style.color = "red";
        return;
    }

    if (pass !== confirmPass) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    // Dynamically update the DOM
    message.textContent = `Welcome, ${name}! Your registration was successful.`;
    message.style.color = "green";

    form.reset();
    passwordStrength.textContent = "";
    passwordMatch.textContent = "";
});
