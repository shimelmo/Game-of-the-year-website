function validateForm(event) {
    event.preventDefault();
    let isValid = true;

    // Game Name Validation
    const gameName = document.getElementById("game-name");
    const gameNameError = document.getElementById("game-name-error");
    const nameRegex = /^[a-zA-Z0-9 ]+$/;
    if (!gameName.value || !nameRegex.test(gameName.value)) {
        gameNameError.textContent = "Game name must contain only numbers, letters, and spaces.";
        gameName.classList.add("invalid");
        isValid = false;
    } else {
        gameNameError.textContent = "";
        gameName.classList.remove("invalid");
    }

    // Release Year Validation
    const releaseYear = document.getElementById("release-year");
    const releaseYearError = document.getElementById("release-year-error");
    const yearRegex = /^[0-9]{4}$/;
    if (!releaseYear.value || !yearRegex.test(releaseYear.value)) {
        releaseYearError.textContent = "Please enter a valid 4-digit year.";
        isValid = false;
    } else {
        const year = parseInt(releaseYear.value, 10);
        if (year < 2000 || year > 2024) {
            releaseYearError.textContent = "Year must be between 2000 and 2024.";
            isValid = false;
        } else {
            releaseYearError.textContent = "";
        }
    }

    // Email Validation
    const email = document.getElementById("email");
    const emailError = document.getElementById("email_error");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value || !emailRegex.test(email.value)) {
        emailError.textContent = "Enter a valid email address.";
        email.classList.add("invalid");
        isValid = false;
    } else {
        emailError.textContent = "";
        email.classList.remove("invalid");
    }

    // Phone Number Validation
    const phoneNumber = document.getElementById("phone number");
    const phoneNumberError = document.getElementById("phone-number-error");
    const phoneNumberRegex = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
    if (!phoneNumber.value || !phoneNumberRegex.test(phoneNumber.value)) {
        phoneNumberError.textContent = "Please enter a valid 10-digit phone number.";
        phoneNumber.classList.add("invalid");
        isValid = false;
    } else {
        phoneNumberError.textContent = "";
        phoneNumber.classList.remove("invalid");
    }

    if (isValid) {
        document.querySelector("form").submit(); // Submit the form if valid
    }
}