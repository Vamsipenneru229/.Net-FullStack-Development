// REGISTRATION PAGE: DOM selectors, form validation and localStorage.
const registerForm = document.querySelector("#registerForm");
const message = document.querySelector("#formMessage");

// Property event-handling approach: onchange.
const emailInput = document.querySelector("#email");
emailInput.onchange = function () {
  console.log("Property event: email field changed.");
};

// Attribute event-handling approach: onmouseenter/onmouseleave are in register.html.
function showInlineMessage() {
  document.querySelector("#inlineEventMessage").textContent =
    "Attribute event: mouse entered the welcome panel.";
}
function hideInlineMessage() {
  document.querySelector("#inlineEventMessage").textContent =
    "Move your pointer over this panel.";
}
// Inline handlers need globally accessible functions.
window.showInlineMessage = showInlineMessage;
window.hideInlineMessage = hideInlineMessage;

// Keyboard event using addEventListener.
document.querySelector("#username").addEventListener("keydown", function (event) {
  if (event.key === "Enter") console.log("Keyboard event: Enter pressed in username.");
});

// Form event using addEventListener.
registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Read input values using DOM selectors.
  const fullName = document.querySelector("#fullName").value.trim();
  const username = document.querySelector("#username").value.trim();
  const email = emailInput.value.trim();
  const password = document.querySelector("#password").value;
  const confirmPassword = document.querySelector("#confirmPassword").value;

  // Clear previous error styles.
  document.querySelectorAll("input").forEach(input => input.classList.remove("invalid"));

  if (!fullName || !username || !email || !password || !confirmPassword) {
    showMessage("Please fill in all fields.", false);
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailInput.classList.add("invalid");
    showMessage("Please enter a valid email address.", false);
    return;
  }
  if (username.length < 3) {
    document.querySelector("#username").classList.add("invalid");
    showMessage("Username must contain at least 3 characters.", false);
    return;
  }
  if (password.length < 6) {
    document.querySelector("#password").classList.add("invalid");
    showMessage("Password must contain at least 6 characters.", false);
    return;
  }
  if (password !== confirmPassword) {
    document.querySelector("#confirmPassword").classList.add("invalid");
    showMessage("Password and confirm password do not match.", false);
    return;
  }

  // localStorage.getItem(): retrieve any previously registered users.
  const users = JSON.parse(localStorage.getItem("studentUsers")) || [];
  const usernameExists = users.some(user => user.username.toLowerCase() === username.toLowerCase());
  const emailExists = users.some(user => user.email.toLowerCase() === email.toLowerCase());

  if (usernameExists) {
    document.querySelector("#username").classList.add("invalid");
    showMessage("That username is already registered. Please choose another.", false);
    return;
  }
  if (emailExists) {
    emailInput.classList.add("invalid");
    showMessage("That email is already registered.", false);
    return;
  }

  // Learning demo requirement: store registration data in localStorage.
  // WARNING: Storing plain-text passwords here is NOT secure for real apps.
  users.push({ fullName, username, email, password });
  localStorage.setItem("studentUsers", JSON.stringify(users));

  // Demonstrate localStorage.setItem() and getItem().
  console.log("Registered users saved:", JSON.parse(localStorage.getItem("studentUsers")));
  showMessage("Registration successful! Redirecting to login...", true);

  // Change CSS dynamically.
  message.style.fontWeight = "700";
  setTimeout(() => window.location.href = "login.html", 900);
});

function showMessage(text, success) {
  // textContent safely inserts user-facing text.
  message.textContent = text;
  message.className = success ? "message success" : "message";
}

// localStorage method examples (do not run clear() on real app data):
// localStorage.removeItem("temporaryKey"); // removes one key
// localStorage.clear(); // removes ALL local storage for this website
