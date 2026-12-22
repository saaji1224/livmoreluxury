
"use strict";

/*
  LIVMORE LUXURY
  Frontend interactions
*/

// Business WhatsApp number with country code.
// Keep synchronized with index.html.
const WHATSAPP_NUMBER = "919133933179";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const contactForm = document.getElementById("contactForm");
  const yearElement = document.getElementById("year");
  const formNote = document.getElementById("formNote");
  const whatsappFloat = document.querySelector(".whatsapp-float");

  // --------------------------------
  // Automatic footer year
  // --------------------------------

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // --------------------------------
  // Mobile navigation
  // --------------------------------

  if (menuToggle && mainNav) {
    const mobileQuery = window.matchMedia("(max-width: 760px)");

    function updateMenuState(isOpen) {
      menuToggle.classList.toggle("active", isOpen);
      mainNav.classList.toggle("open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      // Prevent keyboard focus inside a closed mobile menu.
      mainNav.inert = mobileQuery.matches && !isOpen;
    }

    function openMenu() {
      updateMenuState(true);

      const firstLink = mainNav.querySelector("a");

      if (firstLink) {
        firstLink.focus();
      }
    }

    function closeMenu(restoreFocus = false) {
      updateMenuState(false);

      if (restoreFocus) {
        menuToggle.focus();
      }
    }

    // Initialize navigation accessibility.
    updateMenuState(false);

    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu after selecting a navigation link.
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileQuery.matches) {
          closeMenu();
        }
      });
    });

    // Close menu with Escape.
    document.addEventListener("keydown", (event) => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (event.key === "Escape" && isOpen) {
        closeMenu(true);
      }
    });

    // Close menu when clicking outside.
    document.addEventListener("click", (event) => {
      const clickedInsideMenu = mainNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (
        mobileQuery.matches &&
        isOpen &&
        !clickedInsideMenu &&
        !clickedToggle
      ) {
        closeMenu();
      }
    });

    // Handle resizing between desktop and mobile.
    function handleBreakpointChange() {
      closeMenu();
    }

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", handleBreakpointChange);
    } else {
      mobileQuery.addListener(handleBreakpointChange);
    }
  }

  // --------------------------------
  // Floating WhatsApp button
  // --------------------------------

  if (whatsappFloat) {
    whatsappFloat.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    whatsappFloat.target = "_blank";
    whatsappFloat.rel = "noopener noreferrer";
  }

  // --------------------------------
  // Contact form validation + WhatsApp
  // --------------------------------

  if (contactForm) {
    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const serviceInput = document.getElementById("service");
    const messageInput = document.getElementById("message");
    const submitButton = contactForm.querySelector('[type="submit"]');

    // Check that all required form elements exist.
    if (!nameInput || !phoneInput || !serviceInput) {
      console.error("Livmore Luxury: Required contact form fields are missing.");
      return;
    }

    // Clear phone validation message when the visitor edits the number.
    phoneInput.addEventListener("input", () => {
      phoneInput.setCustomValidity("");
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Validate business WhatsApp number.
      if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        alert("The business WhatsApp number is not configured correctly.");
        return;
      }

      const customerName = nameInput.value.trim();
      const customerPhone = phoneInput.value.trim();
      const selectedService = serviceInput.value.trim();
      const projectMessage = messageInput
        ? messageInput.value.trim()
        : "";

      // Validate required fields.
      if (!customerName || !customerPhone || !selectedService) {
        contactForm.reportValidity();
        return;
      }

      // Remove spaces and special characters for phone validation.
      const cleanedPhone = customerPhone.replace(/\D/g, "");

      if (cleanedPhone.length < 10 || cleanedPhone.length > 15) {
        phoneInput.setCustomValidity(
          "Please enter a valid phone number containing 10 to 15 digits."
        );

        phoneInput.reportValidity();
        return;
      }

      phoneInput.setCustomValidity("");

      // Prepare WhatsApp enquiry message.
      const whatsappMessage = [
        "Hello Livmore Luxury,",
        "",
        "I would like to enquire about a project.",
        "",
        `Name: ${customerName}`,
        `Phone: ${customerPhone}`,
        `Service: ${selectedService}`,
        `Message: ${projectMessage || "Not provided"}`,
        "",
        "Please contact me regarding the next steps."
      ].join("\n");

      const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

      // Open WhatsApp directly from the visitor's submit action.
      const whatsappWindow = window.open(whatsappURL, "_blank");

      // Handle browsers that block pop-up windows.
      if (!whatsappWindow) {
        if (formNote) {
          formNote.textContent =
            "Your browser blocked the WhatsApp window. Please allow pop-ups and submit again.";
        }
        return;
      }

      // Prevent the opened page from accessing this website.
      try {
        whatsappWindow.opener = null;
      } catch (error) {
        console.warn("Could not reset WhatsApp window opener.", error);
      }

      // Display successful hand-off feedback.
      if (formNote) {
        formNote.textContent =
          "WhatsApp opened. Review your enquiry and press Send to contact Livmore Luxury.";
      }

      if (submitButton) {
        submitButton.blur();
      }
    });
  }
});
