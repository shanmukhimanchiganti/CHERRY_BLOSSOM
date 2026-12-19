
document.addEventListener("DOMContentLoaded", function () {

    // FORM ELEMENTS
    const contactForm = document.getElementById("contactForm");
    const whatsappButton = document.getElementById("whatsappButton");
    const eventDate = document.getElementById("eventDate");


    // EMAILJS INITIALIZATION
    emailjs.init({
        publicKey: "-xwtCcdwmK5n0sPLS"
    });


    // PREVENT PAST EVENT DATES
    if (eventDate) {

        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        eventDate.min = localDate;

    }


    // EMAIL SUBMISSION
    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonHTML = submitButton.innerHTML;

            submitButton.disabled = true;
            submitButton.textContent = "SENDING...";


            // SEND FORM DETAILS THROUGH EMAILJS
            emailjs.sendForm(
                "service_6y0ahwb",
                "template_42lsod3",
                contactForm
            )

                .then(function (response) {

                    console.log("SUCCESS:", response.status);

                    alert(
                        "Thank you for choosing Cherry Blossom Events! Your enquiry has been sent successfully."
                    );

                    contactForm.reset();

                })

                .catch(function (error) {

                    console.error("EMAIL ERROR:", error);

                    alert(
                        "Sorry! Something went wrong while sending your enquiry. Please try again."
                    );

                })

                .finally(function () {

                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonHTML;

                });

        });

    }


    // WHATSAPP INTEGRATION
    if (whatsappButton && contactForm) {

        whatsappButton.addEventListener("click", function () {

            if (!contactForm.reportValidity()) {
                return;
            }


            // GET FORM VALUES
            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const phone = document.getElementById("phone").value.trim();

            const eventType = document.getElementById("eventType").value;

            const date = eventDate.value || "Not decided";

            const guests =
                document.getElementById("guests").value || "Not specified";

            const location =
                document.getElementById("location").value.trim() || "Not specified";

            const budget =
                document.getElementById("budget").value || "Not specified";

            const message =
                document.getElementById("message").value.trim();


            // WHATSAPP MESSAGE
            const whatsappMessage = `
Hello Cherry Blossom Events!

I would like to enquire about planning an event.

MY DETAILS

Full Name: ${name}
Email Address: ${email}
Phone Number: ${phone}

EVENT DETAILS

Type of Event: ${eventType}
Event Date: ${date}
Expected Guests: ${guests}
Event Location: ${location}
Estimated Budget: ${budget}

MY VISION

${message}

Looking forward to hearing from you!

Thank you.
            `;


            // OPEN WHATSAPP
            const whatsappURL =
                "https://wa.me/14842736949?text=" +
                encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

        });

    }

});
