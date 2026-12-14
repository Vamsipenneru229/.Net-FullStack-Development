// LOGIN PAGE: retrieve registration details and create a session.
const loginForm = document.querySelector("#loginForm");
const message = document.querySelector("#formMessage");
const usernameInput = document.querySelector("#username");

// Property event-handling approach: oninput.
usernameInput.oninput = function () {
  usernameInput.classList.remove("invalid");
  message.textContent = "";
};

// Click event using addEventListener (button click is observed).
document.querySelector(".primary-button").addEventListener("click", function () {
  console.log("Click event: login button clicked.");
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = document.querySelector("#password").value;

  if (!username || !password) {
    showMessage("Please enter both username and password.");
    return;
  }

  // localStorage.getItem(): read stored registered users.
  const users = JSON.parse(localStorage.getItem("studentUsers")) || [];
  const matchedUser = users.find(user =>
    user.username.toLowerCase() === username.toLowerCase() &&
    user.password === password
  );

  if (!matchedUser) {
    usernameInput.classList.add("invalid");
    document.querySelector("#password").classList.add("invalid");
    showMessage("Invalid username or password. Please try again.");
    return;
  }

  // sessionStorage.setItem(): save only the current login session.
  // Do not store the password in sessionStorage.
  const sessionUser = {
    username: matchedUser.username,
    loginTime: new Date().toISOString()
  };
  sessionStorage.setItem("loggedInUser", JSON.stringify(sessionUser));

  // sessionStorage.getItem(): verify that the session was stored.
  console.log("Active session:", JSON.parse(sessionStorage.getItem("loggedInUser")));
  showMessage("Login successful! Opening your dashboard...", true);
  window.location.href = "home.html";
});

function showMessage(text, success = false) {
  message.textContent = text;
  message.className = success ? "message success" : "message";
}

// Session storage method examples:
// sessionStorage.removeItem("loggedInUser"); // removes the login session
// sessionStorage.clear(); // removes ALL session storage for this tab
