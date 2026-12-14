# User Registration, Login and Home Page Application

A responsive frontend learning project built with **HTML, CSS and Vanilla JavaScript**.

## Features
- Student registration with required-field, email, username and password validation
- Password confirmation check
- Registration records stored in `localStorage`
- Login credential verification
- Login session stored in `sessionStorage`
- Protected home page with personalized account information
- Logout and session removal
- DOM selectors, `textContent`, `innerHTML`, dynamic CSS and element creation/removal
- Inline attribute, DOM property and `addEventListener()` event handling
- Click, keyboard, mouse and form events

## Run locally
1. Extract the project ZIP.
2. Open the folder in VS Code.
3. Open `register.html` in a browser. A local development server (for example, VS Code Live Server) is recommended.
4. Register a sample account.
5. You will be redirected to `login.html`.
6. Sign in, view `home.html`, and test Logout.

## Files
- `register.html` — registration form
- `login.html` — login form
- `home.html` — protected dashboard
- `style.css` — responsive styles
- `register.js` — registration and validation
- `login.js` — authentication and session creation
- `home.js` — session check, DOM demo and logout

## Browser storage used
- `localStorage` key `studentUsers`: array of registered user records
- `sessionStorage` key `loggedInUser`: current tab's active login session

## Important security warning
This is a frontend-only educational demonstration. It stores passwords as plain text in `localStorage`, which is insecure. Anyone with access to the browser can inspect or modify this data. Never use real passwords. A production application must authenticate through a backend, store salted password hashes, validate credentials server-side, and manage secure sessions (for example, secure, HttpOnly, SameSite cookies).
