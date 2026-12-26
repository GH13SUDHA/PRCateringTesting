
// ======================================
// PR CATERING SERVICES - JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. ACCORDION MENU
    // ======================================

    const accordions = document.querySelectorAll(".accordion");

    accordions.forEach(function (accordion) {

        accordion.addEventListener("click", function () {

            const panel = this.nextElementSibling;

            if (!panel) return;

            // Close all other panels
            accordions.forEach(function (item) {

                if (item !== accordion) {

                    item.classList.remove("active");

                    const otherPanel = item.nextElementSibling;

                    if (otherPanel) {
                        otherPanel.style.display = "none";
                    }

                }

            });

            // Open or close current panel
            if (panel.style.display === "block") {

                panel.style.display = "none";
                this.classList.remove("active");

            } else {

                panel.style.display = "block";
                this.classList.add("active");

            }

        });

    });


    // ======================================
    // 2. BOOKING POPUP ELEMENTS
    // ======================================

    const popup = document.getElementById("bookingPopup");

    const openBtn = document.getElementById("openBooking");

    const closeBtn = document.getElementById("closeBooking");

    const successClose = document.getElementById("successClose");

    const form = document.getElementById("bookingForm");

    const successMessage = document.getElementById("bookingSuccess");


    // ======================================
    // 3. OPEN POPUP
    // ======================================

    function openPopup() {

        if (!popup) return;

        popup.classList.add("active");

        if (form) {
            form.style.display = "block";
            form.reset();
        }

        if (successMessage) {
            successMessage.style.display = "none";
        }

    }

    if (openBtn) {
        openBtn.addEventListener("click", openPopup);
    }


    // ======================================
    // 4. CLOSE POPUP
    // ======================================

    function closePopup() {

        if (popup) {
            popup.classList.remove("active");
        }

    }

    if (closeBtn) {
        closeBtn.addEventListener("click", closePopup);
    }

    if (successClose) {
        successClose.addEventListener("click", closePopup);
    }

    // Close when clicking outside
    if (popup) {

        popup.addEventListener("click", function (event) {

            if (event.target === popup) {
                closePopup();
            }

        });

    }

    // Close using Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closePopup();
        }

    });


    // ======================================
    // 5. BOOKING FORM SUBMISSION
    // ======================================

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            // Mandatory fields
            const name = document
                .getElementById("customerName")
                .value.trim();

            const phone = document
                .getElementById("customerPhone")
                .value.trim();

            // Optional fields
            const eventType = document
                .getElementById("eventType")
                .value;

            const eventDate = document
                .getElementById("eventDate")
                .value;

            const guests = document
                .getElementById("guestCount")
                .value;

            const message = document
                .getElementById("customerMessage")
                .value.trim();


            // Validate contact number
            if (!/^[6-9][0-9]{9}$/.test(phone)) {

                alert("Please enter a valid 10-digit mobile number.");

                return;

            }


            // Create WhatsApp message
            const whatsappMessage =

                "Hello PR Catering Services!\n\n" +

                "I would like to enquire about catering services.\n\n" +

                "Name: " + name + "\n" +

                "Contact Number: " + phone + "\n" +

                "Event Type: " + (eventType || "Not provided") + "\n" +

                "Event Date: " + (eventDate || "Not provided") + "\n" +

                "Number of Guests: " + (guests || "Not provided") + "\n" +

                "Additional Details: " + (message || "Not provided") + "\n\n" +

                "Please contact me regarding this enquiry.";


            // PR Catering Services WhatsApp number
            const whatsappNumber = "919500113637";


            // Create WhatsApp URL
            const whatsappURL =

                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(whatsappMessage);


            // Open WhatsApp
            const whatsappWindow = window.open(
                whatsappURL,
                "_blank"
            );


            // Show success message only if WhatsApp opens
            if (whatsappWindow) {

                form.style.display = "none";

                if (successMessage) {
                    successMessage.style.display = "block";
                }

            } else {

                alert(
                    "WhatsApp could not be opened. " +
                    "Please allow popups in your browser."
                );

            }

        });

    }

});
