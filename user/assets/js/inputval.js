document.addEventListener("DOMContentLoaded", function () {
    function validateNotEmpty(field) {
        if (field.value.trim() === "") {
            showError(field, "This field is required");
        } else {
            hideError(field);
        }
    }

    function validateYear(field) {
        const year = parseInt(field.value, 10);
        const currentYear = new Date().getFullYear();
        if (isNaN(year) || year < 1900 || year > currentYear) {
            showError(field, "Enter a valid year");
        } else {
            hideError(field);
        }
    }

    function validatePercentage(field) {
        const percentage = parseFloat(field.value);
        if (isNaN(percentage) || percentage < 0 || percentage > 100) {
            showError(field, "Enter a percentage between 0 and 100");
        } else {
            hideError(field);
        }
    }

    function validateCGPA(field) {
        const cgpa = parseFloat(field.value);
        if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
            showError(field, "Enter a CGPA between 0 and 10");
        } else {
            hideError(field);
        }
    }

    function showError(field, message) {
        let errorSpan = field.nextElementSibling;
        if (!errorSpan || !errorSpan.classList.contains("error-message")) {
            errorSpan = document.createElement("span");
            errorSpan.classList.add("error-message");
            errorSpan.style.color = "red";
            errorSpan.style.fontSize = "12px";
            errorSpan.style.display = "block";
            field.parentNode.appendChild(errorSpan);
        }
        errorSpan.textContent = message;
    }

    function hideError(field) {
        let errorSpan = field.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains("error-message")) {
            errorSpan.textContent = "";
        }
    }

    // Apply validation
    document.querySelectorAll("input").forEach(input => {
        if (input.id.includes("board") || input.id.includes("extracurr") || input.id.includes("otherach")) {
            input.addEventListener("blur", function () {
                validateNotEmpty(this);
            });
        }

        if (input.id.includes("pyear")) {
            input.addEventListener("blur", function () {
                validateYear(this);
            });
        }

        if (input.id.includes("percentage")) {
            input.addEventListener("blur", function () {
                validatePercentage(this);
            });
        }

        if (input.id.includes("cgpa")) {
            input.addEventListener("blur", function () {
                validateCGPA(this);
            });
        }
    });
});
