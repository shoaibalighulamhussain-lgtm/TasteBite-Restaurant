
// Get the form element
const contactForm = document.getElementById("contactForm");

// Add submit event
contactForm.addEventListener("submit", function(event) {

    // Stop the default form submission
    event.preventDefault();

    // Get input values
    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    // Validate name
    if (name.length < 2) {

        result.style.color = "red";
        result.textContent = "Please enter a valid name.";

        return;
    }

    // Validate email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        result.style.color = "red";
        result.textContent = "Please enter a valid email.";

        return;
    }

    // Validate message
    if (message.length < 10) {

        result.style.color = "red";
        result.textContent = "Message must contain at least 10 characters.";

        return;
    }

    // Display success message using DOM manipulation
    result.style.color = "green";

    result.textContent =
        "Thank you " + name + "! Your form is validated successfully.";

    // Clear form
    contactForm.reset();

});
