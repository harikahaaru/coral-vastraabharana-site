const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 80}ms`;
  revealObserver.observe(element);
});

const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitButton = bookingForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Sending request...";
  formStatus.hidden = true;
  formStatus.classList.remove("error");

  try {
    const response = await fetch(bookingForm.action, {
      method: "POST",
      body: new FormData(bookingForm),
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Form submission failed with status ${response.status}`);
    }

    bookingForm.reset();
    formStatus.textContent =
      "Your booking request was sent. We’ll be in touch to confirm your appointment.";
    formStatus.hidden = false;
  } catch (error) {
    console.error("Unable to submit booking request:", error);
    formStatus.innerHTML =
      'We couldn’t send your request. Please try again or email <a href="mailto:coralfashiontalk@gmail.com">coralfashiontalk@gmail.com</a>.';
    formStatus.classList.add("error");
    formStatus.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send booking request";
  }
});

const appointmentDate = bookingForm.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
appointmentDate.min = localToday;

document.querySelector("#year").textContent = new Date().getFullYear();
