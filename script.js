// Set this to a real inbox before publishing. Example: hello@yourdomain.com
const CONTACT_EMAIL = "REPLACE_WITH_YOUR_EMAIL";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (CONTACT_EMAIL === "REPLACE_WITH_YOUR_EMAIL") {
    feedback.textContent = "Before launch, add your contact email in script.js. The form is intentionally not connected to a third-party service.";
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent(`Project enquiry: ${data.get("interest")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nArea: ${data.get("interest")}\n\nChallenge:\n${data.get("message")}`
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  feedback.textContent = "Your email app should open with the enquiry prepared. Please review and send it.";
});
