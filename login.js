import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC54Xqc99u3pXDy4rbifM3BF8O0a0a6pN4",
  authDomain: "lab-equipment-checker.firebaseapp.com",
  projectId: "lab-equipment-checker",
  storageBucket: "lab-equipment-checker.firebasestorage.app",
  messagingSenderId: "45724830009",
  appId: "1:45724830009:web:514a29752501f29fc500e8",
  measurementId: "G-DB31SV04JV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// LOGIN HANDLER
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("All fields are required");
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      // mark login
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userEmail", email);

      // redirect to home page
      window.location.href = "LabType.html";
    })
    .catch(() => {
      alert("Invalid email or password");
    });
});

// FORGOT PASSWORD HANDLER
document.getElementById("forgotPassword").addEventListener("click", () => {
  const email = document.getElementById("email").value;

  if (!email) {
    alert("Please enter your email first");
    return;
  }

  sendPasswordResetEmail(auth, email)
    .then(() => {
      alert("Password reset email sent. Check your inbox.");
    })
    .catch(() => {
      alert("Email not registered");
    });
});
