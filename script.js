/* =========================================
   LIVMORE LUXURY — WEBSITE INTERACTIONS
   ========================================= */

/*
  IMPORTANT:
  Use the business's approved WhatsApp number.
  Format: country code + number, without +, spaces or dashes.
*/

const WHATSAPP_NUMBER = "917659855099";


/* Mobile navigation */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  if (!menuToggle || !mainNav) return;

  menuToggle.classList.remove("active");
  mainNav.classList.remove("open");
  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}


/* Dynamic footer year */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* Contact form -> WhatsApp */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !service) {
      alert("Please fill in your name, phone number and service.");
      return;
    }

    const digitsOnly = phone.replace(/\D/g, "");

    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      alert("Please enter a valid phone number.");
      return;
    }

    const whatsappMessage = [
      "Hello Livmore Luxury!",
      "",
      "I would like to enquire about a project.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Project details: ${message || "Not provided"}`,
      "",
      "Please contact me to discuss further.",
    ].join("\n");

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}


/* Close menu if user clicks outside navigation */

document.addEventListener("click", (event) => {
  if (!mainNav || !menuToggle) return;

  const clickedInsideNav = mainNav.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (
    mainNav.classList.contains("open") &&
    !clickedInsideNav &&
    !clickedToggle
  ) {
    closeMenu();
  }
});