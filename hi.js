function navigate() {
window.location.hash = "#contacts";
}

emailjs.init({
    publicKey: "nThv4uBtmzTNPaNG0"
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    const templateParams = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    emailjs.send(
        "service_34ixszn",
        "template_aizvf3n",
        templateParams
    )
    .then(function () {
        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "green";

        contactForm.reset();

    })
    .catch(function (error) {
        console.error("Email sending failed:", error);

        formStatus.textContent = "Failed to send message. Please try again.";
        formStatus.style.color = "red";

    })
    .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
    });
});
