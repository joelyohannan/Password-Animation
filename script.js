// Demo password for this class project: explore2026
// This is client-side demonstration logic, not secure authentication.
const form = document.querySelector("#password-form");
const passwordInput = document.querySelector("#password");
const toggleButton = document.querySelector("#toggle-password");
const message = document.querySelector("#password-message");
const correctPassword = "explore2026";

toggleButton.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  toggleButton.setAttribute("aria-pressed", String(!showing));
  toggleButton.setAttribute("aria-label", showing ? "Show password" : "Hide password");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value === correctPassword) {
    message.textContent = "Access granted. Opening the showcase…";
    message.classList.add("success");
    window.setTimeout(() => {
      window.location.href = "showcase.html";
    }, 450);
  } else {
    message.textContent = "That password doesn't match. Please try again.";
    message.classList.remove("success");
    passwordInput.focus();
    passwordInput.select();
  }
});
