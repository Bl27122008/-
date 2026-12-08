
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// REGISTER
const registerForm = document.getElementById("registerForm");

registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const message = document.getElementById("message");

  try {
    const result = await createUserWithEmailAndPassword(
      auth, email, password
    );

    await updateProfile(result.user, {
      displayName: name
    });

    message.textContent = "Account created successfully!";
    location.href = "dashboard.html";

  } catch (error) {
    message.textContent = error.message;
  }
});

// LOGIN
const loginForm = document.getElementById("loginForm");

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const message = document.getElementById("message");

  try {
    await signInWithEmailAndPassword(auth, email, password);

    location.href = "dashboard.html";

  } catch (error) {
    message.textContent = "Login failed. Check your email and password.";
  }
});

// FORGOT PASSWORD
document.getElementById("forgotPassword")
?.addEventListener("click", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message");

  if (!email) {
    message.textContent = "Enter your registered email first.";
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    message.textContent = "Password reset email sent.";
  } catch (error) {
    message.textContent = "Unable to send reset email.";
  }
});
