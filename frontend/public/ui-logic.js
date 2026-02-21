let form = document.querySelector("form");
let email = document.querySelector("#email");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}(?!(.)\1).+$/;
let hasError = false;

// REGISTRATION FORM HANDLER
if (document.querySelector("form") && !document.getElementById("loginForm")) {
  form.addEventListener("submit", async function (det) {
    det.preventDefault();
    hasError = false;

    // Email validation
    if (!emailRegex.test(email.value)) {
      document.querySelector("#email-error").style.display = "initial";
      hasError = true;
    } else {
      document.querySelector("#email-error").style.display = "none";
    }

    // Name validation
    if (document.querySelector("#name").value.length < 3) {
      document.querySelector("#nError").style.display = "initial";
      hasError = true;
    } else {
      document.querySelector("#nError").style.display = "none";
    }

    // Password validation
    if (!passRegex.test(document.querySelector("#password").value)) {
      document
        .querySelectorAll(".pError")
        .forEach((el) => (el.style.display = "list-item"));
      hasError = true;
    } else {
      document
        .querySelectorAll(".pError")
        .forEach((el) => (el.style.display = "none"));
    }

    if (!hasError) {
      const userData = {
        name: document.querySelector("#name").value,
        email: email.value,
        password: document.querySelector("#password").value,
        role: document.querySelector("select").value
      };

      try {
        const response = await fetch('http://localhost:3000/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData)
        });

        const result = await response.json();
        if (response.ok) {
          alert("Success! Please Login.");
          window.location.href = "login.html";
        } else {
          alert(result.error || "Registration failed");
        }
      } catch (error) {
        console.error("Error connecting to server:", error);
        alert("Cannot connect to server. Make sure backend is running.");
      }
    }
  });
}

// LOGIN FORM HANDLER
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (response.ok) {
        alert(`Welcome! Logged in as ${result.user.name}`);
        // Store user data in localStorage for dashboard
        localStorage.setItem('user', JSON.stringify(result.user));
        // Redirect to dashboard or home page
        window.location.href = "../../../index.html";
      } else {
        alert(result.error || "Login failed");
        // Show modal if user not found
        if (response.status === 404) {
          document.getElementById("newUserModal").classList.add("show");
        }
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
      alert("Cannot connect to server. Make sure backend is running.");
    }
  });
}

function closeModal() {
  document.getElementById("newUserModal").classList.remove("show");
}

function goToRegister() {
  window.location.href = "register.html";
}