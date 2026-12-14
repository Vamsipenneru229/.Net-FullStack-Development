// HOME PAGE: protect the page and display the current user's information.

// sessionStorage.getItem(): check whether a login session exists.
const sessionData = sessionStorage.getItem("loggedInUser");
if (!sessionData) {
  // No active session: prevent direct access to the home page.
  window.location.replace("login.html");
} else {
  const currentSession = JSON.parse(sessionData);

  // localStorage.getItem(): retrieve the registered account.
  const users = JSON.parse(localStorage.getItem("studentUsers")) || [];
  const currentUser = users.find(user =>
    user.username.toLowerCase() === currentSession.username.toLowerCase()
  );

  // If the registered account no longer exists, end the session.
  if (!currentUser) {
    sessionStorage.removeItem("loggedInUser");
    window.location.replace("login.html");
  } else {
    // textContent displays user data safely as text.
    document.querySelector("#welcomeHeading").textContent =
      `Welcome, ${currentUser.fullName}!`;
    document.querySelector("#profileName").textContent = currentUser.fullName;
    document.querySelector("#profileUsername").textContent = currentUser.username;
    document.querySelector("#profileEmail").textContent = currentUser.email;

    // Demonstrate innerHTML with fixed, trusted markup (not user-provided input).
    document.querySelector("#homeMessage").innerHTML =
      "You are signed in. <strong>Your session is active.</strong>";
  }
}

// Logout: remove only this application's session key.
document.querySelector("#logoutButton").addEventListener("click", function () {
  sessionStorage.removeItem("loggedInUser");
  window.location.replace("login.html");
});

// DOM manipulation: create and remove an HTML element.
const demoButton = document.querySelector("#domDemoButton");
const dynamicContent = document.querySelector("#dynamicContent");
let demoMessage = null;

demoButton.addEventListener("click", function () {
  if (demoMessage) {
    demoMessage.remove(); // DOM method: remove an element.
    demoMessage = null;
    demoButton.textContent = "Add DOM message";
  } else {
    demoMessage = document.createElement("p"); // DOM method: createElement().
    demoMessage.className = "dynamic-message";
    demoMessage.textContent = "Success! This message was created with JavaScript DOM methods.";
    dynamicContent.appendChild(demoMessage); // DOM method: appendChild().
    demoButton.textContent = "Remove DOM message";
  }
});

// Mouse event using addEventListener; dynamically change CSS.
const dashboardHero = document.querySelector("#dashboardHero");
dashboardHero.addEventListener("mouseenter", function () {
  dashboardHero.style.boxShadow = "0 12px 30px rgba(20, 43, 74, 0.18)";
});
dashboardHero.addEventListener("mouseleave", function () {
  dashboardHero.style.boxShadow = "none";
});

// Keyboard event example on the page.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") console.log("Keyboard event: Escape pressed.");
});

// sessionStorage.clear() example (not executed because it would clear every
// session key in this tab): sessionStorage.clear();
// localStorage.removeItem("studentUsers") would remove all registered users.
// localStorage.clear() would remove every local-storage key for this website.
