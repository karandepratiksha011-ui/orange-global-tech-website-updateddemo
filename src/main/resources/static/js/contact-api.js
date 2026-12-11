document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const status = document.getElementById("formMessage");
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const payload = {
            name: data.name,
            email: data.email,
			address:data.address,
			contact:data.contact,
            company: data.company || "",
            interest: data.interest || "",
            message: data.message
			
        };
        const button = form.querySelector('button[type="submit"]');
        if (button) button.disabled = true;
        if (status) status.textContent = "Sending your enquiry...";
        try {
            const response = await fetch("/api/contact", {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
            });
            if (!response.ok) {
                const message = await response.text();
                throw new Error(message || "Unable to submit your enquiry.");
            }
            form.reset();
            if (status) status.textContent = "Thank you! Your enquiry has been saved successfully.";
        } catch (error) {
            if (status) status.textContent = error.message || "Something went wrong. Please try again.";
        } finally { if (button) button.disabled = false; }
    });
});
