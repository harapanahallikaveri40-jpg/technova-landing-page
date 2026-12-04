
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const contactData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    try {
        const response = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        const result = await response.json();

        if (response.ok) {
            formMessage.textContent = "Message sent successfully!";
            formMessage.style.color = "green";
            form.reset();
        } else {
            formMessage.textContent = result.message || "Something went wrong.";
            formMessage.style.color = "red";
        }

    } catch (error) {
        formMessage.textContent = "Server connection failed!";
        formMessage.style.color = "red";
    }
});
