
// ==================================
// EMAILJS INITIALIZATION
// ==================================

emailjs.init({
    publicKey: "-xwtCcdwmK5n0sPLS"
});


// ==================================
// REVIEW FORM ELEMENTS
// ==================================

const form = document.getElementById("customerreview");

if (form) {

    const eventType = document.getElementById("eventtype");
    const otherEventSection = document.getElementById("otherEventSection");
    const eventName = document.getElementById("eventname");

    const reviewSection = document.getElementById("reviewSection");
    const imageSection = document.getElementById("imageSection");
    const review = document.getElementById("review");

    const images = document.getElementById("images");

    const ratings = document.querySelectorAll(
        'input[name="rating"]'
    );

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );


    // ==================================
    // OTHER EVENT FIELD
    // ==================================

    eventType.addEventListener("change", function () {

        if (eventType.value === "Other") {
            otherEventSection.hidden = false;
            eventName.required = true;
        } else {
            otherEventSection.hidden = true;
            eventName.required = false;
            eventName.value = "";
        }

    });


    // ==================================
    // RATING-BASED FIELDS
    // ==================================

    function updateReviewFields() {

        const selectedRating = document.querySelector(
            'input[name="rating"]:checked'
        );

        if (selectedRating && Number(selectedRating.value) >= 4) {

            reviewSection.hidden = false;
            imageSection.hidden = false;
            review.required = true;

        } else {

            reviewSection.hidden = true;
            imageSection.hidden = true;

            review.required = false;
            review.value = "";

            images.value = "";

        }

    }

    ratings.forEach(function (rating) {
        rating.addEventListener("change", updateReviewFields);
    });


    // ==================================
    // IMAGE VALIDATION
    // ==================================

    images.addEventListener("change", function () {

        if (images.files.length > 5) {
            alert("You can upload a maximum of 5 images.");
            images.value = "";
            return;
        }

        for (const file of images.files) {

            if (!file.type.startsWith("image/")) {
                alert("Please select image files only.");
                images.value = "";
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                alert("Each image must be smaller than 5 MB.");
                images.value = "";
                return;
            }

        }

    });


    // ==================================
    // EMAILJS FORM SUBMISSION
    // ==================================

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const selectedRating = document.querySelector(
            'input[name="rating"]:checked'
        );

        if (!selectedRating) {
            alert("Please select a star rating.");
            return;
        }

        const templateParams = {
            username: document.getElementById("username").value.trim(),
            eventtype: eventType.value,
            eventname: eventType.value === "Other"
                ? eventName.value.trim()
                : "Not applicable",
            rating: selectedRating.value,
            review: Number(selectedRating.value) >= 4
                ? review.value.trim()
                : "No written review provided"
        };

        try {

            submitButton.disabled = true;
            submitButton.textContent = "Sending Review...";

            await emailjs.send(
                "service_6y0ahwb",
                "template_ol6cepv",
                templateParams
            );

            alert("Thank you! Your review has been submitted successfully.");

            form.reset();

            otherEventSection.hidden = true;
            reviewSection.hidden = true;
            imageSection.hidden = true;

            review.required = false;
            eventName.required = false;

        } catch (error) {

            console.error("EmailJS Error:", error);

            alert("Sorry! Your review could not be submitted. Please try again.");

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Submit Review";

        }

    });

}




