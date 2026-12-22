
/* =========================================
   LIVMORE LUXURY - JAVASCRIPT
========================================= */

// BUSINESS CONFIGURATION
// Replace this with the actual WhatsApp number.
// Use country code, without +, spaces or dashes.
// Example format for India: 919876543210

const WHATSAPP_NUMBER = "+91 9133933179";


// =========================================
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu when a navigation link is clicked

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// =========================================
// AUTOMATIC COPYRIGHT YEAR
// =========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================================
// WHATSAPP LINK CONFIGURATION
// =========================================

function getWhatsAppURL(message) {

    if (WHATSAPP_NUMBER.includes("YOURNUMBER")) {
        return null;
    }

    return (
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message)
    );

}


// Floating WhatsApp button

const whatsappFloat = document.getElementById("whatsappFloat");

const defaultMessage =
    "Hello livmore luxury! I would like to know more about your services.";

const floatingWhatsAppURL = getWhatsAppURL(defaultMessage);

if (floatingWhatsAppURL) {

    whatsappFloat.href = floatingWhatsAppURL;

} else {

    whatsappFloat.href = "#contact";

    whatsappFloat.addEventListener("click", function (event) {

        event.preventDefault();

        alert("Please configure the WhatsApp number in script.js first.");

    });

}


// Contact section WhatsApp link

const contactWhatsApp = document.getElementById("contactWhatsApp");

if (floatingWhatsAppURL) {

    contactWhatsApp.href = floatingWhatsAppURL;

} else {

    contactWhatsApp.href = "#contact";

    contactWhatsApp.addEventListener("click", function (event) {

        event.preventDefault();

        alert("Please configure the WhatsApp number in script.js first.");

    });

}


// =========================================
// CONTACT FORM
// =========================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form values

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();


    // Basic validation

    if (!name || !email || !phone || !service || !message) {

        alert("Please complete all fields before submitting.");
        return;

    }


    // Create WhatsApp enquiry message

    const whatsappMessage =
        "Hello livmore luxury!\n\n" +

        "I would like to enquire about your services.\n\n" +

        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Project Details: " + message + "\n\n" +

        "Thank you!";


    // Generate WhatsApp URL

    const whatsappURL = getWhatsAppURL(whatsappMessage);


    if (!whatsappURL) {

        alert(
            "Please add the business WhatsApp number in script.js before using the enquiry form."
        );

        return;

    }


    // Open WhatsApp with enquiry details

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

});
